<script setup lang="ts">
import { formatPrice, products } from '~/data/products'
import siteMetadata from '~/siteMetadata'

const honey = products[0]!.variants[0]!
const description = `Honig und Bienenwachstücher direkt vom Imker. Abholung nach Absprache in Prackenbach und Rattenberg, ${honey.label} Honig für ${formatPrice(honey.price)}. Familienimkerei seit ${siteMetadata.foundingYear}.`

useSeoMeta({
  description,
  ogDescription: description,
  title: 'Honig vom Imker im Bayerischen Wald',
})

useSchemaOrg([
  ...products.map(product => ({
    '@type': 'Product' as const,
    'description': product.description,
    'image': `${siteMetadata.url}${product.image}`,
    'name': product.name,
    'offers': product.variants.map(variant => ({
      '@type': 'Offer' as const,
      'name': variant.label,
      'price': variant.price.toFixed(2),
      'priceCurrency': 'EUR',
    })),
  })),
])
</script>

<template>
  <div>
    <HomeHero />
    <HomeProducts />
    <HomePrinciples />
    <HomeFacts />
    <HomeFamily />
    <HomeKnowledge />
    <HomeGallery />
    <HomeContact />
  </div>
</template>
