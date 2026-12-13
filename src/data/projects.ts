export interface Project {
  title: string
  summary: string
  bullets: string[]
  tags: string[]
  /** Repository URL. Leave empty until the repo is public: the button renders disabled. */
  github: string
  /** Optional screenshot in /public/images/previews. */
  preview?: string
}

export const projects: Project[] = [
  {
    title: 'Payment Processing Engine',
    summary: 'Event-driven payments built for reliability.',
    bullets: [
      'Built an event-driven payment engine with Spring Boot, Kafka and PostgreSQL, using the Outbox and Saga patterns for reliable, fault-tolerant transaction processing.',
      'Built bulk file processing for uploads of 50,000 transactions per file using partitioned Kafka consumers and batch processing.',
    ],
    tags: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Resilience4j', 'Docker', 'AWS'],
    github: 'https://github.com/dosapatimanish/Payment-Processing-Engine',
    preview: '/images/previews/payment-engine-preview.png',
  },
  {
    title: 'Secure Patient Health Portal',
    summary: 'A healthcare portal with SSO and encrypted storage.',
    bullets: [
      'Built a React healthcare portal with OIDC SSO login (PKCE) and role-based access control.',
      'Enabled fast screen loads with IndexedDB caching, a service worker and code splitting, and protected data with AES-GCM encryption in transit and in browser storage.',
    ],
    tags: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Keycloak', 'Docker'],
    github: '',
  },
]
