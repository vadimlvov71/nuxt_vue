<!-- v-app — корень Vuetify: фон страницы и цвета всех компонентов берутся из темы.
     Класс design-<имя> включает переменные дизайна (assets/css/designs.css). -->
<template>
  <v-app
    :theme="vuetifyTheme"
    :class="`design-${design}`"
  >
    <AppHeader />
    <v-main>
      <v-container class="page py-8">
        <slot />
      </v-container>
    </v-main>
    <AppFooter />
  </v-app>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
// тема Vuetify складывается из дизайна и светлой/тёмной темы: 'editorial-dark' и т. п.
const { design, vuetifyTheme } = useSiteDesign()

// lang/dir у <html>, ссылки hreflang на другие языки и og:locale.
// Результат нужно передать в useHead: сам по себе useLocaleHead ничего не выводит.
const i18nHead = useLocaleHead()

useHead(() => ({
  htmlAttrs: i18nHead.value.htmlAttrs,
  link: i18nHead.value.link,
  meta: i18nHead.value.meta,
}))

// значения по умолчанию; страница может переопределить своими useSeoMeta
useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.description'),
  // превью ссылки в мессенджерах и соцсетях: фото — небольшое, поэтому карточка обычная, не широкая
  ogImage: `${SITE_URL}${PROFILE.photo}`,
  ogType: 'profile',
  twitterCard: 'summary',
})

// Машиночитаемый профиль (schema.org, JSON-LD) на каждой странице: по нему поисковики
// и ИИ-поиск связывают сайт, имя в двух написаниях, город и профили GitHub/LinkedIn.
const personId = `${SITE_URL}/#person`
useHead(() => ({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Person',
          '@id': personId,
          'name': PROFILE.name,
          'alternateName': PROFILE.alternateName,
          'jobTitle': t('home.role'),
          'description': t('home.description', { years: PROFILE.experienceYears }),
          'url': SITE_URL,
          'image': `${SITE_URL}${PROFILE.photo}`,
          'address': {
            '@type': 'PostalAddress',
            'addressLocality': t('home.city'),
            'addressCountry': PROFILE.countryCode,
          },
          'knowsAbout': PROFILE.knowsAbout,
          'sameAs': [PROFILE.github, PROFILE.linkedin],
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          'url': SITE_URL,
          'name': t('seo.title'),
          'inLanguage': locale.value,
          'author': { '@id': personId },
        },
      ],
    }),
  }],
}))
</script>

<style scoped>
.page {
  max-width: 960px;
}
</style>
