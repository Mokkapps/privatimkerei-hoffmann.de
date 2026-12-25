<script setup lang="ts">
import { de } from '@nuxt/ui/locale'

import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const notFound = props.error.statusCode === 404
const title = notFound ? 'Seite nicht gefunden' : 'Ein Fehler ist aufgetreten'
const message = notFound
  ? 'Die gesuchte Seite existiert nicht oder wurde verschoben.'
  : 'Bitte versuchen Sie es später noch einmal.'

useSeoMeta({ robots: 'noindex', title })
</script>

<template>
  <UApp :locale="de">
    <AppHeader />

    <UContainer>
      <UError :error="{ message, statusCode: error.statusCode, statusMessage: title }" />
    </UContainer>

    <AppFooter />
  </UApp>
</template>
