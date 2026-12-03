<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('technologies.title'),
  description: () => t('technologies.description'),
  ogTitle: () => t('technologies.title'),
  ogDescription: () => t('technologies.description'),
})

// Названия технологий одинаковы на всех языках, переводятся только заголовки групп.
// Ключ группы = ключ перевода technologies.groups.<key>.
// Иконки — контурные из одного набора, серые: цвет несут только названия групп.
// Версии PHP и MySQL — те же, что на главной (home.skills).
const groups: { key: string, icon: string, items: string[] }[] = [
  { key: 'backend', icon: 'mdi-code-braces', items: ['PHP 4.4–8.3', 'Laravel 10–12', 'Symfony 6–7', 'Slim', 'REST API', 'OpenAPI', 'JWT', 'DDD'] },
  { key: 'databases', icon: 'mdi-database-outline', items: ['MySQL 5.7–8.3', 'Redis', 'Elasticsearch', 'AWS S3'] },
  { key: 'queues', icon: 'mdi-swap-horizontal', items: ['RabbitMQ', 'Laravel Queues', 'Laravel Horizon', 'WebSocket (Laravel Reverb)'] },
  { key: 'frontend', icon: 'mdi-monitor', items: ['Vue 2 / 3', 'Nuxt 4', 'React', 'Vuetify', 'Tailwind CSS', 'TypeScript'] },
  { key: 'devops', icon: 'mdi-cloud-outline', items: ['Docker', 'Docker Compose', 'Nginx', 'AWS', 'GitHub Actions', 'Git'] },
  { key: 'quality', icon: 'mdi-check-circle-outline', items: ['PHPUnit', 'PHPStan / Larastan', 'Laravel Pint (PSR-12)'] },
]
</script>

<template>
  <section>
    <h1 class="text-h4 font-weight-medium mb-2">
      {{ t('technologies.title') }}
    </h1>
    <p class="text-body-1 text-medium-emphasis mb-8">
      {{ t('technologies.intro') }}
    </p>

    <!-- группы строками, как разделы репозиториев на главной: слева название, справа метки -->
    <ul class="stack">
      <li
        v-for="group in groups"
        :key="group.key"
        class="stack-row"
      >
        <h2 class="group-title">
          <v-icon
            :icon="group.icon"
            size="18"
            class="group-icon"
            aria-hidden="true"
          />
          <span class="group-name">{{ t(`technologies.groups.${group.key}`) }}</span>
          <span class="count mono">{{ group.items.length }}</span>
        </h2>

        <ul class="tags">
          <li
            v-for="item in group.items"
            :key="item"
            class="tag"
          >
            {{ item }}
          </li>
        </ul>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.stack {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.stack-row {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 16px;
  align-items: start;
  padding: 20px 12px;
  border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

/* название группы — тем же синим, что разделы на главной; иконка и число — серые */
.group-title {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 28px;
  margin: 0;
  font-size: 15px;
  line-height: 20px;
  font-weight: 500;
}

.group-name {
  color: rgb(var(--v-theme-primary));
}

.group-icon,
.count {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.count {
  font-size: 12px;
  font-weight: 400;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* на телефоне: название группы над метками */
@media (max-width: 600px) {
  .stack-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 16px 4px;
  }
}
</style>
