import { ArrowDown } from '@/components/ui/ArrowDown'
import { ArrowUpRight } from '@/components/ui/ArrowUpRight'
import { RollText } from '@/components/ui/RollText'
import { EventFlow } from '@/components/canvas/EventFlow'
import { GlassCards } from '@/components/canvas/GlassCards'
import { hero, site } from '@/data/site'

export function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-columns" aria-hidden="true" />
      <EventFlow />
      <GlassCards />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-frame">
        <div className="hero-top hero-meta">
          <span className="hero-tag">
            <i aria-hidden="true" />
            {hero.topLeft}
          </span>
        </div>

        <h1 className="sr-only">{site.name}</h1>

        <div className="hero-content">
          <div className="hero-actions hero-meta">
            <a className="pill-link pill-link--primary" href={site.resume.href} download={site.resume.file}>
              <RollText text="Download resume" /> <ArrowDown />
            </a>
            <a className="text-link" href="#contact">
              <RollText text="Start a conversation" /> <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
