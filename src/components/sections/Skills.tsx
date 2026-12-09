import { capabilities, skills } from '@/data/site'
import { readableColor, skillIcons, type SkillIcon } from '@/data/skillIcons'

function glyphColor(entry: SkillIcon) {
  return entry.icon ? readableColor(entry.icon.hex) : (entry.color ?? '#4f8cff')
}

function Glyph({ entry, size }: { entry: SkillIcon; size: number }) {
  return entry.icon ? (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d={entry.icon.path} />
    </svg>
  ) : (
    <b>{entry.glyph}</b>
  )
}

export function Skills() {
  // Four copies (two identical halves) keep the -50% translate seamless on wide screens.
  const track = Array.from({ length: 4 }, () => capabilities).flat()

  return (
    <section id="skills" className="skills-section" aria-label="Capabilities">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {track.map((item, index) => (
            <span key={index} className="marquee-item">
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="frame">
        <div className="section-heading" data-reveal>
          <div>
            <span className="section-index">01 / Skills</span>
            <h2>Tools of the trade.</h2>
          </div>
          <p>The languages, frameworks and platforms I use to build and run production systems.</p>
        </div>

        <div className="skills-grid">
          {skills.map((group, index) => (
            <article className="skill-card" key={group.title} data-reveal>
              <header>
                <span>0{index + 1}</span>
                <h3>{group.title}</h3>
              </header>
              <div className="skill-tray" aria-hidden="true">
                {group.items.map((item, i) => {
                  const entry = skillIcons[item]
                  return entry ? (
                    <span className="skill-tray-tile" key={item} style={{ color: glyphColor(entry), '--i': i } as React.CSSProperties}>
                      <Glyph entry={entry} size={18} />
                    </span>
                  ) : null
                })}
              </div>
              <ul>
                {group.items.map((item) => {
                  const entry = skillIcons[item]
                  const color = entry ? glyphColor(entry) : '#4f8cff'
                  return (
                    <li key={item} tabIndex={0}>
                      {item}
                      {entry && (
                        <span className="skill-preview" aria-hidden="true" style={{ color }}>
                          <Glyph entry={entry} size={30} />
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
