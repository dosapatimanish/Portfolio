/** Frosted-glass UI cards floating over the event bus: the frontend half of the stack. */
export function GlassCards() {
  return (
    <div className="glass-layer" aria-hidden="true">
      <div className="glass-card glass-card--react">
        <div className="glass-inner">
          <header>
            <i /> <i /> <i />
            <span>PaymentStatus.tsx</span>
          </header>
          <pre>
            <span className="k">const</span> {'{ data }'} = <span className="f">useQuery</span>(
            {'\n  '}[<span className="s">'payment'</span>, id], fetchStatus)
            {'\n\n'}
            <span className="k">return</span> {'<'}
            <span className="t">Badge</span> tone={'{data.state}'} {'/>'}
          </pre>
        </div>
      </div>

      <div className="glass-card glass-card--api">
        <div className="glass-inner">
          <header>
            <i /> <i /> <i />
            <span>GET /payments/status</span>
            <b>200</b>
          </header>
          <pre>
            {'{\n  '}
            <span className="s">"id"</span>: <span className="v">"txn_8f21"</span>,{'\n  '}
            <span className="s">"state"</span>: <span className="v">"SETTLED"</span>,{'\n  '}
            <span className="s">"latency"</span>: <span className="v">"41ms"</span>
            {'\n}'}
          </pre>
        </div>
      </div>

      <div className="glass-card glass-card--metric">
        <div className="glass-inner">
          <header>
            <span>Throughput</span>
          </header>
          <strong>
            100K<em>+/day</em>
          </strong>
          <div className="glass-bars">
            {[40, 62, 48, 80, 66, 92].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
