import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

interface Refs {
  root: RefObject<HTMLElement | null>
  nav: RefObject<HTMLElement | null>
  cursor: RefObject<HTMLElement | null>
}

/** Lenis smooth scroll, GSAP entrances/scroll triggers, nav hide-on-scroll and dot cursor. */
export function useSiteAnimations({ root, nav, cursor }: Refs) {
  useLayoutEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(pointer: fine)').matches
    let lenis: Lenis | undefined
    let previousScroll = window.scrollY

    gsap.registerPlugin(ScrollTrigger)

    const context = gsap.context(() => {
      if (media.matches) return

      lenis = new Lenis({ lerp: 0.085, smoothWheel: true })
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time: number) => lenis?.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.nav-inner', { y: -24, opacity: 0, duration: 0.7 })
        .from('.hero-meta', { y: 20, opacity: 0, duration: 0.9, stagger: 0.12 }, 0.9)

      gsap.to('.hero-content', {
        yPercent: 14,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom 25%',
          scrub: true,
        },
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((element) => {
        const goal = Number(element.dataset.count)
        const counter = { value: 0 }
        gsap.to(counter, {
          value: goal,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 90%', once: true },
          onUpdate: () => {
            element.textContent = `${Math.round(counter.value)}${element.dataset.suffix ?? ''}`
          },
        })
      })

      gsap.fromTo(
        '.timeline-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 70%',
            end: 'bottom 65%',
            scrub: true,
          },
        },
      )

      ScrollTrigger.matchMedia({
        '(min-width: 900px)': () => {
          ScrollTrigger.create({
            trigger: '.featured-wrap',
            start: 'top top+=80',
            end: '+=55%',
            pin: '.featured-card',
            pinSpacing: true,
          })
        },
      })

      const navHandler = () => {
        const current = window.scrollY
        const shouldHide = current > previousScroll && current > 160
        gsap.to(nav.current, {
          yPercent: shouldHide ? -150 : 0,
          duration: 0.45,
          ease: 'power3.out',
          overwrite: true,
        })
        previousScroll = current
      }
      window.addEventListener('scroll', navHandler, { passive: true })

      return () => {
        window.removeEventListener('scroll', navHandler)
        gsap.ticker.remove(tick)
      }
    }, root)

    if (cursor.current) gsap.set(cursor.current, { autoAlpha: 0 })
    const onPointerMove = (event: PointerEvent) => {
      if (!cursor.current) return
      gsap.to(cursor.current, {
        autoAlpha: 1,
        x: event.clientX,
        y: event.clientY,
        duration: 0.18,
        ease: 'power3.out',
      })
    }
    if (finePointer) window.addEventListener('pointermove', onPointerMove)

    return () => {
      context.revert()
      lenis?.destroy()
      window.removeEventListener('pointermove', onPointerMove)
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [root, nav, cursor])
}
