<script setup lang="ts">
// linkIcon — иконка ссылки на GitHub справа: имя иконки MDI ('mdi-github')
// или 'text:<слово>' — тогда вместо иконки маленькая моноширинная метка с этим словом
const props = withDefaults(defineProps<{ project: Project, linkIcon?: string }>(), {
  linkIcon: 'mdi-github',
})

const linkText = computed(() => props.linkIcon.startsWith('text:') ? props.linkIcon.slice(5) : null)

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
    <v-icon
      icon="mdi-folder-outline"
      size="18"
      class="repo-folder"
      aria-hidden="true"
    />
    <span class="repo-slug mono">{{ slug }}</span>
    <span class="repo-desc">{{ project.description }}</span>
    <span
      v-if="linkText"
      class="repo-badge mono"
      aria-hidden="true"
    >{{ linkText }}</span>
    <v-icon
      v-else
      :icon="linkIcon"
      size="18"
      class="repo-icon"
      aria-hidden="true"
    />
  </a>
</template>

<style scoped>
.repo {
  display: grid;
  grid-template-columns: 18px minmax(0, 320px) 1fr auto;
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

.repo-folder,
.repo-icon {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.repo:hover .repo-icon,
.repo:hover .repo-badge {
  color: rgb(var(--v-theme-primary));
}

/* вариант «text:git»: слово в тонкой рамке, как метки версий */
.repo-badge {
  padding: 0 6px;
  border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
  border-radius: 4px;
  font-size: 12px;
  line-height: 18px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

/* на телефоне: иконка папки и название в первой строке, описание под названием, ссылка справа */
@media (max-width: 600px) {
  .repo {
    grid-template-columns: 18px 1fr auto;
    gap: 4px 12px;
  }

  .repo-desc {
    grid-column: 2;
    grid-row: 2;
  }

  .repo-icon,
  .repo-badge {
    grid-column: 3;
    grid-row: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .repo {
    transition: none;
  }
}
</style>
