import { useActiveSection } from '@/hooks/useActiveSection'
import { LiveTime } from '@/components/ui/LiveTime'
import { navLinks } from '@/data/site'

const SECTION_IDS = ['top', 'skills', 'experience', 'projects', 'awards', 'about', 'contact'] as const

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const active = useActiveSection(SECTION_IDS)

  return (
    <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`}>
      <nav aria-label="Mobile navigation">
        {[...navLinks, { label: 'Contact', href: '#contact' }].map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            onClick={onClose}
            aria-current={item.href === `#${active}` ? 'true' : undefined}
          >
            <span>0{index + 1}</span>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="mobile-menu-footer">
        <span>Available for select projects</span>
        <LiveTime />
      </div>
    </div>
  )
}
