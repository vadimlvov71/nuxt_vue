// https://nuxt.com/docs/api/configuration/nuxt-config
import { SITE_URL } from './shared/utils/site'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxtjs/i18n', '@nuxt/image', 'vuetify-nuxt-module'],

  // Заголовок, description, lang и hreflang задаёт layouts/default.vue (с учётом языка).
  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  // общие стили: моноширинный шрифт для меток; переменные дизайнов и их шрифты (useSiteDesign)
  css: ['~/assets/css/main.css', '~/assets/css/fonts.css', '~/assets/css/designs.css'],

  ignore: ['**/*.test.*', 'docs/**'],

  devServer: {
    host: '0.0.0.0',
    port: 3000,
  },

  vite: {
    server: { watch: { ignored: ['**/node_modules/**', '**/.git/**'] } },
  },

  // типы проверяются отдельно (npm run typecheck, в CI), а не при каждой сборке:
  // так dev-сервер и сборка не замедляются
  typescript: { typeCheck: false },

  // правила ESLint: рекомендованные Nuxt + единый стиль кода (отступ 2, одинарные кавычки, без ;)
  eslint: {
    config: {
      stylistic: true,
    },
  },

  i18n: {
    // для canonical, hreflang и og:url — адрес прода (shared/utils/site.ts), и в разработке тоже:
    // иначе поисковики получали бы ссылки на localhost. Переопределяется NUXT_PUBLIC_I18N_BASE_URL.
    baseUrl: SITE_URL,
    // файлы в i18n/locales/<code>/; новый файл перевода — добавить в files у каждого языка
    langDir: 'locales',
    locales: [
      {
        code: 'en',
        name: 'English',
        // BCP 47: из него i18n ставит <html lang> и ссылки hreflang
        language: 'en-US',
        files: ['en/common.json', 'en/home.json', 'en/job_experience.json', 'en/technologies.json', 'en/ai.json', 'en/geo.json'],
      },
      {
        code: 'uk',
        name: 'Українська',
        language: 'uk-UA',
        files: ['uk/common.json', 'uk/home.json', 'uk/job_experience.json', 'uk/technologies.json', 'uk/ai.json', 'uk/geo.json'],
      },
    ],
    defaultLocale: 'en',
    // все страницы с префиксом языка: /en/..., /uk/...
    strategy: 'prefix',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
    },
  },

  // Единственный источник цветов сайта: в компонентах цвета берутся из темы
  // (color="primary", rgb(var(--v-theme-...))), а не задаются вручную.
  // Какая тема включена, решает cookie (composables/useSiteTheme.ts).
  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'light',
        themes: {
          // Нейтральные цвета — серая шкала (graphite), акцент — один синий и только на важном.
          // primary в светлой теме чуть темнее #007acc: белый текст на нём и он сам как текст
          // на светлом фоне дают контраст 4.5:1 (у #007acc на #fafafa меньше).
          'light': {
            dark: false,
            colors: {
              'primary': '#006cb8',
              'secondary': '#0f4c75',
              'background': '#fafafa',
              'surface': '#ffffff',
              'surface-light': '#f4f4f5',
              'on-background': '#171717',
              'on-surface': '#171717',
              'success': '#16a34a',
            },
            variables: {
              'border-color': '#171717',
              'border-opacity': 0.08,
              'medium-emphasis-opacity': 0.7,
            },
          },
          'dark': {
            dark: true,
            colors: {
              'primary': '#4fb3ff',
              'secondary': '#9ccfff',
              'background': '#141415',
              'surface': '#19191b',
              'surface-light': '#232325',
              'on-background': '#ededed',
              'on-surface': '#ededed',
              'success': '#4cc38a',
            },
            variables: {
              'border-color': '#ededed',
              'border-opacity': 0.08,
              'medium-emphasis-opacity': 0.68,
            },
          },
          // Дизайны «Редакционный» и «Смелый» (composables/useSiteDesign.ts): своя пара тем у каждого.
          // Акцент и текст на фоне — контраст не ниже 4.5:1, как у light/dark выше.
          'editorial-light': {
            dark: false,
            colors: {
              'primary': '#8c2f1b',
              'secondary': '#5c4a3a',
              'background': '#f6f2ea',
              'surface': '#fbf9f4',
              'surface-light': '#efe9dd',
              'on-background': '#1c1917',
              'on-surface': '#1c1917',
              'success': '#3f7d3a',
            },
            variables: {
              'border-color': '#1c1917',
              'border-opacity': 0.12,
              'medium-emphasis-opacity': 0.72,
            },
          },
          'editorial-dark': {
            dark: true,
            colors: {
              'primary': '#e8a48a',
              'secondary': '#cbb8a4',
              'background': '#15130f',
              'surface': '#1b1915',
              'surface-light': '#25221c',
              'on-background': '#ece5d8',
              'on-surface': '#ece5d8',
              'success': '#8cc084',
            },
            variables: {
              'border-color': '#ece5d8',
              'border-opacity': 0.1,
              'medium-emphasis-opacity': 0.7,
            },
          },
          'bold-light': {
            dark: false,
            colors: {
              'primary': '#c2410c',
              'secondary': '#0a0a0a',
              'background': '#ffffff',
              'surface': '#ffffff',
              'surface-light': '#f1f1ee',
              'on-background': '#0a0a0a',
              'on-surface': '#0a0a0a',
              'success': '#15803d',
            },
            variables: {
              'border-color': '#0a0a0a',
              'border-opacity': 0.12,
              'medium-emphasis-opacity': 0.72,
            },
          },
          'bold-dark': {
            dark: true,
            colors: {
              'primary': '#ff7a3d',
              'secondary': '#f5f5f0',
              'background': '#0b0b0b',
              'surface': '#111111',
              'surface-light': '#1c1c1c',
              'on-background': '#f5f5f0',
              'on-surface': '#f5f5f0',
              'success': '#4ade80',
            },
            variables: {
              'border-color': '#f5f5f0',
              'border-opacity': 0.1,
              'medium-emphasis-opacity': 0.7,
            },
          },
        },
      },
    },
  },
})
