export const linkedinUrl = 'https://linkedin.com/in/dosapati-manish-a03376159'

export const site = {
  name: 'Manish Dosapati',
  email: 'dosapatim0@gmail.com',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
  /** First day of professional work; drives the years-of-experience figure. */
  careerStart: '2022-07-01',
  city: 'Hyderabad',
  /** Drop the PDF at public/resume/ with this name. */
  resume: { href: '/resume/Manish-Dosapati-Resume.pdf', file: 'Manish-Dosapati-Resume.pdf' },
  socials: [
    { label: 'LinkedIn', href: linkedinUrl },
    { label: 'Email', href: 'mailto:dosapatim0@gmail.com' },
  ],
} as const

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Awards', href: '#awards' },
  { label: 'About', href: '#about' },
] as const

export const hero = {
  topLeft: 'Java full stack developer',
} as const

export const timeline = [
  { year: 'Jul 2025 — Now', role: 'Software Engineer / Cognida.ai', place: 'Procurement & sales platforms' },
  { year: 'Jul 2022 — Jul 2025', role: 'Associate Consultant / Consultant — Intellect Design Arena', place: 'Core banking payments' },
  { year: '2022', role: 'B.Tech, Computer Science & Engineering', place: 'CMR College of Engineering & Technology, Hyderabad' },
] as const

export const capabilities = [
  'Spring Boot',
  'Apache Kafka',
  'Microservices',
  'Oracle & PostgreSQL',
  'React',
  'Okta SSO',
] as const

export const skills = [
  { title: 'Languages', items: ['Java', 'TypeScript', 'SQL', 'PL/SQL'] },
  {
    title: 'Backend',
    items: [
      'Spring Boot',
      'Spring Security',
      'Hibernate / JPA',
      'REST APIs',
      'Microservices',
      'Event-driven architecture',
      'System design',
    ],
  },
  { title: 'Frontend', items: ['React.js', 'Tailwind CSS', 'HTML', 'CSS'] },
  {
    title: 'Security & integration',
    items: ['Okta SSO', 'OAuth 2.0 / OIDC', 'Keycloak', 'JWT', 'REST API integration'],
  },
  {
    title: 'Data & messaging',
    items: ['PostgreSQL', 'Oracle DB', 'Apache Kafka', 'Redis'],
  },
  { title: 'Cloud & DevOps', items: ['AWS (EC2, RDS)', 'Azure DevOps', 'Docker'] },
] as const
