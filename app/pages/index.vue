<script setup lang="ts">
const { t } = useI18n()

const { data: sections } = await useFetch<ProjectSections>('/api/projects', { default: () => ({}) })

// Названия разделов — имена технологий, одинаковые на всех языках
const groupTitles: Record<string, string> = {
  php: 'PHP',
  symfony: 'Symfony',
  laravel: 'Laravel',
  nuxt: 'Nuxt',
  ddd: 'DDD',
}

// Раздел, в котором больше MAX_VISIBLE репозиториев, открывается с первыми COLLAPSED,
// остальные — по кнопке «Показать ещё»
const MAX_VISIBLE = 3
const COLLAPSED = 2
const hasMore = (items: Project[]) => items.length > MAX_VISIBLE
const shown = (items: Project[]) => hasMore(items) ? items.slice(0, COLLAPSED) : items
const hidden = (items: Project[]) => hasMore(items) ? items.slice(COLLAPSED) : []

// при загрузке все разделы закрыты
const openGroup = ref<string | undefined>()

// У каждого раздела своя иконка ссылки на GitHub (решили оставить все варианты).
// Раздел, которого здесь нет, получит иконку по умолчанию из RepoLink (mdi-github).
const linkIconVariants: Record<string, string> = {
  php: 'mdi-github',
  symfony: 'mdi-git',
  laravel: 'text:git',
  nuxt: 'mdi-source-branch',
  ddd: 'mdi-source-repository',
}

// разделы, где нажали «Показать ещё»
const expanded = ref<Record<string, boolean>>({})
const toggleMore = (name: string) => {
  expanded.value[name] = !expanded.value[name]
}

const skills = ['php', 'mysql', 'js'] as const

// контакты — из shared/utils/site.ts (там же они для JSON-LD sameAs)
const contacts = [
  { label: 'LinkedIn', icon: 'mdi-linkedin', href: PROFILE.linkedin },
  { label: 'GitHub', icon: 'mdi-github', href: PROFILE.github },
]

// главная — страница профиля: schema.org ProfilePage указывает на Person из layouts/default.vue
const localePath = useLocalePath()
useHead(() => ({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      'url': `${SITE_URL}${localePath('/')}`,
      'mainEntity': { '@id': `${SITE_URL}/#person` },
    }),
  }],
}))
</script>

