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
const { t } = useI18n()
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
})
</script>

<style scoped>
.page {
  max-width: 960px;
}
</style>
