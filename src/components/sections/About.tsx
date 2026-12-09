import { site, timeline } from '@/data/site'
import { ResumeLink } from '@/components/ui/ResumeLink'
import { FlexGrid } from '@/components/canvas/FlexGrid'
import { TimelineString } from '@/components/canvas/TimelineString'
import { yearsOfExperience } from '@/lib/yearsOfExperience'

export function About() {
  return (
    <section id="about" className="about-section">
      <div className="frame">
        <div className="section-heading section-heading--about" data-reveal>
          <div>
            <span className="section-index">05 / About</span>
            <h2>Reliable by design.</h2>
          </div>
          <p>
            I’m Manish Dosapati — a Java full stack developer with {yearsOfExperience()} years of experience (3 in fintech) building secure, high-throughput enterprise applications.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-statement" data-reveal>
            <div className="about-visual">
            <figure className="about-portrait">
              <div className="about-portrait-frame">
                <img
                  src="/images/portrait-manish-dosapati.webp"
                  alt={`Portrait of ${site.name}`}
                  width="720"
                  height="960"
                  loading="lazy"
                  decoding="async"
                />
                <span className="about-portrait-light" aria-hidden="true" />
              </div>
              <figcaption>
                <span>{site.name}</span>
                <span>{site.city}</span>
              </figcaption>
            </figure>
            <FlexGrid />
            </div>
            <p>
              I delivered core banking payment features supporting 100K+ daily transactions, and now build procurement and sales platforms with React, Spring Boot and Okta SSO.
            </p>
            <p>
              I care about REST API design and performance — moving calculations into Oracle PL/SQL cut transaction processing time by 70%, and batching cut third-party API calls by 40%.
            </p>
            <ResumeLink />
          </div>

          <div className="timeline">
            <TimelineString />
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