<!-- один корневой элемент: Nuxt требует его у страниц для переходов -->
<template>
  <div>
    <!-- дизайн сайта: над фото, отдельной строкой; действует на всех страницах -->
    <DesignSwitcher class="mb-6 enter-fade" />

    <section class="intro">
      <!-- Фото появляется с задержкой. Под ним мигает надпись «lazy load»: видна, пока фото
           не появилось или ещё грузится (прозрачная, ещё не загруженная картинка её не закрывает) -->
      <div class="photo-frame">
        <span
          class="photo-placeholder mono"
          aria-hidden="true"
        >{{ t('home.lazy_load') }}</span>
        <NuxtImg
          src="/images/new_my_foto.png"
          loading="lazy"
          width="200"
          height="147"
          class="photo"
          :alt="t('home.photo_alt')"
        />
      </div>

      <div>
        <h1 class="display mb-1 enter-from-top">
          {{ t('home.name') }}
        </h1>
        <p class="role text-h6 text-medium-emphasis mb-3 enter-from-right">
          {{ t('home.role') }}
        </p>
        <p class="text-body-1 text-medium-emphasis mb-4">
          {{ t('home.description', { years: PROFILE.experienceYears }) }}
        </p>
        <ul class="tags">
          <li
            v-for="skill in skills"
            :key="skill"
            class="tag"
          >
            {{ t(`home.skills.${skill}`) }}
          </li>
        </ul>
      </div>
    </section>

    <!-- Полоса фактов и контактов между блоком с фото и репозиториями: статус, город, ссылки.
         Короткие утвердительные факты — то, что поисковики и ИИ-ответы цитируют о человеке. -->
    <section
      class="contact-bar"
      :aria-label="t('home.contacts')"
    >
      <p class="fact fact-open">
        <span
          class="status-dot"
          aria-hidden="true"
        />
        {{ t('home.open') }}
      </p>
      <p class="fact">
        <v-icon
          icon="mdi-map-marker-outline"
          size="18"
          class="fact-icon"
          aria-hidden="true"
        />
        {{ t('home.location') }} · {{ t('home.relocation') }}
      </p>
      <ul class="contacts">
        <li
          v-for="contact in contacts"
          :key="contact.label"
        >
          <a
            :href="contact.href"
            target="_blank"
            rel="noopener noreferrer me"
            class="contact"
          >
            <v-icon
              :icon="contact.icon"
              size="18"
              aria-hidden="true"
            />
            {{ contact.label }}
          </a>
        </li>
      </ul>
    </section>

    <section class="mt-12">
      <h2 class="section-title text-h6 mb-4">
        {{ t('home.repositories') }}
      </h2>

      <!-- аккордеон Vuetify: клавиатура, aria-expanded и плавное открытие из коробки -->
      <v-expansion-panels
        v-model="openGroup"
        class="repo-panels"
        variant="accordion"
        flat
        static
      >
        <v-expansion-panel
          v-for="(items, name) in sections"
          :key="name"
          :value="name"
        >
          <v-expansion-panel-title>
            <span class="group-name">{{ groupTitles[name] ?? name }}</span>
            <span class="count mono">{{ items.length }}</span>
          </v-expansion-panel-title>

          <v-expansion-panel-text>
            <ul class="repo-list">
              <li
                v-for="project in shown(items)"
                :key="project.git"
              >
                <RepoLink
                  :project="project"
                  :link-icon="linkIconVariants[name]"
                />
              </li>
            </ul>

            <template v-if="hasMore(items)">
              <v-expand-transition>
                <ul
                  v-show="expanded[name]"
                  :id="`more-${name}`"
                  class="repo-list pt-1"
                >
                  <li
                    v-for="project in hidden(items)"
                    :key="project.git"
                  >
                    <RepoLink
                      :project="project"
                      :link-icon="linkIconVariants[name]"
                    />
                  </li>
                </ul>
              </v-expand-transition>

              <v-btn
                :aria-expanded="expanded[name] ? 'true' : 'false'"
                :aria-controls="`more-${name}`"
                :append-icon="expanded[name] ? 'mdi-chevron-up' : 'mdi-chevron-down'"
                variant="text"
                size="small"
                class="more text-none mt-1"
                @click="toggleMore(name)"
              >
                {{ expanded[name] ? t('home.show_less') : t('home.show_more', { n: hidden(items).length }) }}
              </v-btn>
            </template>
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </section>
  </div>
</template>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 32px;
  align-items: center;
  /* строка, въезжающая справа, не должна давать горизонтальную прокрутку */
  overflow-x: clip;
}

/* имя и должность: шрифт, размер и начертание задаёт дизайн (assets/css/designs.css) */
.display {
  font-family: var(--v-font-heading, var(--v-font-body, inherit));
  font-size: var(--d-display-size);
  font-weight: var(--d-display-weight);
  line-height: var(--d-display-line);
  letter-spacing: var(--d-display-tracking);
}

.section-title {
  font-family: var(--v-font-heading, var(--v-font-body, inherit));
  font-weight: var(--d-section-weight);
}

.role {
  font-family: var(--d-role-font);
  font-style: var(--d-role-style);
  font-weight: var(--d-role-weight);
}

