import { LiveTime } from '@/components/ui/LiveTime'
import { navLinks } from '@/data/site'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`}>
      <nav aria-label="Mobile navigation">
        {[...navLinks, 'Contact'].map((item, index) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={onClose}>
            <span>0{index + 1}</span>
            {item}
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
