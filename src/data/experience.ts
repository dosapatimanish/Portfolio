export interface Experience {
  company: string
  /** Company site, opened from the name and shown in a hover preview. */
  url: string
  /** Optional screenshot in /public/previews; falls back to a branded card. */
  preview?: string
  role: string
  period: string
  bullets: string[]
  tags: string[]
}

export const experience: Experience[] = [
  {
    company: 'Cognida.ai',
    url: 'https://cognida.ai',
    preview: '/images/previews/cognida-website-preview.webp',
    role: 'Software Engineer',
    period: 'Jul 2025 — Present',
    bullets: [
      'Built 15+ REST APIs and 4 React screens for a US MNC’s Procurement Hub serving 500+ users, secured access with Okta SSO, and integrated with Dell Boomi through REST APIs for enterprise data exchange, cutting processing time by 30%.',
      'Automated an Azure APIM gateway with Bicep IaC and Azure DevOps GitFlow pipelines, migrating 30+ legacy .NET APIs to a centralized, versioned, policy-secured platform with zero-downtime, revision-based releases.',
      'Developed a React/Tailwind frontend and REST APIs for an enterprise Sales Knowledge Hub, giving 30+ sales users fast search across 5+ knowledge sources.',
    ],
    tags: ['Java', 'Spring Boot', 'React', 'Okta SSO', 'Azure APIM', 'Bicep', 'Azure DevOps'],
  },
  {
    company: 'Intellect Design Arena',
    url: 'https://intellectdesign.com',
    role: 'Associate Consultant / Consultant',
    period: 'Jul 2022 — Jul 2025',
    bullets: [
      'Delivered core banking payment platforms across 2 major corporate banking implementations, supporting 100K+ daily transactions with critical production support.',
      'Built core payment features (transaction/tax calculation, bulk/salary uploads, onboarding, standing instructions, liquidity sweeps/pooling) with Java, Spring Boot, Kafka and Oracle DB.',
      'Improved transaction processing performance by 70% by moving calculations and aggregations from Java to Oracle PL/SQL, reducing DB round trips.',
      'Resolved critical post-deployment defects onsite in Kenya during the 2023 launch, keeping client operations uninterrupted.',
      'Engineered a currency conversion system handling 1K+ daily uploads and 100K+ transactions across 50+ currencies, cutting conversion time by 30%.',
      'Cut third-party API calls by 40% through batched processing (100 transactions/request) and thread-pool concurrency.',
    ],
    tags: ['Java', 'Spring Boot', 'Apache Kafka', 'Oracle DB', 'PL/SQL', 'Microservices'],
  },
]
