import { ArrowUpRight } from '@/components/ui/ArrowUpRight'
import { RollText } from '@/components/ui/RollText'
import { useActiveSection } from '@/hooks/useActiveSection'
import { linkedinUrl, navLinks, site } from '@/data/site'

const SECTION_IDS = ['top', 'skills', 'experience', 'projects', 'awards', 'about', 'contact'] as const

interface NavProps {
  menuOpen: boolean
  onToggleMenu: () => void
}

export function Nav({ menuOpen, onToggleMenu }: NavProps) {
  const active = useActiveSection(SECTION_IDS)

  return (
    <header className="nav">
      <div className="nav-inner">
        <a className="wordmark" href="#top" aria-label={`${site.name}, home`}>
          <RollText text={site.name.toUpperCase()} />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              aria-current={item.href === `#${active}` ? 'true' : undefined}
            >
              <RollText text={item.label} />
            </a>
          ))}
        </nav>
        <a className="nav-cta" href={linkedinUrl} target="_blank" rel="noopener noreferrer">
          <RollText text="Let’s talk" /> <ArrowUpRight />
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
