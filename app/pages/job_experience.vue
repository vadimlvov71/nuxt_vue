<script setup lang="ts">
const { t, te } = useI18n()
const { data: jobs, status, error, refresh } = await useFetch<Job[]>('/api/jobs')

// функции, а не строки: иначе после переключения языка заголовок остался бы прежним
useSeoMeta({
  title: () => t('jobs.title'),
  description: () => t('jobs.description'),
  ogTitle: () => t('jobs.title'),
  ogDescription: () => t('jobs.description'),
})

// текущее место работы — единственное, отмеченное акцентным цветом
const isCurrent = (job: Job) => job.to === null

// '2025-04' → «April 2025» / «Квітень 2025»
const formatMonth = (value: string) => {
  const [year, month] = value.split('-')
  return `${t(`jobs.months.${Number(month)}`)} ${year}`
}

// перевод названия и описания, если он есть для текущего языка, иначе — текст из API
const jobText = (job: Job, field: 'name' | 'description') => {
  const key = `jobs.items.${job.id}.${field}`
  return te(key) ? t(key) : job[field]
}
</script>

<!-- один корневой элемент: Nuxt требует его у страниц для переходов -->
<template>
  <div>
    <div class="page-head">
      <h1 class="text-h4 font-weight-medium">
        {{ t('jobs.title') }}
      </h1>
      <!-- перезапрос /api/jobs: тихая кнопка, чтобы не спорить с содержимым -->
      <v-btn
        prepend-icon="mdi-refresh"
        variant="text"
        size="small"
        class="refresh text-none"
        :loading="status === 'pending'"
        @click="refresh()"
      >
        {{ t('button.refresh') }}
      </v-btn>
    </div>

    <v-progress-linear
      v-if="status === 'pending' && !jobs"
      indeterminate
      color="primary"
      :aria-label="t('status.loading')"
    />

    <v-alert
      v-else-if="error"
      type="error"
      variant="tonal"
    >
      {{ t('status.error') }}: {{ error.message }}
    </v-alert>

    <!-- лента как git log: слева даты одной колонкой, по центру линия с точками, справа место -->
    <ol
      v-else
      class="timeline"
    >
      <li
        v-for="job in jobs"
        :key="job.id"
        class="job"
        :class="{ 'job--current': isCurrent(job) }"
      >
        <p class="job-dates mono">
          <time :datetime="job.from">{{ formatMonth(job.from) }}</time>
          <span class="job-dates-sep">—</span>
          <time
            v-if="job.to"
            :datetime="job.to"
          >{{ formatMonth(job.to) }}</time>
          <span v-else>{{ t('jobs.present') }}</span>
        </p>

        <span
          class="job-dot"
          aria-hidden="true"
        />

        <div class="job-body">
          <h2 class="job-name">
            {{ jobText(job, 'name') }}
          </h2>
          <p class="job-desc">
            {{ jobText(job, 'description') }}
          </p>
        </div>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 32px;
}

.refresh {
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.timeline {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* колонки: даты | точка на линии | содержимое */
.job {
  position: relative;
  display: grid;
  grid-template-columns: 240px 24px 1fr;
  column-gap: 16px;
  padding-bottom: 28px;
}

/* вертикальная линия через центр колонки с точками; у последнего места она обрывается на точке */
.job::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(240px + 16px + 12px - 0.5px);
  width: 1px;
  background: rgba(var(--v-border-color), 0.16);
}

.job:first-child::before {
  top: 10px;
}

.job:last-child::before {
  bottom: auto;
  height: 10px;
}

.job-dates {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0 6px;
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  text-align: right;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

.job-dates-sep {
  opacity: 0.6;
}

/* точка: серое кольцо; у текущего места — залитая акцентным цветом */
.job-dot {
  position: relative;
  justify-self: center;
  width: 9px;
  height: 9px;
  margin-top: 6px;
  border: 1.5px solid rgba(var(--v-theme-on-surface), 0.35);
  border-radius: 50%;
  background: rgb(var(--v-theme-background));
}

.job--current .job-dot {
  border-color: rgb(var(--v-theme-primary));
  background: rgb(var(--v-theme-primary));
  box-shadow: 0 0 0 4px rgba(var(--v-theme-primary), 0.15);
}

.job--current .job-dates {
  color: rgb(var(--v-theme-on-surface));
}

.job-name {
  margin: 0 0 4px;
  font-size: 17px;
  line-height: 20px;
  font-weight: 500;
}

.job-desc {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  color: rgba(var(--v-theme-on-surface), var(--v-medium-emphasis-opacity));
}

/* на телефоне: линия слева, даты над названием */
@media (max-width: 600px) {
  .job {
    grid-template-columns: 24px 1fr;
    column-gap: 12px;
    padding-bottom: 24px;
  }

  .job::before {
    left: calc(12px - 0.5px);
  }

  .job-dot {
    grid-column: 1;
    grid-row: 1;
  }

  .job-dates {
    grid-column: 2;
    grid-row: 1;
    justify-content: flex-start;
    text-align: left;
  }

  .job-body {
    grid-column: 2;
    grid-row: 2;
    margin-top: 4px;
  }
}
</style>
