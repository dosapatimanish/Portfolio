import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>+*#'

interface SignalTextProps {
  text: string
  /** Scramble once on mount (after `delay` seconds). Hover on the parent link/button always scrambles. */
  autoPlay?: boolean
  delay?: number
}

/** Text that decodes from random glyphs; accessible text stays in the DOM via .sr-only. */
export function SignalText({ text, autoPlay = false, delay = 0 }: SignalTextProps) {
  const root = useRef<HTMLSpanElement>(null)
  const live = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = live.current
    const host = root.current
    if (!el || !host) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const progress = { value: 1 }
    let tween: gsap.core.Tween | undefined

    const render = () => {
      const reveal = Math.floor(progress.value * text.length)
      let out = ''
      for (let i = 0; i < text.length; i += 1) {
        const ch = text[i]
        out += ch === ' ' || i < reveal ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      }
      el.textContent = out
    }

    const play = (wait = 0) => {
      tween?.kill()
      progress.value = 0
      render()
      tween = gsap.to(progress, {
        value: 1,
        delay: wait,
        duration: Math.max(0.5, text.length * 0.035),
        ease: 'none',
        onUpdate: render,
        onComplete: () => {
          el.textContent = text
        },
      })
    }

    const interactive = host.closest<HTMLElement>('a, button')
    const onEnter = () => play()
    interactive?.addEventListener('mouseenter', onEnter)
    interactive?.addEventListener('focus', onEnter)
    if (autoPlay) play(delay)

    return () => {
      tween?.kill()
      interactive?.removeEventListener('mouseenter', onEnter)
      interactive?.removeEventListener('focus', onEnter)
      el.textContent = text
    }
  }, [text, autoPlay, delay])

  return (
    <span ref={root} className="signal-text">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="signal-text-size">
        {text}
      </span>
      <span ref={live} aria-hidden="true" className="signal-text-live">
        {text}
      </span>
    </span>
  )
}
