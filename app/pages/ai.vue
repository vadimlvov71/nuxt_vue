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

// Все блоки страницы — строки одного вида, как группы на Technologies:
// слева иконка, название и серая подпись, справа текст и метки. Тексты — в ai.json.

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
    <ul class="stack">
      <li class="stack-row">
        <div>
          <h2 class="row-title">
            <v-icon
              icon="mdi-language-markdown-outline"
              size="18"
              class="row-icon"
              aria-hidden="true"
            />
            <span class="row-name mono">{{ FILE_NAME }}</span>
          </h2>
          <p class="row-sub mono">
            README
          </p>
        </div>
        <p class="row-text">
          {{ t('ai.lead') }}
        </p>
      </li>
    </ul>

    <!-- подзаголовки групп — как в Markdown: серый «##» перед текстом -->
    <h2 class="md-h">
      <span
        class="md-mark mono"
        aria-hidden="true"
      >##</span>
      {{ t('ai.sections.workflow') }}
    </h2>
    <ol class="stack">
      <li
        v-for="(step, i) in steps"
        :key="step.key"
        class="stack-row"
      >
        <div>
          <h3 class="row-title">
            <v-icon
              :icon="step.icon"
              size="18"
              class="row-icon"
              aria-hidden="true"
            />
            <span class="row-name">{{ t(`ai.steps.${step.key}.title`) }}</span>
          </h3>
          <p class="row-sub mono">
            {{ String(i + 1).padStart(2, '0') }}
          </p>
        </div>
        <div>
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
        </div>
      </li>
    </ol>

    <h2 class="md-h">
      <span
        class="md-mark mono"
        aria-hidden="true"
      >##</span>
      {{ t('ai.sections.examples') }}
    </h2>
    <ul class="stack">
      <li
        v-for="example in examples"
        :key="example.key"
        class="stack-row"
      >
        <h3 class="row-title">
          <v-icon
            :icon="example.icon"
            size="18"
            class="row-icon"
            aria-hidden="true"
          />
          <span class="row-name">{{ t(`ai.examples.${example.key}.title`) }}</span>
        </h3>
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
      </li>
    </ul>

    <h2 class="md-h">
      <span
        class="md-mark mono"
        aria-hidden="true"
      >##</span>
      {{ t('ai.sections.skills') }}
    </h2>
    <ul class="stack">
      <li
        v-for="skill in skills"
        :key="skill.key"
        class="stack-row"
      >
        <div>
          <h3 class="row-title">
            <v-icon
              :icon="skill.icon"
              size="18"
              class="row-icon"
              aria-hidden="true"
            />
            <span class="row-name">{{ skill.name }}</span>
          </h3>
          <p class="row-sub mono">
            {{ skill.author }}
          </p>
        </div>

        <div>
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
                class="tag repo-link"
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
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* каркас — как на странице Technologies: строки с тонкой линией, слева 240px под название */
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

/* название строки — синим, как группы на Technologies; иконка и подпись — серые */
.row-title {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 28px;
  margin: 0;
  font-size: 15px;
  line-height: 20px;
  font-weight: 500;
}

.row-name {
  color: rgb(var(--v-theme-primary));
  overflow-wrap: anywhere;
}

.row-icon,
.row-sub {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

/* подпись под названием (автор, номер шага) — с отступом под текст, а не под иконку */
.row-sub {
  margin: 4px 0 0 28px;
  font-size: 12px;
}

.row-text {
  max-width: 640px;
  margin: 4px 0 0;
  font-size: 15px;
  line-height: 24px;
}

.row-text--muted {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

/* после текста — метки */
.row-text + .tags,
.row-text + .row-text {
  margin-top: 12px;
}

/* подзаголовок группы строк */
.md-h {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 40px 0 12px;
  font-size: 15px;
  line-height: 24px;
  font-weight: 500;
}

.md-mark {
  font-size: 13px;
  font-weight: 400;
  color: rgba(var(--v-theme-on-surface), 0.4);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* «спрацьовує сам» — у единственного такого skill (unslop) метка полным цветом */
.tag-auto {
  color: rgb(var(--v-theme-on-surface));
}

.repo-link {
  gap: 6px;
  text-decoration: none;
  transition: color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}

.repo-link:hover {
  color: rgb(var(--v-theme-primary));
}

.repo-link:focus-visible {
  outline: 2px solid rgb(var(--v-theme-primary));
  outline-offset: 2px;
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

@media (prefers-reduced-motion: reduce) {
  .repo-link {
    transition: none;
  }
}

/* на телефоне: название над содержимым; подписи примеров над текстом */
@media (max-width: 600px) {
  .stack-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 16px 4px;
  }

  .example {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .example dd + dt {
    margin-top: 6px;
  }
}
</style>
