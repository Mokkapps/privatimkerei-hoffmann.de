import { defineLocalBusiness } from 'nuxt-schema-org/schema'

import { images } from './app/data/images'
import siteMetadata from './app/siteMetadata'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      link: [
        { href: '/favicon.ico', rel: 'icon', sizes: '48x48' },
        {
          href: '/favicon-32x32.png',
          rel: 'icon',
          sizes: '32x32',
          type: 'image/png',
        },
        {
          href: '/favicon-16x16.png',
          rel: 'icon',
          sizes: '16x16',
          type: 'image/png',
        },
        { href: '/apple-touch-icon.png', rel: 'apple-touch-icon', sizes: '180x180' },
      ],
    },
  },

  compatibilityDate: '2025-10-01',

  css: ['~/assets/css/main.css'],

  devtools: {
    enabled: true,
  },

  eslint: {
    config: {
      standalone: false,
    },
  },

  fonts: {
    defaults: {
      weights: [400, 500, 600, 700, 800],
    },
  },

  image: {
    screens: {
      '2xl': 1536,
      'lg': 1024,
      'md': 768,
      'sm': 640,
      'xl': 1280,
      'xs': 320,
      'xxl': 1536,
    },
  },

  llms: {
    description: siteMetadata.description,
    domain: siteMetadata.url,
    full: {
      description: 'Ausführliche Informationen zur Privatimkerei Hoffmann im Bayerischen Wald – Imkerei, Produkte, Standorte und rechtliche Seiten.',
      title: 'Privatimkerei Hoffmann – Vollständige Dokumentation',
    },
    sections: [
      {
        description: 'Hauptseiten der Privatimkerei Hoffmann',
        links: [
          {
            description: 'Über uns, Produkte, Galerie und Kontakt',
            href: '/',
            title: 'Startseite',
          },
          {
            description: 'Angaben gemäß § 5 DDG',
            href: '/impressum',
            title: 'Impressum',
          },
          {
            description: 'Datenschutzerklärung',
            href: '/datenschutz',
            title: 'Datenschutz',
          },
        ],
        title: 'Website',
      },
    ],
    title: siteMetadata.title,
  },

  modules: [
    '@nuxt/ui',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/seo',
    '@nuxt/content',
    'nuxt-llms',
    'nuxt-umami',
  ],

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/sitemap.xml',
        '/robots.txt',
        '/llms.txt',
        '/llms-full.txt',
      ],
    },
  },

  ogImage: {
    enabled: false,
  },

  routeRules: {
    '/': { prerender: true },
    '/datenschutz': { prerender: true },
    '/impressum': { prerender: true },
  },

  schemaOrg: {
    identity: defineLocalBusiness({
      address: {
        addressCountry: 'DE',
        addressLocality: siteMetadata.address.locality,
        addressRegion: siteMetadata.address.region,
        postalCode: siteMetadata.address.postalCode,
        streetAddress: siteMetadata.address.street,
      },
      description: siteMetadata.description,
      email: siteMetadata.email,
      location: siteMetadata.locations.map(location => ({
        '@type': 'Place',
        'address': {
          '@type': 'PostalAddress',
          'addressCountry': 'DE',
          'addressLocality': location.locality,
          'addressRegion': location.region,
          'postalCode': location.postalCode,
          'streetAddress': location.street,
        },
        'name': location.name,
      })),
      logo: `${siteMetadata.url}${images.logo}`,
      name: siteMetadata.title,
      sameAs: [siteMetadata.instagramUrl],
      telephone: siteMetadata.phone,
      url: siteMetadata.url,
    }),
  },

  site: {
    defaultLocale: 'de',
    description: siteMetadata.description,
    name: siteMetadata.title,
    url: siteMetadata.url,
  },

  umami: {
    domains: ['privatimkerei-hoffmann.de'],
    ignoreLocalhost: true,
    proxy: 'cloak',
  },
})