/* --- Появление при загрузке: только opacity и transform, одна кривая для всех --- */
.intro {
  --enter-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* имя — сверху */
.enter-from-top {
  animation: enter-from-top 800ms var(--enter-ease) both;
}

/* должность — справа, чуть позже имени */
.enter-from-right {
  animation: enter-from-right 800ms var(--enter-ease) 200ms both;
}

/* переключатель дизайна — просто проявляется, без сдвига */
.enter-fade {
  /* стоит вне .intro, где объявлена --enter-ease, поэтому кривая — та же, но явно */
  animation: photo-in 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes enter-from-top {
  from {
    opacity: 0;
    transform: translateY(-24px);
  }
}

@keyframes enter-from-right {
  from {
    opacity: 0;
    transform: translateX(40px);
  }
}

/* рамка фото: место занято сразу (600×440), поэтому текст рядом не прыгает */
.photo-frame {
  position: relative;
  width: 200px;
  aspect-ratio: 600 / 440;
  border: var(--d-photo-border);
  border-radius: var(--d-radius-l);
  overflow: hidden;
  background: rgb(var(--v-theme-surface-light));
  box-shadow: var(--d-photo-shadow);
}

.photo-placeholder {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  animation: placeholder-blink 1.6s ease-in-out infinite;
}

.photo {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: var(--d-photo-filter);
  animation: photo-in 600ms var(--enter-ease) 1.2s both;
}

@keyframes placeholder-blink {
  50% {
    opacity: 0.3;
  }
}

@keyframes photo-in {
  from {
    opacity: 0;
  }
}

/* кто отключил анимации в системе — видит всё сразу, без движения и мигания */
@media (prefers-reduced-motion: reduce) {
  .contact {
    transition: none;
  }

  .enter-fade,
  .enter-from-top,
  .enter-from-right,
  .photo,
  .photo-placeholder {
    animation: none;
  }
}

/* --- полоса фактов и контактов --- */
.contact-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
  margin-top: 32px;
  padding: 12px;
  border-top: 1px solid var(--d-hairline);
  border-bottom: 1px solid var(--d-hairline);
}

.fact {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.fact-open {
  color: rgb(var(--v-theme-on-surface));
}

/* статус «открыт к предложениям»: неподвижная точка цвета успеха, без пульсации */
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgb(var(--v-theme-success));
  box-shadow: 0 0 0 3px rgba(var(--v-theme-success), 0.18);
}

.fact-icon {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.contacts {
  display: flex;
  gap: 8px;
  margin: 0 0 0 auto;
  padding: 0;
  list-style: none;
}

.contact {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  padding: 0 12px;
  border: 1px solid var(--d-hairline);
  border-radius: var(--d-radius-m);
  color: rgb(var(--v-theme-on-surface));
  font-size: 14px;
  text-decoration: none;
  transition: color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.contact:hover {
  border-color: rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-primary));
}

.contact:focus-visible {
  outline: 2px solid rgb(var(--v-theme-primary));
  outline-offset: 2px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  list-style: none;
  padding: 0;
}

/* аккордеон в стиле страницы: без фона и теней, разделы делят тонкие линии */
.repo-panels {
  border-top: var(--d-rule);
}

.repo-panels :deep(.v-expansion-panel) {
  background: transparent;
  border-bottom: 1px solid var(--d-hairline);
  border-radius: 0;
}

/* у Vuetify между панелями своя линия — она дублирует нашу */
.repo-panels :deep(.v-expansion-panel::after) {
  display: none;
}

.repo-panels :deep(.v-expansion-panel-title) {
  min-height: 48px;
  padding: 12px;
  border-radius: var(--d-radius-m);
  font-size: 15px;
}

.repo-panels :deep(.v-expansion-panel-title--active) {
  min-height: 48px;
}

.repo-panels :deep(.v-expansion-panel-text__wrapper) {
  padding: 0 0 12px;
}

.group-name {
  font-family: var(--d-group-font);
  font-size: var(--d-group-size);
  font-weight: var(--d-group-weight);
  color: rgb(var(--v-theme-primary));
}

.count {
  margin-left: 8px;
  font-size: 12px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.repo-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  list-style: none;
  padding: 0;
}

.more {
  margin-left: 4px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

@media (max-width: 600px) {
  .intro {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .photo-frame {
    width: 160px;
  }

  /* на телефоне факты и кнопки — столбиком, кнопки слева */
  .contact-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    padding: 12px 4px;
  }

  .contacts {
    margin-left: 0;
  }
}
</style>
