import { siDatabricks, type SimpleIcon } from 'simple-icons'

export interface Award {
  title: string
  issuer: string
  date: string
  detail: string
  /** Brand glyph from Simple Icons. */
  icon?: SimpleIcon
  /** Text mark for brands not in the icon set. */
  glyph?: string
  color: string
  /** Built-in drawing, for awards with no brand. */
  trophy?: boolean
}

export const awards: Award[] = [
  {
    title: 'Team Leader, Build-AI 2024 Hackathon',
    issuer: '2nd place',
    date: 'Dec 2024',
    detail: 'Led a 5-member team building an AI-driven web app integrated with proprietary company software.',
    trophy: true,
    color: '#ffc857',
  },
  {
    title: 'AWS Cloud Essentials',
    issuer: 'AWS Training and Certification',
    date: 'Oct 2026',
    detail: 'Training badge covering core AWS cloud concepts.',
    glyph: 'AWS',
    color: '#ff9900',
  },
  {
    title: 'Databricks Fundamentals',
    issuer: 'Databricks Academy',
    date: 'Nov 2026',
    detail: 'Accreditation in the Databricks lakehouse platform fundamentals.',
    icon: siDatabricks,
    color: '#ff5f46',
  },
]
