import { useEffect, useRef } from 'react'

type Point = [number, number]

interface ServiceNode {
  label: string
  /** Position in unit space, -1..1 on both axes. */
  at: Point
  /** Which side of the core the line leaves from. */
  side: 'L' | 'R' | 'T' | 'B'
  /** Parallel lane (px) along that side, so lines never share a track. */
  lane: number
  /** Frontend tier nodes are drawn with an accent outline. */
  ui?: boolean
}

/** A polyline with rounded corners, sampled densely so packets travel along arcs. */
interface Route {
  points: Point[]
  /** Cumulative length at each sample. */
  cum: number[]
  total: number
}

interface Packet {
  edge: number
  /** Progress along the route, 0..1. */
  t: number
  /** Seconds to travel the whole route. */
  duration: number
  /** Seconds of anticipation left before the packet launches. */
  delay: number
  inbound: boolean
}

interface Ripple {
  x: number
  y: number
  age: number
}

// Left: the client tier. Right: backend services. Top and bottom: platform and data.
const LANE = 9
const SERVICES: ServiceNode[] = [
  { label: 'REACT', at: [-1, -0.5], side: 'L', lane: -LANE, ui: true },
  { label: 'UI', at: [-0.55, 0], side: 'L', lane: 0, ui: true },
  { label: 'AUTH', at: [-1, 0.5], side: 'L', lane: LANE },
  { label: 'API', at: [-0.5, -0.85], side: 'T', lane: -LANE },
  { label: 'DB', at: [0.5, -0.85], side: 'T', lane: LANE },
  { label: 'CACHE', at: [0.82, -0.5], side: 'R', lane: -LANE },
  { label: 'FX', at: [0.55, 0], side: 'R', lane: 0 },
  { label: 'NOTIFY', at: [1, 0.5], side: 'R', lane: LANE },
  { label: 'LEDGER', at: [-0.5, 0.85], side: 'B', lane: -LANE },
  { label: 'KAFKA', at: [0.5, 0.85], side: 'B', lane: LANE },
]

const CORE = SERVICES.length
const CORNER_RADIUS = 22
const TRAIL = 6
const TRAIL_STEP = 0.014
const RIPPLE_LIFE = 1
const ANTICIPATION = 0.07
const FIRST_LAUNCH = 0.4

/** One scripted run: every service is hit once outbound, then a few replies come back. */
const SCRIPT = [
  ...SERVICES.map((_, edge) => ({ edge, inbound: false, at: FIRST_LAUNCH + edge * 0.06 })),
  ...[1, 0, 4, 6, 9].map((edge, i) => ({ edge, inbound: true, at: FIRST_LAUNCH + 0.95 + i * 0.09 })),
]

// --- Easing --------------------------------------------------------------------------
/** Slow in, fast middle, slow out: the classic Disney "ease". */
const ease = (t: number) => {
  const x = Math.min(Math.max(t, 0), 1)
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}
const easeSlope = (t: number) => (ease(t + 0.01) - ease(t)) / 0.01
const smooth = (x: number) => {
  const c = Math.min(Math.max(x, 0), 1)
  return c * c * (3 - 2 * c)
}

// --- Geometry ------------------------------------------------------------------------
/** Corner points in px: leave the core on a lane, run to the node column or row, then turn in. */
function elbowFor(node: ServiceNode, sx: number, sy: number): Point[] {
  const x = node.at[0] * sx
  const y = node.at[1] * sy
  return node.side === 'L' || node.side === 'R'
    ? [[0, node.lane], [x, node.lane], [x, y]]
    : [[node.lane, 0], [node.lane, y], [x, y]]
}

