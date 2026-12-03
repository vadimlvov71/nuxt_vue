// Общие типы сервера (server/api) и страниц: в Nuxt 4 папка shared/ видна обоим,
// типы отсюда импортируются автоматически.

export interface Job {
  id: number
  name: string
  description: string
  /** Начало и конец в формате 'YYYY-MM'; to = null для текущего места.
   *  Названия месяцев выводит страница на языке посетителя. */
  from: string
  to: string | null
}

export interface Project {
  name: string
  description: string
  git: string
}

/** Проекты, сгруппированные по разделам (php, symfony, laravel...). */
export type ProjectSections = Record<string, Project[]>
