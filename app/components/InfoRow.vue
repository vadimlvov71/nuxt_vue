<script setup lang="ts">
// Строка-рубрика страниц AI и GEO (как группы на Technologies): слева иконка, синее название
// и серая подпись (автор, номер шага, путь к файлу), справа — содержимое из слота.
// Ставится внутрь <ul class="info-stack"> или <ol class="info-stack"> (стили — assets/css/main.css).
withDefaults(defineProps<{
  icon: string
  title: string
  sub?: string
  /** название моноширинным — для имён файлов */
  mono?: boolean
  /** уровень заголовка: h2 — строка сама по себе раздел, h3 — строка внутри раздела «## …» */
  level?: 2 | 3
}>(), {
  sub: undefined,
  mono: false,
  level: 3,
})
</script>

<template>
  <li class="info-row">
    <div>
      <component
        :is="`h${level}`"
        class="info-title"
      >
        <v-icon
          :icon="icon"
          size="18"
          class="info-icon"
          aria-hidden="true"
        />
        <span
          class="info-name"
          :class="{ mono }"
        >{{ title }}</span>
      </component>
      <p
        v-if="sub"
        class="info-sub mono"
      >
        {{ sub }}
      </p>
    </div>
    <div>
      <slot />
    </div>
  </li>
</template>

<style scoped>
.info-row {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 16px;
  align-items: start;
  padding: 20px 12px;
  border-bottom: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

/* название — синим, как группы на Technologies; иконка и подпись — серые */
.info-title {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 28px;
  margin: 0;
  font-size: 15px;
  line-height: 20px;
  font-weight: 500;
}

.info-name {
  color: rgb(var(--v-theme-primary));
  overflow-wrap: anywhere;
}

.info-icon,
.info-sub {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

/* подпись — с отступом под текст названия, а не под иконку */
.info-sub {
  margin: 4px 0 0 28px;
  font-size: 12px;
}

/* на телефоне: название над содержимым */
@media (max-width: 600px) {
  .info-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 16px 4px;
  }
}
</style>
