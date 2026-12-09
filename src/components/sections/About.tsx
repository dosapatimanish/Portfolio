import { timeline } from '@/data/site'

export function About() {
  return (
    <section id="about" className="about-section">
      <div className="frame">
        <div className="section-heading section-heading--about" data-reveal>
          <div>
            <span className="section-index">02 / About</span>
            <h2>Reliable by design.</h2>
          </div>
          <p>
            I’m Your Name — a backend engineer focused on distributed systems, API design and developer-friendly infrastructure.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-statement" data-reveal>
            <p>
              I help product teams ship backend systems that stay fast, observable and easy to change as traffic and requirements grow.
            </p>
            <p>
              From schema design and service boundaries to CI/CD, on-call runbooks and incident reviews, I own the path from first commit to production.
            </p>
          </div>

          <div className="timeline">
            <div className="timeline-track" aria-hidden="true">
              <span className="timeline-progress" />
            </div>
            {timeline.map((item) => (
              <div className="timeline-item" key={item.year} data-reveal>
                <span>{item.year}</span>
                <div>
                  <h3>{item.role}</h3>
                  <p>{item.place}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
