<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('geo.title'),
  description: () => t('geo.description'),
  ogTitle: () => t('geo.title'),
  ogDescription: () => t('geo.description'),
})

// Что сделано для ИИ-поиска — строки InfoRow, как на странице AI. Тексты — в geo.json.
// file — файл на сайте, который можно открыть и проверить; tags — термины или роботы.
const items = [
  { key: 'ssr', icon: 'mdi-code-tags', sub: 'SSR · Nuxt' },
  { key: 'facts', icon: 'mdi-card-account-details-outline', sub: '/' },
  { key: 'jsonld', icon: 'mdi-code-json', sub: 'JSON-LD', tags: ['Person', 'WebSite', 'ProfilePage'] },
  { key: 'urls', icon: 'mdi-web', sub: 'canonical · hreflang' },
  { key: 'sitemap', icon: 'mdi-sitemap', sub: 'XML', file: '/sitemap.xml' },
  { key: 'llms', icon: 'mdi-file-document-outline', sub: 'Markdown', file: '/llms.txt' },
]

// Роботы — как в public/robots.txt: поисковые разрешены, собирающие тексты для обучения — запрещены
const crawlers = [
  {
    key: 'search',
    icon: 'mdi-text-box-search-outline',
    sub: 'Allow',
    blocked: false,
    bots: ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'],
  },
  {
    key: 'training',
    icon: 'mdi-robot-off-outline',
    sub: 'Disallow',
    blocked: true,
    bots: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Meta-ExternalAgent', 'Bytespider'],
  },
]
</script>

<template>
  <section>
    <h1 class="text-h4 font-weight-medium mb-2">
      {{ t('geo.title') }}
    </h1>
    <p class="text-body-1 text-medium-emphasis mb-8">
      {{ t('geo.intro') }}
    </p>

    <ul class="info-stack">
      <InfoRow
        icon="mdi-text-box-search-outline"
        title="GEO"
        sub="Generative Engine Optimization"
        :level="2"
      >
        <p class="row-text">
          {{ t('geo.lead') }}
        </p>
        <p class="row-text row-text--muted">
          {{ t('geo.lead_note') }}
        </p>
      </InfoRow>
    </ul>

    <h2 class="md-h">
      <span
        class="md-mark"
        aria-hidden="true"
      >##</span>
      {{ t('geo.sections.done') }}
    </h2>
    <ul class="info-stack">
      <InfoRow
        v-for="item in items"
        :key="item.key"
        :icon="item.icon"
        :title="t(`geo.items.${item.key}.title`)"
        :sub="item.sub"
      >
        <p class="row-text">
          {{ t(`geo.items.${item.key}.text`) }}
        </p>
        <ul
          v-if="item.tags || item.file"
          class="tags"
        >
          <li
            v-for="tag in item.tags"
            :key="tag"
            class="tag"
          >
            {{ tag }}
          </li>
          <!-- файл на этом сайте: открыть и проверить -->
          <li v-if="item.file">
            <a
              :href="item.file"
              target="_blank"
              class="tag tag-link"
            >
              <v-icon
                icon="mdi-open-in-new"
                size="16"
                aria-hidden="true"
              />
              {{ item.file }}
            </a>
          </li>
        </ul>
      </InfoRow>
    </ul>

    <h2 class="md-h">
      <span
        class="md-mark"
        aria-hidden="true"
      >##</span>
      {{ t('geo.sections.crawlers') }}
    </h2>
    <ul class="info-stack">
      <InfoRow
        v-for="group in crawlers"
        :key="group.key"
        :icon="group.icon"
        :title="t(`geo.crawlers.${group.key}.title`)"
        :sub="group.sub"
      >
        <p class="row-text">
          {{ t(`geo.crawlers.${group.key}.text`) }}
        </p>
        <ul class="tags">
          <li
            v-for="bot in group.bots"
            :key="bot"
            class="tag"
            :class="{ 'tag-blocked': group.blocked }"
          >
            {{ bot }}
          </li>
          <li v-if="!group.blocked">
            <a
              href="/robots.txt"
              target="_blank"
              class="tag tag-link"
            >
              <v-icon
                icon="mdi-open-in-new"
                size="16"
                aria-hidden="true"
              />
              /robots.txt
            </a>
          </li>
        </ul>
      </InfoRow>
    </ul>
  </section>
</template>

<style scoped>
/* запрещённый робот — зачёркнут: видно сразу, без цвета-предупреждения */
.tag-blocked {
  text-decoration: line-through;
  text-decoration-color: rgba(var(--v-theme-on-surface), 0.45);
}
</style>
