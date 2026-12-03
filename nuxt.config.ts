// https://nuxt.com/docs/api/configuration/nuxt-config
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

  // общие стили: моноширинный шрифт для меток версий и названий репозиториев
  css: ['~/assets/css/main.css'],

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
    // для canonical и hreflang; на проде задаётся переменной NUXT_PUBLIC_I18N_BASE_URL
    baseUrl: 'http://localhost:3000',
    // файлы в i18n/locales/<code>/; новый файл перевода — добавить в files у каждого языка
    langDir: 'locales',
    locales: [
      {
        code: 'en',
        name: 'English',
        // BCP 47: из него i18n ставит <html lang> и ссылки hreflang
        language: 'en-US',
        files: ['en/common.json', 'en/home.json', 'en/job_experience.json', 'en/technologies.json'],
      },
      {
        code: 'uk',
        name: 'Українська',
        language: 'uk-UA',
        files: ['uk/common.json', 'uk/home.json', 'uk/job_experience.json', 'uk/technologies.json'],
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
          light: {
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
          dark: {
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
        },
      },
    },
  },
})
