import { capabilities, skills } from '@/data/site'

export function Skills() {
  // Two copies so the -50% translate loops seamlessly.
  const track = [...capabilities, ...capabilities]

  return (
    <section id="skills" className="skills-section" aria-label="Capabilities">
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {track.map((item, index) => (
            <span key={index} className="marquee-item">
              <span>{item}</span>
              <i>//</i>
            </span>
          ))}
        </div>
      </div>
      <div className="skills-grid frame">
        {skills.map((skill, index) => (
          <div key={skill.title} data-reveal>
            <span>0{index + 1}</span>
            <h3>{skill.title}</h3>
            <p>{skill.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
