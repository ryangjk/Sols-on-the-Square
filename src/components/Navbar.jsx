import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import restaurant from '../data/restaurant'
import logo from '../assets/sols-navbar.svg'
import './sols.css'

function Navbar() {
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef(null)
  const nav = useRef(null)

  useEffect(() => {
    if (!expanded) return

    const close = () => setExpanded(false)
    const dismissOutside = (event) => {
      if (!nav.current?.contains(event.target)) close()
    }
    const escape = (event) => {
      if (event.key === 'Escape') {
        close()
        toggle.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 48rem)')
    desktop.addEventListener('change', close)
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('focusin', dismissOutside)
    window.addEventListener('popstate', close)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('focusin', dismissOutside)
      window.removeEventListener('popstate', close)
    }
  }, [expanded])

  function navigate(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    setExpanded(false)
    // ScrollToTop handles route changes. Repeated clicks should still scroll.
    const { pathname, hash } = event.currentTarget
    if (window.location.pathname === pathname) {
      if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
      else window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  return (
    <nav ref={nav} className="sols-nav" aria-label="Main navigation">
      <div className="site-container sols-nav-inner">
        <Link to="/" onClick={navigate} className="sols-brand">
          <img src={logo} alt={restaurant.name} width="1420" height="286" />
        </Link>
        <button
          type="button"
          className="sols-toggle"
          aria-expanded={expanded}
          aria-controls="sols-links"
          aria-label={expanded ? 'Close navigation' : 'Open navigation'}
          ref={toggle}
          onClick={() => setExpanded((open) => !open)}
        >
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <path
              d={expanded ? 'M4 4L22 22M22 4L4 22' : 'M1 6H25M1 13H25M1 20H25'}
              fill="none" stroke="currentColor" strokeWidth="1.6"
            />
          </svg>
        </button>
        <div id="sols-links" className="sols-links" data-expanded={expanded}>
          <Link to="/" onClick={navigate}>Home</Link>
          <Link to="/#about" onClick={navigate}>About Us</Link>
          <Link to="/#visit" onClick={navigate}>Visit Us</Link>
          <Link className="sols-menu-link" to="/menu" onClick={navigate}>Menu</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
