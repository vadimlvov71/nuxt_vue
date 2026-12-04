// /sitemap.xml — все страницы на всех языках, у каждой — ссылки на её версии на других языках
// (hreflang), как в <head> страниц. Без внешнего модуля: страниц мало, список — SITE_PAGES.
const LOCALES = ['en', 'uk'] as const
const DEFAULT_LOCALE = 'en'

const pageUrl = (locale: string, page: string) => `${SITE_URL}/${locale}${page === '/' ? '' : page}`

export default defineEventHandler((event) => {
  const urls = SITE_PAGES.flatMap(page => LOCALES.map((locale) => {
    const alternates = [
      ...LOCALES.map(alt => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${pageUrl(alt, page)}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LOCALE, page)}"/>`,
    ]
    return `  <url>\n    <loc>${pageUrl(locale, page)}</loc>\n${alternates.join('\n')}\n  </url>`
  }))

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
})
