export type ProjectArt = 'terminal' | 'grid' | 'bars' | 'blocks'

export interface Project {
  index: string
  title: string
  type: string
  year: string
  art: ProjectArt
  alt: string
}

export const projects: Project[] = [
  {
    index: '01',
    title: 'Ledger API',
    type: 'Payments platform',
    year: '2025',
    art: 'terminal',
    alt: 'Terminal log of successful API requests with latency figures',
  },
  {
    index: '02',
    title: 'Relay',
    type: 'Event streaming pipeline',
    year: '2024',
    art: 'grid',
    alt: 'Grid of square nodes representing a message pipeline',
  },
  {
    index: '03',
    title: 'Atlas',
    type: 'Multi-tenant data service',
    year: '2024',
    art: 'bars',
    alt: 'Bar chart of query throughput',
  },
  {
    index: '04',
    title: 'Sentinel',
    type: 'Observability & alerting',
    year: '2023',
    art: 'blocks',
    alt: 'Stacked status blocks showing service health',
  },
]
