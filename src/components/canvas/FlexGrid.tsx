import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

const COLS = 8
const ROWS = 12
const COUNT = COLS * ROWS
/** Pointer influence radius, in cells. */
const REACH = 2.6
const EASE = 0.16

/**
 * A fixed rectangular grid of squares held in a frozen diagonal gradient. Nothing moves until the
 * pointer arrives: then nearby squares swell, brighten and shove aside, and ease back on leave.
 */
export function FlexGrid() {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = box.current
    if (!element) return
    const dots = Array.from(element.querySelectorAll<HTMLElement>('.flex-dot'))
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let cellW = 0
    let cellH = 0
    let pointer: { x: number; y: number } | null = null
    // Smoothed per-dot state: x, y, scale, opacity.
    const state = Array.from({ length: COUNT }, () => ({ x: 0, y: 0, s: 1, o: 0.42 }))
    const hot = new Array<boolean>(COUNT).fill(false)

    const layout = () => {
      const { width, height } = element.getBoundingClientRect()
      if (width === 0 || height === 0) return
      cellW = width / COLS
      cellH = height / ROWS
      const size = Math.max(4, Math.min(cellW, cellH) * 0.46)
      dots.forEach((dot, i) => {
        const col = i % COLS
        const row = Math.floor(i / COLS)
        dot.style.width = `${size}px`
        dot.style.height = `${size}px`
        dot.style.left = `${(col + 0.5) * cellW - size / 2}px`
        dot.style.top = `${(row + 0.5) * cellH - size / 2}px`
      })
    }

    // Resting pose: the wave frozen at one phase, so the squares hold a fixed diagonal gradient.
    const REST_PHASE = 2.2
    const target = (i: number) => {
      const col = i % COLS
      const row = Math.floor(i / COLS)
      const phase = REST_PHASE - (col + row) * 0.55
      const wave = (Math.sin(phase) + 1) / 2
      let tx = Math.cos(phase * 0.8 + row) * cellW * 0.07
      let ty = Math.sin(phase * 0.8 + col) * cellH * 0.07
      let ts = 0.85 + wave * 0.55
      let to = 0.3 + wave * 0.4
      let lit = false
      if (pointer) {
        const dx = (col + 0.5) * cellW - pointer.x
        const dy = (row + 0.5) * cellH - pointer.y
        const power = Math.max(0, 1 - Math.hypot(dx / cellW, dy / cellH) / REACH)
        const eased = power * power * (3 - 2 * power)
        const len = Math.hypot(dx, dy) || 1
        tx += (dx / len) * eased * cellW * 0.42
        ty += (dy / len) * eased * cellW * 0.42
        ts += eased * 1.4
        to += eased * 0.6
        lit = eased > 0.55
      }
      return { tx, ty, ts, to, lit }
    }

    const write = (i: number) => {
      const s = state[i]
      const dot = dots[i]
      dot.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) scale(${s.s.toFixed(3)})`
      dot.style.opacity = s.o.toFixed(3)
    }

    // Snap to the resting pose without animating.
    const settleAtRest = () => {
      for (let i = 0; i < COUNT; i += 1) {
        const t = target(i)
        Object.assign(state[i], { x: t.tx, y: t.ty, s: t.ts, o: t.to })
        write(i)
      }
    }

    let running = false
    const draw = (_time: number, deltaTime: number) => {
      const k = 1 - Math.pow(1 - EASE, Math.min(deltaTime, 50) / 16.667)
      let moving = false
      for (let i = 0; i < COUNT; i += 1) {
        const t = target(i)
        const s = state[i]
        const gap = Math.abs(t.tx - s.x) + Math.abs(t.ty - s.y) + Math.abs(t.ts - s.s) + Math.abs(t.to - s.o)
        if (gap > 0.004) moving = true
        s.x += (t.tx - s.x) * k
        s.y += (t.ty - s.y) * k
        s.s += (t.ts - s.s) * k
        s.o += (t.to - s.o) * k
        write(i)
        if (t.lit !== hot[i]) {
          hot[i] = t.lit
          dots[i].classList.toggle('is-hot', t.lit)
        }
      }
      // Nothing left to ease and no pointer: stop ticking until the next hover.
      if (!moving && !pointer) stop()
    }
    const start = () => {
      if (running || reduced) return
      running = true
      gsap.ticker.add(draw)
    }
    function stop() {
      if (!running) return
      running = false
      gsap.ticker.remove(draw)
    }

    let hint: gsap.core.Timeline | undefined
    const cancelHint = () => {
      hint?.kill()
      hint = undefined
    }
    const onMove = (event: PointerEvent) => {
      cancelHint()
      const rect = element.getBoundingClientRect()
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top }
      start()
    }
    const onLeave = () => {
      pointer = null
      start()
    }

    layout()
    settleAtRest()
    const resize = new ResizeObserver(() => {
      layout()
      if (!running) settleAtRest()
    })
    resize.observe(element)

    if (finePointer && !reduced) {
      element.addEventListener('pointermove', onMove)
      element.addEventListener('pointerleave', onLeave)
    }

    // Scroll hint: once, as the grid comes into view, a ghost pointer sweeps across it so people
    // see it reacts. Cancelled the moment a real pointer arrives.
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || reduced) return
        seen.disconnect()
        const { width, height } = element.getBoundingClientRect()
        const ghost = { x: width * 0.12, y: height * 0.14 }
        pointer = ghost
        start()
        hint = gsap
          .timeline({
            delay: 0.35,
            onComplete: () => {
              pointer = null
              hint = undefined
              start()
            },
          })
          .to(ghost, { x: width * 0.88, y: height * 0.4, duration: 1.1, ease: 'sine.inOut' })
          .to(ghost, { x: width * 0.2, y: height * 0.72, duration: 1.1, ease: 'sine.inOut' })
          .to(ghost, { x: width * 0.8, y: height * 0.9, duration: 0.9, ease: 'sine.inOut' })
      },
      { threshold: 0.6 },
    )
    seen.observe(element)

    return () => {
      cancelHint()
      seen.disconnect()
      stop()
      resize.disconnect()
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div className="flex-grid">
      <div className="flex-grid-field" ref={box} aria-hidden="true">
        {Array.from({ length: COUNT }, (_, index) => (
          <i className="flex-dot" key={index} />
        ))}
      </div>
    </div>
  )
}

