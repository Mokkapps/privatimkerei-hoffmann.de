import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { unlink, writeFile } from 'node:fs/promises'
import process from 'node:process'
import { setTimeout } from 'node:timers/promises'

// Execute inside the production container using node --input-type=module on stdin.
const base = `http://127.0.0.1:${process.env.PORT}`
assert.notEqual(process.getuid(), 0)
assert.equal(existsSync('/app/node_modules'), false)
await writeFile('/app/.data/docker-smoke', 'ok')
await unlink('/app/.data/docker-smoke')
for (let attempt = 0; ; attempt++) {
  try {
    const response = await fetch(base, {
      signal: AbortSignal.timeout(2000),
    })
    assert.equal(response.status, 200)
    break
  }
  catch (error) {
    if (attempt >= 59) {
      throw error
    }
    await setTimeout(1000)
  }
}
let homepage = ''
for (const path of JSON.parse(process.env.SMOKE_PATHS || '["/"]')) {
  const response = await fetch(base + path, {
    signal: AbortSignal.timeout(30000),
  })
  const body = await response.text()
  assert.equal(response.status, 200, path)
  assert.ok(body.length > 0, path)
  if (path === '/') {
    homepage = body
  }
  process.stdout.write(`PASS ${path}\n`)
}
assert.ok(homepage.toLowerCase().includes((process.env.EXPECTED_APP_TEXT || '').toLowerCase()))
const asset = homepage.match(/(?:src|href)="([^"]*\/_nuxt\/[^" ]+\.js[^"]*)"/)
assert.ok(asset, 'Nuxt client JavaScript must be present')
const assetUrl = new URL(asset[1].replaceAll('&amp;', '&'), base)
const assetResponse = await fetch(base + assetUrl.pathname + assetUrl.search)
assert.equal(assetResponse.status, 200, 'Nuxt JavaScript asset')
const site = 'https://privatimkerei-hoffmann.de'
const images = new Set()
for (const [tag] of homepage.matchAll(/<img\b[^>]*>/g)) {
  const src = tag.match(/src="([^"]+)"/)?.[1]
  const srcset = tag.match(/srcset="([^"]+)"/)?.[1]
  assert.ok(src && srcset, 'Responsive images must be present before hydration')
  images.add(src)
  for (const candidate of srcset.split(',')) {
    images.add(candidate.trim().split(' ')[0])
  }
}
assert.ok(images.size > 0, 'Homepage images must be present')
const preview = homepage.match(/<meta property="og:image" content="([^"]+)"/)?.[1]
assert.ok(preview, 'Missing sharing preview')
images.add(preview)

const schema = homepage.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)?.[1]
assert.ok(schema, 'Missing structured data')
const graph = JSON.parse(schema)['@graph']
const products = graph.filter(node => node['@type'] === 'Product')
assert.ok(products.length > 0, 'Missing product data')
for (const product of products) {
  const image = graph.find(node => node['@id'] === product.image['@id'])
  assert.ok(image?.contentUrl, `Missing image for ${product.name}`)
  images.add(image.contentUrl)
}

for (const image of images) {
  const { origin, pathname } = new URL(image, site)
  assert.equal(origin, site, image)
  assert.ok(existsSync(`/app/.output/public${pathname}`), `Missing static image: ${pathname}`)
  const response = await fetch(base + pathname, {
    method: 'HEAD',
    signal: AbortSignal.timeout(30000),
  })
  assert.equal(response.status, 200, pathname)
  assert.match(response.headers.get('content-type') || '', /^image\//, pathname)
}
process.stdout.write(`PASS ${images.size} static images including products and sharing preview\n`)

const missing = await fetch(`${base}/missing-page`, {
  headers: { accept: 'text/html' },
  signal: AbortSignal.timeout(30000),
})
assert.equal(missing.status, 404)
assert.match(await missing.text(), /Seite nicht gefunden/)
process.stdout.write('PASS German 404 page\n')
process.stdout.write('PASS non-root runtime, writable content data and client assets\n')
