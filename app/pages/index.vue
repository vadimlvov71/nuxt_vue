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

// Имя репозитория берём из ссылки на GitHub: так все названия в одном виде, как в git
const repoSlug = (url: string) => url.replace(/\/+$/, '').split('/').pop() ?? url

const skills = ['php', 'mysql', 'js'] as const
</script>

<!-- один корневой элемент: Nuxt требует его у страниц для переходов -->
<template>
  <div>
    <section class="intro">
      <NuxtImg
        src="/images/new_my_foto.png"
        loading="lazy"
        placeholder
        width="200"
        class="photo"
        :alt="t('home.photo_alt')"
      />

      <div>
        <h1 class="text-h4 font-weight-medium mb-1">
          {{ t('home.name') }}
        </h1>
        <p class="text-h6 font-weight-regular text-medium-emphasis mb-3">
          {{ t('home.role') }}
        </p>
        <p class="text-body-1 text-medium-emphasis mb-4">
          {{ t('home.description') }}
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

    <section class="mt-12">
      <h2 class="text-h6 font-weight-medium mb-4">
        {{ t('home.repositories') }}
      </h2>

      <!-- все репозитории сразу на виду: их немного, а это главное содержимое страницы -->
      <div
        v-for="(items, name) in sections"
        :key="name"
        class="repo-group"
      >
        <h3 class="group-title">
          {{ groupTitles[name] ?? name }}
          <span class="count mono">{{ items.length }}</span>
        </h3>

        <ul class="repo-list">
          <li
            v-for="project in items"
            :key="project.git"
          >
            <a
              :href="project.git"
              target="_blank"
              rel="noopener noreferrer"
              class="repo"
            >
              <span class="repo-slug mono">{{ repoSlug(project.git) }}</span>
              <span class="repo-desc">{{ project.description }}</span>
              <v-icon
                icon="mdi-arrow-top-right"
                size="16"
                class="repo-icon"
                aria-hidden="true"
              />
            </a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 32px;
  align-items: center;
}

.photo {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: 12px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  list-style: none;
  padding: 0;
}

/* раздел: слева название и число, справа список — как колонки в выводе git */
.repo-group {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 16px;
  padding: 16px 0;
  border-top: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.group-title {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 0;
  padding-top: 8px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
}

.count {
  font-size: 12px;
  font-weight: 400;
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

.repo {
  display: grid;
  grid-template-columns: minmax(0, 320px) 1fr 16px;
  gap: 16px;
  align-items: center;
  min-height: 40px;
  padding: 8px 12px;
  border-radius: 8px;
  color: inherit;
  text-decoration: none;
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.repo:hover {
  background: rgb(var(--v-theme-surface-light));
}

.repo:focus-visible {
  outline: 2px solid rgb(var(--v-theme-primary));
  outline-offset: 2px;
}

.repo-slug {
  font-size: 14px;
  line-height: 20px;
  overflow-wrap: anywhere;
}

.repo:hover .repo-slug {
  color: rgb(var(--v-theme-primary));
}

.repo-desc {
  font-size: 14px;
  line-height: 20px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.repo-icon {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

@media (max-width: 600px) {
  .intro {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .photo {
    width: 160px;
  }

  .repo-group {
    grid-template-columns: 1fr;
    gap: 4px;
  }

  .repo {
    grid-template-columns: 1fr 16px;
    gap: 4px 12px;
  }

  .repo-slug {
    grid-column: 1;
  }

  .repo-desc {
    grid-column: 1;
    grid-row: 2;
  }

  .repo-icon {
    grid-column: 2;
    grid-row: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .repo {
    transition: none;
  }
}
</style>
