import {
  siApachekafka,
  siCss,
  siDocker,
  siHibernate,
  siHtml5,
  siJsonwebtokens,
  siKeycloak,
  siOkta,
  siOpenid,
  siOpenjdk,
  siPostgresql,
  siReact,
  siRedis,
  siSpringboot,
  siSpringsecurity,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons'

export interface SkillIcon {
  /** Brand glyph from Simple Icons. */
  icon?: SimpleIcon
  /** Fallback text mark for skills with no brand icon (patterns, or brands not in the set). */
  glyph?: string
  /** Fallback accent color. */
  color?: string
}

/** Keyed by the exact label used in `skills` (src/data/site.ts). */
export const skillIcons: Record<string, SkillIcon> = {
  Java: { icon: siOpenjdk },
  TypeScript: { icon: siTypescript },
  SQL: { glyph: 'SQL', color: '#5fa8ff' },
  'PL/SQL': { glyph: 'PL', color: '#ff6b57' },
  'Spring Boot': { icon: siSpringboot },
  'Spring Security': { icon: siSpringsecurity },
  'Hibernate / JPA': { icon: siHibernate },
  'REST APIs': { glyph: '{ }', color: '#4f8cff' },
  Microservices: { glyph: 'µS', color: '#7fd1ff' },
  'Event-driven architecture': { icon: siApachekafka },
  'System design': { glyph: 'SD', color: '#9cc0ff' },
  'React.js': { icon: siReact },
  'Tailwind CSS': { icon: siTailwindcss },
  HTML: { icon: siHtml5 },
  CSS: { icon: siCss },
  'Okta SSO': { icon: siOkta },
  'OAuth 2.0 / OIDC': { icon: siOpenid },
  Keycloak: { icon: siKeycloak },
  JWT: { icon: siJsonwebtokens },
  'REST API integration': { glyph: '⇄', color: '#4f8cff' },
  PostgreSQL: { icon: siPostgresql },
  'Oracle DB': { glyph: 'OR', color: '#f4513f' },
  'Apache Kafka': { icon: siApachekafka },
  Redis: { icon: siRedis },
  'AWS (EC2, RDS)': { glyph: 'AWS', color: '#ff9900' },
  'Azure DevOps': { glyph: 'ADO', color: '#3c9bff' },
  Docker: { icon: siDocker },
}

/** Brand colors that vanish on the navy background fall back to near-white. */
export function readableColor(hex: string): string {
  const value = hex.replace('#', '')
  const r = parseInt(value.slice(0, 2), 16)
  const g = parseInt(value.slice(2, 4), 16)
  const b = parseInt(value.slice(4, 6), 16)
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance < 0.28 ? '#ededed' : `#${value}`
}
