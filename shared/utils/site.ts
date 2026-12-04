// Сведения о сайте и владельце — один источник для страниц, JSON-LD, sitemap.xml и nuxt.config.
// Папка shared/ видна и приложению, и серверу (server/routes), экспорт импортируется автоматически.

/** Адрес сайта на проде. Канонические ссылки, hreflang, sitemap и JSON-LD строятся от него. */
export const SITE_URL = 'https://nuxt-vue-teal.vercel.app'

/** Страницы сайта (без префикса языка) — для sitemap.xml. Новая страница — добавить сюда. */
export const SITE_PAGES = ['/', '/job_experience', '/technologies', '/ai', '/geo'] as const

export const PROFILE = {
  name: 'Vadim Podolian',
  // так же пишут имя в украинских источниках — ИИ-поиск свяжет оба написания
  alternateName: 'Вадим Подолян',
  experienceYears: 14,
  photo: '/images/new_my_foto.png',
  github: 'https://github.com/vadimlvov71',
  linkedin: 'https://www.linkedin.com/in/%D0%B2%D0%B0%D0%B4%D0%B8%D0%BC-%D0%BF%D0%BE%D0%B4%D0%BE%D0%BB%D1%8F%D0%BD-a8b56593/',
  // для JSON-LD (schema.org): код страны — ISO 3166
  countryCode: 'UA',
  // ключевые навыки для JSON-LD knowsAbout; полный список — на странице Technologies
  knowsAbout: [
    'PHP', 'Laravel', 'Symfony', 'Yii2', 'REST API', 'MySQL', 'Redis', 'Elasticsearch',
    'RabbitMQ', 'Docker', 'AWS', 'Vue.js', 'Nuxt', 'TypeScript', 'Domain-Driven Design',
  ],
} as const
