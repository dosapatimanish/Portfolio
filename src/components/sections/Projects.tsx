import { ArrowUpRight } from '@/components/ui/ArrowUpRight'
import { projects } from '@/data/projects'

export function Projects() {
  return (
    <section id="projects" className="projects-section frame">
      <div className="section-heading" data-reveal>
        <div>
          <span className="section-index">03 / Projects</span>
          <h2>Built on my own time.</h2>
        </div>
        <p>Personal projects where I test the patterns I use at work: events, sagas, SSO and encryption.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title} data-reveal>
            <header>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
            </header>
            {project.preview && (
              <img className="project-preview" src={project.preview} alt={`Screenshot of ${project.title}`} width={1200} height={547} loading="lazy" decoding="async" />
            )}
            <ul className="project-bullets">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <ul className="exp-tags" aria-label="Technologies">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            {project.github ? (
              <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer">
                View on GitHub <ArrowUpRight />
              </a>
            ) : (
              <span className="project-link is-disabled" aria-disabled="true">
                GitHub · link coming soon
              </span>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
