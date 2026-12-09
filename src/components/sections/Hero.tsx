import { ArrowDown } from '@/components/ui/ArrowDown'
import { ArrowUpRight } from '@/components/ui/ArrowUpRight'
import { SignalText } from '@/components/ui/SignalText'
import { hero, site } from '@/data/site'

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-columns" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-frame">
        <div className="hero-top hero-meta">
          <span className="hero-tag">
            <i aria-hidden="true" />
            {hero.topLeft}
          </span>
          <span className="hero-tag hero-tag--right">{hero.topRight}</span>
        </div>

        <aside className="hero-rail hero-meta" aria-hidden="true">
          <span className="hero-rail-index">01 / Presence</span>
          <span className="hero-rail-plus">+</span>
          <ul>
            {hero.rail.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>

        <div className="hero-content">
          <span className="hero-kicker hero-meta">
            <SignalText text={hero.kicker.toUpperCase()} autoPlay delay={0.9} />
          </span>
          <h1 className="sr-only">{site.name}</h1>
          <div className="hero-description">
            <p className="hero-meta">
              {hero.description[0]}
              <br className="desktop-break" /> {hero.description[1]}
            </p>
            <div className="hero-actions hero-meta">
              <a className="pill-link" href="#work">
                <SignalText text="Explore my work" /> <ArrowDown />
              </a>
              <a className="text-link" href="#contact">
                <SignalText text="Start a conversation" /> <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>

        <figure className="hero-portrait hero-meta">
          <div className="hero-portrait-frame">
            <img
              src="/portrait.webp"
              alt={`Portrait of ${site.name}`}
              width="720"
              height="960"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <figcaption>
            <span>{site.name}</span>
            <span>{site.city}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
