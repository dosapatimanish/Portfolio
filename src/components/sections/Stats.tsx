import { stats } from '@/data/site'

export function Stats() {
  return (
    <section className="stats-section frame" aria-label="Career highlights">
      <div className="section-rule" />
      <div className="stats-grid">
        {stats.map((stat) => (
          <div className="stat" key={stat.label} data-reveal>
            <strong data-count={stat.value} data-suffix={stat.suffix || undefined}>
              0{stat.suffix}
            </strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
