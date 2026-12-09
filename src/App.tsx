import { useRef } from 'react'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { Nav } from '@/components/layout/Nav'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Hero } from '@/components/sections/Hero'
import { Skills } from '@/components/sections/Skills'
import { Stats } from '@/components/sections/Stats'
import { Work } from '@/components/sections/Work'
import { useMobileMenu } from '@/hooks/useMobileMenu'
import { useSiteAnimations } from '@/hooks/useSiteAnimations'

function App() {
  const root = useRef<HTMLDivElement>(null)
  const nav = useRef<HTMLElement>(null)
  const cursor = useRef<HTMLDivElement>(null)
  const menu = useMobileMenu()

  useSiteAnimations({ root, nav, cursor })

  return (
    <div ref={root} className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div ref={cursor} className="dot-cursor" aria-hidden="true" />

      <Nav navRef={nav} menuOpen={menu.open} onToggleMenu={menu.toggle} />
      <MobileMenu open={menu.open} onClose={menu.close} />

      <main id="main">
        <Hero />
        <Stats />
        <Work />
        <About />
        <Skills />
        <Contact />
      </main>
    </div>
  )
}

export default App
