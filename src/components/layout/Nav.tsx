import type { Ref } from 'react'
import { ArrowUpRight } from '@/components/ui/ArrowUpRight'
import { SignalText } from '@/components/ui/SignalText'
import { navLinks, site } from '@/data/site'

interface NavProps {
  navRef: Ref<HTMLElement>
  menuOpen: boolean
  onToggleMenu: () => void
}

export function Nav({ navRef, menuOpen, onToggleMenu }: NavProps) {
  return (
    <header ref={navRef} className="nav">
      <div className="nav-inner">
        <a className="wordmark" href="#top" aria-label={`${site.name}, home`}>
          {site.name}
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">
          <SignalText text="Let’s talk" /> <ArrowUpRight />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={onToggleMenu}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
