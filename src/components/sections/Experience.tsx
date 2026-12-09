import { experience } from '@/data/experience'
import { yearsOfExperience } from '@/lib/yearsOfExperience'

export function Experience() {
  return (
    <section id="experience" className="experience-section frame">
      <div className="section-heading" data-reveal>
        <div>
          <span className="section-index">02 / Experience</span>
          <h2>Built in production.</h2>
        </div>
        <p>
          {yearsOfExperience()} years across core banking payments and enterprise platforms, from Kafka-backed
          transaction engines to React and Okta-secured portals.
        </p>
      </div>

      <div className="experience-list">
        {experience.map((job) => (
          <article className="exp-card" key={job.company} data-reveal>
            <header className="exp-meta">
              <span className="exp-period">{job.period}</span>
              <h3>
                <a className="exp-company" href={job.url} target="_blank" rel="noopener noreferrer">
                  {job.company}
                  <span className="site-preview" aria-hidden="true">
                    <span className="site-preview-bar">
                      <i />
                      <i />
                      <i />
                      <em>{new URL(job.url).hostname}</em>
                    </span>
                    {job.preview ? (
                      <img src={job.preview} alt={`Preview of the ${job.company} website`} width={480} height={188} loading="lazy" decoding="async" />
                    ) : (
                      <span className="site-preview-fallback">
                        <strong>{job.company}</strong>
                        <small>{new URL(job.url).hostname}</small>
                      </span>
                    )}
                  </span>
                </a>
              </h3>
              <p>{job.role}</p>
            </header>
            <div className="exp-body">
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <ul className="exp-tags" aria-label="Technologies">
                {job.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
