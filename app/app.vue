<script setup lang="ts">
import { de } from '@nuxt/ui/locale'

import siteMetadata from '~/siteMetadata'

const previewUrl = `${siteMetadata.url}/honig-vorschau.jpg`
const previewAlt = 'Drei Gläser Honig der Privatimkerei Hoffmann auf einem Bienenstock'

useSeoMeta({
  ogImage: previewUrl,
  ogImageAlt: previewAlt,
  ogImageHeight: 630,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  twitterCard: 'summary_large_image',
  twitterImage: previewUrl,
  twitterImageAlt: previewAlt,
})
</script>

<template>
  <UApp :locale="de">
    <NuxtLoadingIndicator />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