function roundedRoute(corners: Point[]): Route {
  const pts: Point[] = [corners[0]]
  for (let i = 1; i < corners.length - 1; i += 1) {
    const [px, py] = corners[i - 1]
    const [cx, cy] = corners[i]
    const [nx, ny] = corners[i + 1]
    const inLen = Math.hypot(cx - px, cy - py)
    const outLen = Math.hypot(nx - cx, ny - cy)
    if (inLen < 1e-6 || outLen < 1e-6) continue
    const r = Math.min(CORNER_RADIUS, inLen / 2, outLen / 2)
    const a: Point = [cx - ((cx - px) / inLen) * r, cy - ((cy - py) / inLen) * r]
    const b: Point = [cx + ((nx - cx) / outLen) * r, cy + ((ny - cy) / outLen) * r]
    for (let s = 0; s <= 10; s += 1) {
      const u = s / 10
      const w = 1 - u
      pts.push([w * w * a[0] + 2 * w * u * cx + u * u * b[0], w * w * a[1] + 2 * w * u * cy + u * u * b[1]])
    }
  }
  pts.push(corners[corners.length - 1])

  const cum = [0]
  for (let i = 1; i < pts.length; i += 1) {
    cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
  }
  return { points: pts, cum, total: cum[cum.length - 1] }
}

/** Position and unit tangent at a distance along the route. */
function sample(route: Route, distance: number): [number, number, number, number] {
  const d = Math.min(Math.max(distance, 0), route.total)
  let lo = 1
  let hi = route.cum.length - 1
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (route.cum[mid] < d) lo = mid + 1
    else hi = mid
  }
  const [x0, y0] = route.points[lo - 1]
  const [x1, y1] = route.points[lo]
  const seg = route.cum[lo] - route.cum[lo - 1] || 1
  const u = (d - route.cum[lo - 1]) / seg
  const len = Math.hypot(x1 - x0, y1 - y0) || 1
  return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, (x1 - x0) / len, (y1 - y0) / len]
}

/** Square-node event bus. Motion follows Disney's principles: anticipation, squash & stretch,
 *  slow in / slow out, arcs, follow-through and overlapping action. */
