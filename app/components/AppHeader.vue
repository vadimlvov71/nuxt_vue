<script setup lang="ts">
// Ссылки через localePath: при strategy 'prefix' все страницы живут под /en/... и /uk/...,
// ссылка на '/technologies' без префикса вела бы на 404.
const { t, locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { isDark, toggle } = useSiteTheme()
const { design } = useSiteDesign()

// образец «Aa» в меню набран шрифтом самого дизайна — разницу видно до выбора
const designFonts: Record<SiteDesign, string> = {
  quiet: 'inherit',
  editorial: '\'Literata\', Georgia, serif',
  bold: '\'Unbounded\', system-ui, sans-serif',
}

const links = [
  { to: '/', label: 'nav.home', icon: 'mdi-home-outline' },
  { to: '/job_experience', label: 'nav.job_experience', icon: 'mdi-briefcase-outline' },
  { to: '/technologies', label: 'nav.technologies', icon: 'mdi-code-tags' },
]
</script>

<template>
  <!-- v-sheet, а не v-app-bar: у app-bar фиксированная высота, а на узком экране меню переносится -->
  <!-- Шапка нейтральная: фон страницы и тонкая линия снизу. Акцентный цвет — только у текущей страницы. -->
  <v-sheet
    tag="header"
    color="surface"
    border="b"
  >
    <div class="header">
      <nav class="d-flex flex-wrap ga-1">
        <v-btn
          v-for="link in links"
          :key="link.to"
          :to="localePath(link.to)"
          :prepend-icon="link.icon"
          variant="text"
          class="nav-link text-none"
          exact
        >
          {{ t(link.label) }}
        </v-btn>
      </nav>

      <div class="d-flex align-center ga-2">
        <!-- переключатель — ссылки на ту же страницу на другом языке: работают без JS и видны поисковикам -->
        <nav
          :aria-label="t('nav.language')"
          class="lang"
        >
          <v-btn
            v-for="loc in locales"
            :key="loc.code"
            :to="switchLocalePath(loc.code)"
            :hreflang="loc.code"
            :lang="loc.code"
            :title="loc.name"
            :aria-current="locale === loc.code ? 'true' : undefined"
            :class="{ 'lang-current': locale === loc.code }"
            variant="text"
            size="small"
            class="lang-link mono text-uppercase"
          >
            {{ loc.code }}
          </v-btn>
        </nav>

        <!-- дизайн сайта: меню из трёх пунктов; светлая/тёмная тема — отдельная кнопка рядом -->
        <v-menu location="bottom end">
          <template #activator="{ props: menu }">
            <v-btn
              v-bind="menu"
              icon="mdi-palette-outline"
              :aria-label="`${t('nav.design')}: ${t(`design.${design}`)}`"
              :title="`${t('nav.design')}: ${t(`design.${design}`)}`"
              variant="text"
              size="small"
              class="muted"
            />
          </template>

          <v-list
            :aria-label="t('nav.design')"
            density="compact"
            class="design-list"
          >
            <v-list-item
              v-for="name in SITE_DESIGNS"
              :key="name"
              :active="design === name"
              :aria-current="design === name ? 'true' : undefined"
              color="primary"
              @click="design = name"
            >
              <template #prepend>
                <span
                  class="design-sample"
                  :style="{ fontFamily: designFonts[name] }"
                  aria-hidden="true"
                >Aa</span>
              </template>
              <v-list-item-title>{{ t(`design.${name}`) }}</v-list-item-title>
              <template #append>
                <v-icon
                  v-if="design === name"
                  icon="mdi-check"
                  size="18"
                  aria-hidden="true"
                />
              </template>
            </v-list-item>
          </v-list>
        </v-menu>

        <v-btn
          :icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
          :aria-label="t(isDark ? 'nav.theme_light' : 'nav.theme_dark')"
          :title="t(isDark ? 'nav.theme_light' : 'nav.theme_dark')"
          variant="text"
          size="small"
          class="muted"
          @click="toggle"
        />
      </div>
    </div>
  </v-sheet>
</template>

<style scoped>
/* по ширине и отступам совпадает с контейнером страницы (layouts/default.vue) */
.header {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
  max-width: 960px;
  margin: 0 auto;
  padding: 8px 16px;
}

/* на телефоне: без иконок ссылки помещаются в одну строку, язык и тема — во второй справа */
@media (max-width: 600px) {
  .nav-link :deep(.v-btn__prepend) {
    display: none;
  }
}

.header > div {
  margin-left: auto;
}

.nav-link,
.muted {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

/* текущая страница: цвет акцента; лёгкая подложка — от Vuetify (v-btn--active) */
.nav-link.v-btn--active {
  color: rgb(var(--v-theme-primary));
}

/* EN / UK — одна группа в тонкой рамке, текущий язык на приподнятой поверхности */
.lang {
  display: flex;
  gap: 2px;
  padding: 2px;
  border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
  border-radius: 8px;
}

.lang-link {
  min-width: 36px;
  border-radius: 6px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.lang-link.lang-current {
  background: rgb(var(--v-theme-surface-light));
  color: rgb(var(--v-theme-on-surface));
}

/* меню дизайнов: образец «Aa» — фиксированной ширины, чтобы названия стояли ровно */
.design-list {
  min-width: 200px;
}

.design-sample {
  display: inline-block;
  width: 44px;
  font-size: 18px;
  line-height: 1;
  font-weight: 600;
}

/* у ссылки на текущий язык Vuetify тоже ставит v-btn--active — его подложка здесь не нужна */
.lang-link.lang-current :deep(.v-btn__overlay) {
  opacity: 0;
}
</style>
