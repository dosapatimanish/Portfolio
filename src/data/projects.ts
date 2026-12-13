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
    title: 'Haven: Secure Patient Health Portal',
    summary: 'A healthcare portal with SSO and encrypted storage.',
    bullets: [
      'Built a React and Spring Boot healthcare portal with Keycloak OIDC login (PKCE) and role-based access for patients, doctors and admins, with audit logging.',
      'Protected names, contact details and medical text with AES-GCM encryption in PostgreSQL, API payloads and the IndexedDB cache, with a service worker and code splitting for fast loads.',
    ],
    tags: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Keycloak', 'Docker', 'Playwright'],
    github: 'https://github.com/dosapatimanish/Secure-Patient-Health-Portal',
    preview: '/images/previews/patient-portal-preview.png',
  },
]
