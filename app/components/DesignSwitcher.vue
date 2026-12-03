<script setup lang="ts">
const { t } = useI18n()
const { design } = useSiteDesign()
</script>

<!-- Переключатель дизайна сайта (стоит на главной над фото). Выбор хранится в cookie
     и действует на всех страницах. Группа кнопок — как EN/UK в шапке:
     тонкая рамка, текущий вариант на приподнятой поверхности. -->
<template>
  <div
    role="group"
    :aria-label="t('nav.design')"
    class="designs"
  >
    <v-btn
      v-for="name in SITE_DESIGNS"
      :key="name"
      :aria-pressed="design === name ? 'true' : 'false'"
      :class="{ 'design-current': design === name }"
      variant="text"
      size="small"
      class="design text-none"
      @click="design = name"
    >
      <!-- образец «Aa» набран шрифтом самого дизайна: разницу видно до выбора -->
      <span
        class="sample"
        :style="{ fontFamily: SITE_DESIGN_FONTS[name] }"
        aria-hidden="true"
      >Aa</span>
      {{ t(`design.${name}`) }}
    </v-btn>
  </div>
</template>

<style scoped>
.designs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--d-hairline);
  border-radius: calc(var(--d-radius-m) + 2px);
}

.design {
  border-radius: var(--d-radius-m);
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
  letter-spacing: 0;
}

.design.design-current {
  background: rgb(var(--v-theme-surface-light));
  color: rgb(var(--v-theme-on-surface));
}

.sample {
  margin-right: 6px;
  font-size: 15px;
  font-weight: 600;
}

/* на телефоне: меньше отступы, чтобы три варианта (и длинные украинские названия) встали в строку */
@media (max-width: 600px) {
  .design {
    padding: 0 8px;
  }

  .sample {
    margin-right: 4px;
  }
}

/* образец текущего дизайна — акцентным цветом: единственная цветная деталь группы */
.design-current .sample {
  color: rgb(var(--v-theme-primary));
}
</style>