export function EventFlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const accent =
      getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#4f8cff'

    let width = 0
    let height = 0
    let centerY = 0
    let routes: Route[] = []
    let frame = 0
    let last = 0
    let elapsed = 0
    let running = false
    let visible = true
    let queue = SCRIPT.slice()
    const packets: Packet[] = []
    const ripples: Ripple[] = []
    const flash = new Array<number>(SERVICES.length + 1).fill(0)
    // Springy node scale: nodes squash before a launch and overshoot on impact.
    const scale = new Array<number>(SERVICES.length + 1).fill(1)
    const velocity = new Array<number>(SERVICES.length + 1).fill(0)

    const layout = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const sx = Math.min(width * 0.34, 480)
      // On narrow screens keep the diagram between the role tag above and the buttons below.
      const stacked = width < 900
      // Measure the real tag and button positions; node labels need ~24px beyond each node.
      const hero = canvas.closest('.hero')
      // Intro animation offsets .hero-meta with transforms, so use layout sizes, not screen rects.
      const frame = hero?.querySelector<HTMLElement>('.hero-frame')
      const tag = hero?.querySelector<HTMLElement>('.hero-tag')
      const actions = hero?.querySelector<HTMLElement>('.hero-actions')
      const padTop = frame ? parseFloat(getComputedStyle(frame).paddingTop) : 100
      const padBottom = frame ? parseFloat(getComputedStyle(frame).paddingBottom) : 76
      const topReserve = stacked ? padTop + (tag?.offsetHeight ?? 24) + 16 : 0
      const bottomReserve = stacked ? padBottom + (actions?.offsetHeight ?? 100) + 16 : 0
      const band = Math.max(height - topReserve - bottomReserve, 180)
      centerY = stacked ? topReserve + band / 2 : height * 0.5
      const sy = stacked ? Math.max(band / 2 - 26, 60) : Math.min(height * 0.3, 300)
      routes = SERVICES.map((service) => roundedRoute(elbowFor(service, sx, sy)))
    }

    const spawn = (edge: number, inbound: boolean) => {
      const speed = 560 + Math.random() * 220
      packets.push({
        edge,
        t: 0,
        duration: routes[edge].total / speed,
        delay: ANTICIPATION,
        inbound,
      })
      // Anticipation: the sender squashes before it fires.
      velocity[inbound ? edge : CORE] -= 1.4
    }

    // Superellipse (|x|^4 + |y|^4 = 1) gives the continuous-curvature squircle outline.
    const squircle = (x: number, y: number, w: number, h: number) => {
      const steps = 40
      ctx.beginPath()
      for (let i = 0; i <= steps; i += 1) {
        const a = (i / steps) * Math.PI * 2
        const c = Math.cos(a)
        const sn = Math.sin(a)
        const px = x + Math.sign(c) * Math.abs(c) ** 0.5 * (w / 2)
        const py = y + Math.sign(sn) * Math.abs(sn) ** 0.5 * (h / 2)
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
    }

    const drawNode = (
      x: number,
      y: number,
      base: number,
      glow: number,
      pop: number,
      kind: 'core' | 'ui' | 'svc',
    ) => {
      const size = base * pop
      ctx.fillStyle = '#060f20'
      squircle(x, y, size, size)
      ctx.fill()
      ctx.strokeStyle = kind === 'svc' ? `rgba(165,200,255,${0.5 + glow * 0.5})` : accent
      ctx.globalAlpha = kind === 'ui' ? 0.55 + glow * 0.45 : 1
      ctx.lineWidth = kind === 'core' ? 1.5 : 1
      squircle(x, y, size - 1, size - 1)
      ctx.stroke()
      ctx.globalAlpha = 1
      if (kind === 'core' || glow > 0.02) {
        ctx.globalAlpha = kind === 'core' ? 0.9 : glow
        ctx.fillStyle = accent
        const inner = size * (kind === 'core' ? 0.38 : 0.5)
        squircle(x, y, inner, inner)
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.save()
      ctx.translate(width / 2, centerY)

      // Drafting guide: dashed centrelines through the core
      ctx.save()
      ctx.strokeStyle = 'rgba(150,190,255,0.22)'
      ctx.lineWidth = 1
      ctx.setLineDash([10, 6, 2, 6])
      ctx.beginPath()
      ctx.moveTo(-width / 2, 0.5)
      ctx.lineTo(width / 2, 0.5)
      ctx.moveTo(0.5, -centerY)
      ctx.lineTo(0.5, height - centerY)
      ctx.stroke()
      ctx.restore()

      // Edges, with rounded elbows
      ctx.strokeStyle = 'rgba(150,190,255,0.32)'
      for (const route of routes) {
        ctx.beginPath()
        ctx.moveTo(route.points[0][0] + 0.5, route.points[0][1] + 0.5)
        for (let k = 1; k < route.points.length; k += 1) {
          ctx.lineTo(route.points[k][0] + 0.5, route.points[k][1] + 0.5)
        }
        ctx.stroke()
      }

      // Arrival ripples
      for (const ripple of ripples) {
        const life = ripple.age / RIPPLE_LIFE
        const size = 14 + ease(life) * 36
        ctx.globalAlpha = (1 - life) * 0.7
        ctx.strokeStyle = accent
        squircle(ripple.x, ripple.y, size, size)
        ctx.stroke()
      }

      // Packets: stretch with speed, squash on arrival, drag a trail behind
      ctx.fillStyle = accent
      for (const packet of packets) {
        if (packet.delay > 0) continue
        const route = routes[packet.edge]
        const envelope = Math.min(packet.t * 10, 1) * Math.min((1 - packet.t) * 7, 1)
        const speed = Math.min(easeSlope(packet.t), 2)
        const impact = smooth((packet.t - 0.9) / 0.1)

        for (let k = TRAIL; k >= 0; k -= 1) {
          const tk = packet.t - k * TRAIL_STEP
          if (tk < 0) continue
          const d = ease(tk) * route.total
          const [x, y, tx, ty] = sample(route, packet.inbound ? route.total - d : d)
          const angle = Math.atan2(packet.inbound ? -ty : ty, packet.inbound ? -tx : tx)
          const head = k === 0
          const length = (head ? 6 + speed * 5 : 5 - k * 0.4) * (1 - impact * 0.45) + impact * 1.5
          const thick = (head ? 6 - speed * 1.1 : 4.6 - k * 0.4) * (1 + impact * 0.35)
          ctx.globalAlpha = envelope * (head ? 1 : 0.55 * (1 - k / (TRAIL + 1)))
          ctx.save()
          ctx.translate(x, y)
          ctx.rotate(angle)
          squircle(0, 0, length, thick)
          ctx.fill()
          ctx.restore()
        }
      }
      ctx.globalAlpha = 1

      // Nodes and labels
      // Smaller marks and labels on phones so the diagram stays legible and uncrowded.
      const compact = width < 600
      ctx.font = `${compact ? 8.5 : 10}px "Geist Mono", monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      SERVICES.forEach((service, i) => {
        const route = routes[i]
        const [x, y] = route.points[route.points.length - 1]
        drawNode(x, y, compact ? 13 : 16, flash[i], scale[i], service.ui ? 'ui' : 'svc')
        ctx.fillStyle = `rgba(190,215,255,${0.7 + flash[i] * 0.3})`
        ctx.fillText(service.label, x, y + (y < 0 ? -16 : 16) * (compact ? 0.95 : 1.15))
      })
      drawNode(0, 0, compact ? 22 : 28, flash[CORE], scale[CORE], 'core')
      ctx.fillStyle = 'rgba(219,232,255,0.95)'
      ctx.textAlign = 'left'
      ctx.fillText('CORE', 22, 24)
      ctx.textAlign = 'center'

      ctx.restore()
    }

    const step = (time: number) => {
      frame = requestAnimationFrame(step)
      if (!visible) {
        last = time
        return
      }
      const dt = Math.min((time - last) / 1000 || 0, 0.05)
      last = time

      // Play the scripted run once.
      elapsed += dt
      while (queue.length > 0 && queue[0].at <= elapsed) {
        const next = queue.shift()
        if (next) spawn(next.edge, next.inbound)
      }

      for (let i = packets.length - 1; i >= 0; i -= 1) {
        const packet = packets[i]
        if (packet.delay > 0) {
          packet.delay -= dt
          continue
        }
        packet.t += dt / packet.duration
        if (packet.t >= 1) {
          const target = packet.inbound ? CORE : packet.edge
          flash[target] = 1
          velocity[target] += 1.8 // impact kick: the node overshoots, then settles
          const route = routes[packet.edge]
          const end = target === CORE ? ([0, 0] as Point) : route.points[route.points.length - 1]
          ripples.push({ x: end[0], y: end[1], age: 0 })
          packets.splice(i, 1)
        }
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        ripples[i].age += dt
        if (ripples[i].age >= RIPPLE_LIFE) ripples.splice(i, 1)
      }

      // Damped spring for node scale (follow-through) and exponential glow decay.
      const decay = Math.exp(-dt * 3.2)
      for (let i = 0; i < flash.length; i += 1) {
        flash[i] *= decay
        velocity[i] += (-170 * (scale[i] - 1) - 11 * velocity[i]) * dt
        scale[i] += velocity[i] * dt
      }

      render()

      // Once everything has landed and settled, stop: the diagram rests as a still frame.
      const settled = scale.every((v, i) => Math.abs(v - 1) < 0.004 && Math.abs(velocity[i]) < 0.02)
      if (queue.length === 0 && packets.length === 0 && ripples.length === 0 && settled) {
        scale.fill(1)
        velocity.fill(0)
        flash.fill(0)
        running = false
        cancelAnimationFrame(frame)
        render()
      }
    }

    const start = () => {
      if (running || reduced || queue.length === 0) return
      running = true
      last = performance.now()
      frame = requestAnimationFrame(step)
    }

    layout()

    // Resting frame first; the run starts the first time the hero is on screen.
    render()

    const replay = () => {
      // A run that has only just begun does not need restarting (Home click + scroll-in both fire).
      if (running && elapsed < 0.8) return
      queue = SCRIPT.slice()
      elapsed = 0
      packets.length = 0
      ripples.length = 0
      start()
    }

    const onResize = () => {
      layout()
      render()
    }
    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(canvas)
    // Replay whenever the hero comes back into view after having been scrolled away.
    let scrolledAway = false
    const visibility = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (entry.intersectionRatio < 0.15) scrolledAway = true
        if (visible) start()
        if (scrolledAway && entry.intersectionRatio >= 0.6) {
          scrolledAway = false
          replay()
        }
      },
      { threshold: [0, 0.15, 0.6] },
    )
    visibility.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibility.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="event-flow" aria-hidden="true" />
}
