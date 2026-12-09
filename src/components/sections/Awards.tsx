import { awards } from '@/data/awards'

export function Awards() {
  return (
    <section id="awards" className="awards-section frame">
      <div className="section-heading" data-reveal>
        <div>
          <span className="section-index">04 / Awards</span>
          <h2>Recognised and certified.</h2>
        </div>
        <p>A hackathon podium and recent cloud and data credentials.</p>
      </div>

      <div className="awards-grid">
        {awards.map((award) => (
          <article className="award-card" key={award.title} data-reveal>
            <span className="award-logo" style={{ color: award.color }} aria-hidden="true">
              {award.icon ? (
                <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                  <path d={award.icon.path} />
                </svg>
              ) : award.trophy ? (
                <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 4h12v5a6 6 0 0 1-12 0V4Z" />
                  <path d="M6 6H3v1a4 4 0 0 0 3.5 4M18 6h3v1a4 4 0 0 1-3.5 4" />
                  <path d="M12 15v4M8 21h8M9 19h6" />
                </svg>
              ) : (
                <b>{award.glyph}</b>
              )}
            </span>
            <div className="award-body">
              <span className="award-date">{award.date}</span>
              <h3>{award.title}</h3>
              <p className="award-issuer">{award.issuer}</p>
              <p>{award.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
