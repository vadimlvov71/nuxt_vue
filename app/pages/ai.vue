<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('ai.title'),
  description: () => t('ai.description'),
  ogTitle: () => t('ai.title'),
  ogDescription: () => t('ai.description'),
})

// Имя «файла»-рубрики — как README.md, одно на всех языках
const FILE_NAME = 'AICOOPERATION.ME'

// Все блоки страницы — строки InfoRow (как группы на Technologies): слева иконка, название
// и серая подпись, справа текст и метки. Тексты — в i18n/locales/<код>/ai.json.

// шаги работы: подпись — номер шага
const steps = [
  { key: 'propose', icon: 'mdi-lightbulb-outline' },
  { key: 'critique', icon: 'mdi-scale-balance' },
  { key: 'record', icon: 'mdi-file-check-outline' },
] as const

// где записаны договорённости — метки в строке шага «Закрепляем в skill»; пути не переводятся
const ruleFiles = ['.claude/skills/git-conventions', '.claude/skills/docs-conventions', '~/.claude/CLAUDE.md']

const examples = [
  { key: 'theme', icon: 'mdi-theme-light-dark' },
  { key: 'name', icon: 'mdi-format-title' },
  { key: 'skills', icon: 'mdi-puzzle-outline' },
  { key: 'memory', icon: 'mdi-memory' },
] as const

// Дизайн-skills. unslop — основа дизайна «Тихий» и срабатывает сам; остальные — только на вызов
// по имени (так решили, чтобы стили не спорили между собой). Описания — ai.skills.<key>.
const skills = [
  { key: 'unslop', name: 'unslop', author: 'Heydamir', icon: 'mdi-broom', command: '/unslop', auto: true, repo: 'github.com/heydamir/unslop' },
  { key: 'frontend_design', name: 'frontend-design', author: 'Anthropic', icon: 'mdi-palette-outline', command: '/frontend-design', auto: false, repo: 'github.com/anthropics/skills' },
  { key: 'impeccable', name: 'Impeccable', author: 'Paul Bakaus', icon: 'mdi-tune-variant', command: '/impeccable audit', auto: false, repo: 'github.com/pbakaus/impeccable' },
  { key: 'hallmark', name: 'Hallmark', author: 'Nutlope', icon: 'mdi-seal-variant', command: '/hallmark audit', auto: false, repo: 'github.com/Nutlope/hallmark' },
]
</script>

<template>
  <section>
    <h1 class="text-h4 font-weight-medium mb-2">
      {{ t('ai.title') }}
    </h1>
    <p class="text-body-1 text-medium-emphasis mb-8">
      {{ t('ai.intro') }}
    </p>

    <!-- рубрика-файл: вступление -->
    <ul class="info-stack">
      <InfoRow
        icon="mdi-language-markdown-outline"
        :title="FILE_NAME"
        sub="README"
        :level="2"
        mono
      >
        <p class="row-text">
          {{ t('ai.lead') }}
        </p>
      </InfoRow>
    </ul>

    <h2 class="md-h">
      <span
        class="md-mark"
        aria-hidden="true"
      >##</span>
      {{ t('ai.sections.workflow') }}
    </h2>
    <ol class="info-stack">
      <InfoRow
        v-for="(step, i) in steps"
        :key="step.key"
        :icon="step.icon"
        :title="t(`ai.steps.${step.key}.title`)"
        :sub="String(i + 1).padStart(2, '0')"
      >
        <p class="row-text">
          {{ t(`ai.steps.${step.key}.text`) }}
        </p>
        <template v-if="step.key === 'record'">
          <p class="row-text row-text--muted">
            {{ t('ai.rules_text') }}
          </p>
          <ul class="tags">
            <li
              v-for="file in ruleFiles"
              :key="file"
              class="tag"
            >
              {{ file }}
            </li>
          </ul>
        </template>
      </InfoRow>
    </ol>

    <h2 class="md-h">
      <span
        class="md-mark"
        aria-hidden="true"
      >##</span>
      {{ t('ai.sections.examples') }}
    </h2>
    <ul class="info-stack">
      <InfoRow
        v-for="example in examples"
        :key="example.key"
        :icon="example.icon"
        :title="t(`ai.examples.${example.key}.title`)"
      >
        <!-- «Пропонував / Домовилися»: подпись моноширинным, решение — полным цветом -->
        <dl class="example">
          <dt class="mono">
            {{ t('ai.labels.proposed') }}
          </dt>
          <dd>{{ t(`ai.examples.${example.key}.proposed`) }}</dd>
          <dt class="mono">
            {{ t('ai.labels.agreed') }}
          </dt>
          <dd class="example-agreed">
            {{ t(`ai.examples.${example.key}.agreed`) }}
          </dd>
        </dl>
      </InfoRow>
    </ul>

    <h2 class="md-h">
      <span
        class="md-mark"
        aria-hidden="true"
      >##</span>
      {{ t('ai.sections.skills') }}
    </h2>
    <ul class="info-stack">
      <InfoRow
        v-for="skill in skills"
        :key="skill.key"
        :icon="skill.icon"
        :title="skill.name"
        :sub="skill.author"
      >
        <p class="row-text">
          {{ t(`ai.skills.${skill.key}`) }}
        </p>
        <ul class="tags">
          <li class="tag">
            {{ skill.command }}
          </li>
          <li
            class="tag"
            :class="{ 'tag-auto': skill.auto }"
          >
            {{ t(skill.auto ? 'ai.skill_mode.auto' : 'ai.skill_mode.by_name') }}
          </li>
          <li>
            <a
              :href="`https://${skill.repo}`"
              target="_blank"
              rel="noopener noreferrer"
              class="tag tag-link"
            >
              <v-icon
                icon="mdi-github"
                size="16"
                aria-hidden="true"
              />
              {{ skill.repo.replace('github.com/', '') }}
            </a>
          </li>
        </ul>
      </InfoRow>
    </ul>
  </section>
</template>

<style scoped>
/* «спрацьовує сам» — у единственного такого skill (unslop) метка полным цветом */
.tag-auto {
  color: rgb(var(--v-theme-on-surface));
}

/* пример: подписи слева, текст справа */
.example {
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 4px 12px;
  max-width: 640px;
  margin: 2px 0 0;
  font-size: 15px;
  line-height: 24px;
}

.example dt {
  font-size: 12px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.example dd {
  margin: 0;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

/* решение — главное в примере */
.example .example-agreed {
  color: rgb(var(--v-theme-on-surface));
}

/* на телефоне: подписи примеров над текстом */
@media (max-width: 600px) {
  .example {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .example dd + dt {
    margin-top: 6px;
  }
}
</style>
