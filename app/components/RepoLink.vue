<script setup lang="ts">
const props = defineProps<{ project: Project }>()

// Имя репозитория берём из ссылки на GitHub: так все названия в одном виде, как в git
const slug = computed(() => props.project.git.replace(/\/+$/, '').split('/').pop() ?? props.project.git)
</script>

<!-- строка репозитория: вся строка — ссылка на GitHub -->
<template>
  <a
    :href="project.git"
    target="_blank"
    rel="noopener noreferrer"
    class="repo"
  >
    <span class="repo-slug mono">{{ slug }}</span>
    <span class="repo-desc">{{ project.description }}</span>
    <v-icon
      icon="mdi-arrow-top-right"
      size="16"
      class="repo-icon"
      aria-hidden="true"
    />
  </a>
</template>

<style scoped>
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

/* на телефоне: название и описание друг под другом, стрелка справа */
@media (max-width: 600px) {
  .repo {
    grid-template-columns: 1fr 16px;
    gap: 4px 12px;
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
