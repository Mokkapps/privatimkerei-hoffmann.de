<script setup lang="ts">
const value = await queryCollection('pages').path('/pages/imprint').first()

useSeoMeta({
  description: 'Impressum der Privatimkerei Hoffmann – Angaben gemäß § 5 TMG, Kontakt und Haftungshinweise.',
  robots: 'noindex, follow',
  title: 'Impressum',
})
</script>

<template>
  <UMain>
    <UContainer>
      <UPage>
        <UPageHeader title="Impressum" />
        <UPageBody prose>
          <ContentRenderer
            v-if="value"
            :value="value"
          />
        </UPageBody>
      </UPage>
    </UContainer>
  </UMain>
</template>
