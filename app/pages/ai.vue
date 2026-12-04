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

// Порядок шагов и примеров; тексты — в i18n/locales/<код>/ai.json
const steps = ['propose', 'critique', 'record'] as const
const examples = ['theme', 'name', 'skills', 'memory'] as const

// Где записаны договорённости: пути не переводятся
const ruleFiles = ['.claude/skills/git-conventions', '.claude/skills/docs-conventions', '~/.claude/CLAUDE.md']

// Дизайн-skills — каждый отдельной строкой, как группы на Technologies.
// unslop — основа дизайна «Тихий» и срабатывает сам; остальные — только на вызов по имени
// (так решили, чтобы стили не спорили между собой). Описания — в ai.json, ai.skills.<key>.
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

    <!-- одна строка в стиле Technologies: слева рубрика — имя файла, справа его содержимое -->
    <div class="stack">
      <article
        class="stack-row"
        aria-labelledby="readme-name"
      >
        <h2
          id="readme-name"
          class="group-title"
        >
          <v-icon
            icon="mdi-language-markdown-outline"
            size="18"
            class="group-icon"
            aria-hidden="true"
          />
          <span class="group-name mono">{{ FILE_NAME }}</span>
        </h2>

        <div class="readme">
          <p class="lead">
            {{ t('ai.lead') }}
          </p>

          <!-- подзаголовки как в Markdown: серый «##» перед текстом -->
          <h3 class="md-h">
            <span
              class="md-mark mono"
              aria-hidden="true"
            >##</span>
            {{ t('ai.sections.workflow') }}
          </h3>
          <ol class="steps">
            <li
              v-for="(step, i) in steps"
              :key="step"
              class="step"
            >
              <span
                class="step-num mono"
                aria-hidden="true"
              >{{ String(i + 1).padStart(2, '0') }}</span>
              <span>
                <span class="step-title">{{ t(`ai.steps.${step}.title`) }}</span>
                <span class="step-text">{{ t(`ai.steps.${step}.text`) }}</span>
              </span>
            </li>
          </ol>

          <h3 class="md-h">
            <span
              class="md-mark mono"
              aria-hidden="true"
            >##</span>
            {{ t('ai.sections.rules') }}
          </h3>
          <p class="text">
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

          <h3 class="md-h">
            <span
              class="md-mark mono"
              aria-hidden="true"
            >##</span>
            {{ t('ai.sections.examples') }}
          </h3>
          <ul class="examples">
            <li
              v-for="example in examples"
              :key="example"
              class="example"
            >
              <p class="example-title">
                {{ t(`ai.examples.${example}.title`) }}
              </p>
              <dl class="example-body">
                <dt class="mono">
                  {{ t('ai.labels.proposed') }}
                </dt>
                <dd>{{ t(`ai.examples.${example}.proposed`) }}</dd>
                <dt class="mono">
                  {{ t('ai.labels.agreed') }}
                </dt>
                <dd>{{ t(`ai.examples.${example}.agreed`) }}</dd>
              </dl>
            </li>
          </ul>
        </div>
      </article>

      <!-- дизайн-skills: слева название и автор, справа — что делает, как вызвать, где взять -->
      <article
        v-for="skill in skills"
        :key="skill.key"
        class="stack-row"
        :aria-labelledby="`skill-${skill.key}`"
      >
        <div>
          <h2
            :id="`skill-${skill.key}`"
            class="group-title group-title--static"
          >
            <v-icon
              :icon="skill.icon"
              size="18"
              class="group-icon"
              aria-hidden="true"
            />
            <span class="group-name">{{ skill.name }}</span>
          </h2>
          <p class="author mono">
            {{ skill.author }}
          </p>
        </div>

        <div class="readme">
          <p class="skill-text">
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
      </article>
    </div>
  </section>
</template>

<style scoped>
/* каркас — как на странице Technologies */
.stack {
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

/* рубрика-файл: прилипает при прокрутке, чтобы было видно, чьё это содержимое */
.group-title {
  position: sticky;
  top: 24px;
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
  overflow-wrap: anywhere;
}

.group-icon {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

/* содержимое файла: строки не шире ~70 знаков, чтобы читалось как текст, а не как таблица */
.readme {
  max-width: 640px;
  font-size: 15px;
  line-height: 24px;
}

.lead {
  margin: 4px 0 0;
}

.text {
  margin: 0 0 12px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.md-h {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 32px 0 12px;
  font-size: 15px;
  line-height: 24px;
  font-weight: 500;
}

.md-mark {
  font-size: 13px;
  font-weight: 400;
  color: rgba(var(--v-theme-on-surface), 0.4);
}

.steps,
.tags,
.examples {
  margin: 0;
  padding: 0;
  list-style: none;
}

.step {
  display: grid;
  grid-template-columns: 32px 1fr;
  gap: 8px;
  padding: 8px 0;
}

.step + .step {
  border-top: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.step-num {
  font-size: 13px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.step-title {
  font-weight: 500;
}

.step-text {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.step-title::after {
  content: ' — ';
  font-weight: 400;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.example + .example {
  margin-top: 20px;
}

.example-title {
  margin: 0 0 6px;
  font-weight: 500;
}

/* «Пропонував / Домовилися» — подписи слева, текст справа */
.example-body {
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 4px 12px;
  margin: 0;
}

.example-body dt {
  font-size: 12px;
  line-height: 24px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.example-body dd {
  margin: 0;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

/* решение — главное в примере: полным цветом */
.example-body dd:last-child {
  color: rgb(var(--v-theme-on-surface));
}

/* строки skills короткие — заголовок не прилипает */
.group-title--static {
  position: static;
}

.author {
  margin: 4px 0 0 28px;
  font-size: 12px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.skill-text {
  margin: 4px 0 12px;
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

@media (prefers-reduced-motion: reduce) {
  .repo-link {
    transition: none;
  }
}

/* на телефоне: рубрика над содержимым, без прилипания; подписи примеров над текстом */
@media (max-width: 600px) {
  .stack-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 16px 4px;
  }

  .group-title {
    position: static;
  }

  .example-body {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .example-body dd + dt {
    margin-top: 6px;
  }
}
</style>
