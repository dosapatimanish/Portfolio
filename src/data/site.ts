export const site = {
  name: 'Your Name',
  email: 'hello@yourname.dev',
  timeZone: 'Europe/London',
  city: 'London',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'Email', href: 'mailto:hello@yourname.dev' },
  ],
} as const

export const navLinks = ['Work', 'About', 'Skills'] as const

export const hero = {
  topLeft: 'Backend engineer',
  topRight: 'Distributed systems · APIs · Infrastructure',
  rail: ['APIs', 'Data', 'Infra'],
  kicker: 'Backend & systems engineering',
  description: [
    'I design and run reliable backend systems —',
    'APIs, data pipelines and infrastructure that scale.',
  ],
} as const

export const stats = [
  { value: 8, suffix: '+', label: 'Years in production' },
  { value: 40, suffix: 'M+', label: 'Requests served daily' },
  { value: 25, suffix: '', label: 'Services shipped' },
  { value: 99, suffix: '.9%', label: 'Uptime across systems' },
] as const

export const timeline = [
  { year: '2025 — Now', role: 'Independent backend consultant', place: 'Remote' },
  { year: '2022 — 2025', role: 'Senior backend engineer / Company A', place: 'London, UK' },
  { year: '2019 — 2022', role: 'Backend engineer / Company B', place: 'Amsterdam, NL' },
  { year: '2017 — 2019', role: 'Software engineer / Company C', place: 'Remote' },
] as const

export const capabilities = [
  'API design',
  'Distributed systems',
  'PostgreSQL',
  'Kubernetes',
  'Observability',
] as const

export const skills = [
  { title: 'Languages', text: 'Go / TypeScript / Python / SQL' },
  { title: 'Infrastructure', text: 'Docker / Kubernetes / AWS / Terraform / CI-CD' },
  { title: 'Data & messaging', text: 'PostgreSQL / Redis / Kafka / gRPC' },
] as const
