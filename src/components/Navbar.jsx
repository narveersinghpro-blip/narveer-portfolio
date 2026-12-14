import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'

const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuToggleRef = useRef(null)

  function closeMenu() {
    if (!isMenuOpen) return

    setIsMenuOpen(false)
    menuToggleRef.current?.focus()
  }

  return (
    <header className="site-header">
      <a
        className="site-brand"
        href="#home"
        aria-label="Narveer Singh, home"
        onClick={closeMenu}
      >
        NS<span>.</span>
      </a>

      <button
        ref={menuToggleRef}
        className="nav-toggle"
        type="button"
        aria-label={
          isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
        }
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        {isMenuOpen ? (
          <X aria-hidden="true" size={22} />
        ) : (
          <Menu aria-hidden="true" size={22} />
        )}
      </button>

      <nav
        id="primary-navigation"
        className={`site-nav${isMenuOpen ? ' is-open' : ''}`}
        aria-label="Primary navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && isMenuOpen) closeMenu()
        }}
      >
        {navigationItems.map(({ label, href }) => (
          <a key={href} href={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
