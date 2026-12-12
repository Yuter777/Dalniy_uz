<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
import { SITE_VERIFICATION } from '~/content/site'

const locale = useLocale()

// Search Console / Yandex Webmaster tasdiqlash teglari — faqat kod kiritilgan bo‘lsa chiqadi
const verificationMeta = [
  { name: 'google-site-verification', content: SITE_VERIFICATION.google },
  { name: 'yandex-verification', content: SITE_VERIFICATION.yandex },
].filter((m) => m.content)

useHead({
  htmlAttrs: { lang: () => locale.value },
  meta: verificationMeta,
  link: () => [
    { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
    { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/site.webmanifest' },
    // Shrift o‘z serverimizdan; lotin har doim kerak, kirill — ruscha sahifalarda
    { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/inter-latin-wght.woff2', crossorigin: '' },
    ...(locale.value === 'ru'
      ? [{ rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/inter-cyrillic-wght.woff2', crossorigin: '' }]
      : []),
  ],
})
</script>
