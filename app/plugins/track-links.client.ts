/** Zentral statt pro Komponente: erfasst Klicks auf alle Kontakt- und Routenlinks in Umami. */
function eventName (link: HTMLAnchorElement): string | undefined {
  if (link.dataset.product) {
    return 'Produktanfrage'
  }
  if (link.protocol === 'tel:') {
    return 'Anruf'
  }
  if (link.protocol === 'mailto:') {
    return 'E-Mail'
  }
  if (link.hostname === 'www.google.com' && link.pathname.startsWith('/maps/')) {
    return 'Route'
  }
  if (link.hostname === 'www.instagram.com') {
    return 'Instagram'
  }
}

export default defineNuxtPlugin(() => {
  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[href]')
    const name = link && eventName(link)
    if (!name) {
      return
    }

    umTrackEvent(name, {
      // Das Handy-Menü hängt per Portal am body und zählt zum Header
      position: link.closest('section')?.id ?? (link.closest('footer')
        ? 'footer'
        : 'header'),
      ...link.dataset.product && { produkt: link.dataset.product },
      ...link.dataset.location && { ort: link.dataset.location },
    })
  })
})
