import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface Refs {
  root: RefObject<HTMLElement | null>
}

const MAGNETIC = '.nav-cta, .email-button, .socials a'
/**
 * Native scrolling (CSS smooth anchors) with GSAP motion built on Disney's animation
 * principles: slow in / slow out easing, anticipation and overshoot, follow-through,
 * squash & stretch and staggered staging.
 */
export function useSiteAnimations({ root }: Refs) {
  useLayoutEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(pointer: fine)').matches

    gsap.registerPlugin(ScrollTrigger)
    ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true })

    const context = gsap.context(() => {
      if (media.matches) return

      // --- Intro: staged entrances with a touch of overshoot ------------------------
      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .from('.nav-inner', { y: -32, opacity: 0, duration: 1.1, ease: 'back.out(1.5)' })
        .from('.hero-meta', { y: 24, opacity: 0, duration: 1.1, stagger: 0.14 }, 0.5)

      // --- Scroll reveals: anticipation (start low), settle with slow-out -----------
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true },
        })
      })

      // The blue square after "Let's talk": drops in with a squash on landing, then turns as you scroll.
      gsap
        .timeline({ scrollTrigger: { trigger: '.contact-title', start: 'top 80%', once: true } })
        .from('.accent-dot', { y: -140, opacity: 0, duration: 0.55, ease: 'power2.in' })
        .to('.accent-dot', { scaleY: 0.55, scaleX: 1.35, duration: 0.09, ease: 'power1.out' })
        .to('.accent-dot', { scaleY: 1, scaleX: 1, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
      gsap.to('.accent-dot', {
        rotation: 180,
        ease: 'none',
        scrollTrigger: { trigger: '.contact-title', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
      })

      // --- Magnetic buttons: pulled to the pointer, released with follow-through ----
      const cleanups: Array<() => void> = []
      if (finePointer) {
        gsap.utils.toArray<HTMLElement>(MAGNETIC).forEach((el) => {
          const xTo = gsap.quickTo(el, 'x', { duration: 0.3, ease: 'power3.out' })
          const yTo = gsap.quickTo(el, 'y', { duration: 0.3, ease: 'power3.out' })
          const move = (event: PointerEvent) => {
            const rect = el.getBoundingClientRect()
            xTo((event.clientX - (rect.left + rect.width / 2)) * 0.28)
            yTo((event.clientY - (rect.top + rect.height / 2)) * 0.35)
          }
          const leave = () => {
            gsap.to(el, { x: 0, y: 0, duration: 1.1, ease: 'elastic.out(1, 0.35)', overwrite: true })
          }
          el.addEventListener('pointermove', move)
          el.addEventListener('pointerleave', leave)
          cleanups.push(() => {
            el.removeEventListener('pointermove', move)
            el.removeEventListener('pointerleave', leave)
          })
        })
      }

      return () => {
        cleanups.forEach((fn) => fn())
      }
    }, root)

    // Web fonts change text height; re-measure scroll triggers once they are in so nothing jumps.
    void document.fonts?.ready.then(() => ScrollTrigger.refresh())

    // --- Nav: shown while scrolling (and at the very top), tucked away once scrolling stops ----
    const nav = document.querySelector<HTMLElement>('.nav')
    let hideTimer = 0
    const showNav = () => nav?.classList.remove('nav--hidden')
    const scheduleHide = () => {
      window.clearTimeout(hideTimer)
      hideTimer = window.setTimeout(() => {
        const busy =
          window.scrollY < 80 ||
          document.body.classList.contains('menu-open') ||
          nav?.matches(':hover, :focus-within')
        if (!busy) nav?.classList.add('nav--hidden')
      }, 900)
    }
    const onScroll = () => {
      showNav()
      scheduleHide()
    }
    if (nav) window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.clearTimeout(hideTimer)
      nav?.classList.remove('nav--hidden')
      context.revert()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [root])
}
