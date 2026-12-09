import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** Half the SVG width: the line sits at this x, leaving room on both sides to swing. */
const HALF = 48
const SPACING = 16
// Spring model: tension to rest, coupling between neighbours, damping, pull toward the pointer.
const TENSION = 55
const COUPLING = 2400
const DAMPING = 6.5
const PULL = 520
const GRAB_X = 90
const GRAB_Y = 74
const SUBSTEPS = 4

/**
 * A fixed grey pole with a blue string on it: the pointer pulls the blue line sideways, and on
 * release it springs back with a travelling wobble. The blue also fills with scroll progress.
 */
export function TimelineString() {
  const svg = useRef<SVGSVGElement>(null)
  const track = useRef<SVGPathElement>(null)
  const fill = useRef<SVGPathElement>(null)

  useEffect(() => {
    const el = svg.current
    const trackPath = track.current
    const fillPath = fill.current
    const host = el?.parentElement
    if (!el || !trackPath || !fillPath || !host) return

    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let height = 0
    let count = 0
    let x = new Float32Array(0)
    let v = new Float32Array(0)
    let pointer: { x: number; y: number } | null = null
    let running = false
    const progress = { value: 0 }

    const draw = () => {
      if (count < 2) return
      const gap = height / (count - 1)
      let d = `M${HALF} 0`
      for (let i = 1; i < count - 1; i += 1) {
        const px = HALF + x[i]
        const py = i * gap
        const nx = HALF + x[i + 1]
        const ny = (i + 1) * gap
        d += ` Q${px.toFixed(2)} ${py.toFixed(1)} ${((px + nx) / 2).toFixed(2)} ${((py + ny) / 2).toFixed(1)}`
      }
      d += ` L${HALF + x[count - 1]} ${height}`
      fillPath.setAttribute('d', d)
    }

    const applyProgress = () => {
      fillPath.style.strokeDashoffset = String(1 - progress.value)
    }

    const resize = () => {
      height = host.getBoundingClientRect().height - 6
      if (height <= 0) return
      el.setAttribute('height', String(height))
      // The grey line is a fixed pole; only the blue fill is the string.
      trackPath.setAttribute('d', `M${HALF} 0V${height}`)
      el.setAttribute('viewBox', `0 0 ${HALF * 2} ${height}`)
      count = Math.max(2, Math.round(height / SPACING) + 1)
      x = new Float32Array(count)
      v = new Float32Array(count)
      draw()
    }

    const step = (_time: number, deltaTime: number) => {
      const frameDt = Math.min(deltaTime, 40) / 1000
      const dt = frameDt / SUBSTEPS
      const gap = height / (count - 1)
      const rect = pointer ? el.getBoundingClientRect() : null
      let energy = 0

      for (let s = 0; s < SUBSTEPS; s += 1) {
        for (let i = 1; i < count - 1; i += 1) {
          let force = -TENSION * x[i] + COUPLING * (x[i - 1] + x[i + 1] - 2 * x[i]) - DAMPING * v[i]
          if (pointer && rect) {
            const relX = pointer.x - rect.left - HALF
            const relY = pointer.y - rect.top
            const nearX = 1 - Math.min(Math.abs(relX) / GRAB_X, 1)
            const dy = (i * gap - relY) / GRAB_Y
            const nearY = Math.exp(-dy * dy)
            const grab = nearX * nearY
            if (grab > 0.001) force += PULL * grab * (Math.max(-60, Math.min(60, relX)) - x[i])
          }
          v[i] += force * dt
        }
        for (let i = 1; i < count - 1; i += 1) x[i] += v[i] * dt
      }
      for (let i = 0; i < count; i += 1) energy += Math.abs(x[i]) + Math.abs(v[i]) * 0.02
      draw()
      if (!pointer && energy < 0.05) {
        x.fill(0)
        v.fill(0)
        draw()
        stop()
      }
    }

    function stop() {
      if (!running) return
      running = false
      gsap.ticker.remove(step)
    }
    const start = () => {
      if (running || reduced || count < 2) return
      running = true
      gsap.ticker.add(step)
    }

    const onMove = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY }
      const rect = el.getBoundingClientRect()
      const near =
        Math.abs(event.clientX - (rect.left + HALF)) < GRAB_X &&
        event.clientY > rect.top - GRAB_Y &&
        event.clientY < rect.bottom + GRAB_Y
      if (near) start()
      else pointer = null
    }
    const onLeave = () => {
      pointer = null
    }

    // Scroll hint: once, as the line comes into view, give it a gentle pluck so it is clearly alive.
    let pluckTimer = 0
    const pluck = () => {
      if (reduced || count < 3) return
      for (let i = 1; i < count - 1; i += 1) {
        const t = i / (count - 1)
        v[i] += Math.sin(t * Math.PI) * 70 * Math.sin(t * Math.PI * 3)
      }
      start()
    }
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        seen.disconnect()
        pluckTimer = window.setTimeout(pluck, 500)
      },
      { threshold: 0.35 },
    )

    resize()
    seen.observe(host)
    const observer = new ResizeObserver(resize)
    observer.observe(host)
    if (finePointer && !reduced) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('mouseleave', onLeave)
    }

    // Scroll progress fills the string with the accent color.
    const tween = gsap.to(progress, {
      value: 1,
      ease: 'none',
      onUpdate: applyProgress,
      scrollTrigger: { trigger: host, start: 'top 70%', end: 'bottom 65%', scrub: 0.4 },
    })
    applyProgress()

    return () => {
      window.clearTimeout(pluckTimer)
      stop()
      seen.disconnect()
      observer.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return (
    <svg
      className="timeline-string"
      ref={svg}
      width={HALF * 2}
      height="100"
      viewBox={`0 0 ${HALF * 2} 100`}
      aria-hidden="true"
    >
      <path className="timeline-string-track" ref={track} d={`M${HALF} 0V100`} />
      <path className="timeline-string-fill" ref={fill} d={`M${HALF} 0V100`} pathLength={1} />
    </svg>
  )
}

// Keep the plugin registered even if this component is the first to load it.
gsap.registerPlugin(ScrollTrigger)
