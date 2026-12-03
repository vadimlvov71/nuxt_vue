/** Дизайны сайта. Первый — по умолчанию. Светлая/тёмная тема переключается отдельно, внутри каждого. */
export const SITE_DESIGNS = ['quiet', 'editorial', 'bold'] as const
export type SiteDesign = typeof SITE_DESIGNS[number]

const isSiteDesign = (value: unknown): value is SiteDesign =>
  SITE_DESIGNS.includes(value as SiteDesign)

/**
 * Дизайн сайта, сохранённый в cookie на год — как тема (useSiteTheme):
 * сервер читает её при SSR и сразу отдаёт страницу в нужном дизайне, без вспышки.
 */
export function useSiteDesign() {
  const stored = useCookie<string>('design', {
    default: () => SITE_DESIGNS[0],
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })

  // cookie можно подделать или в ней мог остаться удалённый дизайн — тогда берём дизайн по умолчанию
  const design = computed<SiteDesign>({
    get: () => isSiteDesign(stored.value) ? stored.value : SITE_DESIGNS[0],
    set: (value) => {
      stored.value = value
    },
  })

  // имя темы Vuetify: у дизайна по умолчанию — просто light/dark, у остальных — '<дизайн>-light'
  const { theme } = useSiteTheme()
  const vuetifyTheme = computed(() =>
    design.value === SITE_DESIGNS[0] ? theme.value : `${design.value}-${theme.value}`,
  )

  return { design, vuetifyTheme }
}
