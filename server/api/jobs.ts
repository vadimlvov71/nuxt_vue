// Места работы, от последнего к первому.
// Даты — 'YYYY-MM' (to: null — работаю сейчас): месяц пишет страница на языке посетителя.
// name и description — на английском; перевод для других языков, если нужен,
// лежит в i18n/locales/<код>/job_experience.json под ключом jobs.items.<id>.
const jobs: Job[] = [
  { id: 1, name: 'Pet Project', description: 'Laravel 12, Vue 2 / Vue 3, Nuxt 4', from: '2026-05', to: null },
  { id: 2, name: 'Armed Forces of Ukraine', description: 'I was declared unfit for service and dismissed from the army', from: '2025-12', to: '2026-03' },
  { id: 3, name: 'Nicely Group', description: 'Laravel 12, queues, RabbitMQ, S3, Docker, microservices', from: '2025-04', to: '2025-11' },
  { id: 4, name: 'BlueBox Worldwide', description: 'Legacy PHP, Google Charts, Mapbox', from: '2024-06', to: '2025-04' },
  { id: 5, name: 'OSF Digital', description: 'Slim Framework, AWS, Okta', from: '2023-03', to: '2023-09' },
  { id: 6, name: 'VEO', description: 'Symfony', from: '2021-12', to: '2022-10' },
  { id: 7, name: 'AIT', description: 'Yii2, Symfony, React, Laravel', from: '2019-01', to: '2021-12' },
  { id: 8, name: 'MyMagicBrides', description: 'PHP 7, Yii2, JavaScript, MySQL', from: '2016-03', to: '2019-12' },
]

export default defineEventHandler((): Job[] => jobs)
