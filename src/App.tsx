import { useRef } from 'react'
import { ClockWidget } from '@/components/ui/ClockWidget'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { Nav } from '@/components/layout/Nav'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Awards } from '@/components/sections/Awards'
import { Projects } from '@/components/sections/Projects'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { Skills } from '@/components/sections/Skills'
import { useMobileMenu } from '@/hooks/useMobileMenu'
import { useSiteAnimations } from '@/hooks/useSiteAnimations'

function App() {
  const root = useRef<HTMLDivElement>(null)
  const menu = useMobileMenu()

  useSiteAnimations({ root })

  return (
    <div ref={root} className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Nav menuOpen={menu.open} onToggleMenu={menu.toggle} />
      <ClockWidget />
      <MobileMenu open={menu.open} onClose={menu.close} />

      <main id="main">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Awards />
        <About />
        <Contact />
      </main>
    </div>
  )
}

export default App
