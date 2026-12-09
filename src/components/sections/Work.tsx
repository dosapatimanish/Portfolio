import { ArrowUpRight } from '@/components/ui/ArrowUpRight'
import { projects, type Project } from '@/data/projects'

const logLines = [
  ['200', 'POST /v1/payments', '38ms'],
  ['200', 'GET  /v1/ledger/entries', '12ms'],
  ['201', 'POST /v1/transfers', '54ms'],
  ['200', 'GET  /v1/accounts/:id', '9ms'],
  ['202', 'POST /v1/webhooks/retry', '21ms'],
  ['200', 'GET  /healthz', '2ms'],
]

function ProjectArt({ project }: { project: Project }) {
  return (
    <div className={`project-art project-art--${project.art}`} role="img" aria-label={project.alt}>
      {project.art === 'terminal' && (
        <pre className="art-terminal" aria-hidden="true">
          <span className="art-prompt">$ tail -f api.log</span>
          {logLines.map(([code, route, ms]) => (
            <span key={route}>
              <b>{code}</b> {route} <em>{ms}</em>
            </span>
          ))}
        </pre>
      )}
      {project.art === 'grid' && (
        <div className="art-grid" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => (
            <i key={i} className={i % 5 === 0 || i % 7 === 3 ? 'on' : undefined} />
          ))}
        </div>
      )}
      {project.art === 'bars' && (
        <div className="art-bars" aria-hidden="true">
          {[38, 62, 48, 80, 56, 92, 70, 100].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      )}
      {project.art === 'blocks' && (
        <div className="art-blocks" aria-hidden="true">
          {Array.from({ length: 40 }, (_, i) => (
            <i key={i} className={i === 13 ? 'warn' : undefined} />
          ))}
        </div>
      )}
      <span className="view-project">
        View case study <ArrowUpRight />
      </span>
    </div>
  )
}

export function Work() {
  return (
    <section id="work" className="work-section frame">
      <div className="section-heading" data-reveal>
        <div>
          <span className="section-index">01 / Selected systems</span>
          <h2>Systems in production.</h2>
        </div>
        <p>
          Backend platforms, APIs and data pipelines built for reliability, throughput and clear operational ownership.
        </p>
      </div>

      <div className="projects">
        {projects.map((project, index) => (
          <article
            className={`project-card ${index === 0 ? 'featured-wrap' : ''}`}
            key={project.title}
            data-reveal
          >
            <a
              className={index === 0 ? 'featured-card' : ''}
              href="#contact"
              aria-label={`View ${project.title} case study`}
            >
              <ProjectArt project={project} />
              <div className="project-info">
                <div>
                  <span>{project.index}</span>
                  <h3>{project.title}</h3>
                </div>
                <div className="project-meta">
                  <span>{project.type}</span>
                  <span>{project.year}</span>
                </div>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
