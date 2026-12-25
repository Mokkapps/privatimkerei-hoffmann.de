<script setup lang="ts">
import { products } from '~/data/products'
import siteMetadata from '~/siteMetadata'

useSeoMeta({
  description: siteMetadata.description,
  ogDescription: siteMetadata.description,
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
    <HomeFacts />
    <HomePrinciples />
    <HomeProducts />
    <HomeFamily />
    <HomeKnowledge />
    <HomeGallery />
    <HomeContact />
  </div>
</template>
