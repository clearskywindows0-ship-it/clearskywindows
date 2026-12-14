import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { NAV } from '../site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  // Close the mobile menu whenever the page changes
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Solid background once the visitor scrolls past the top
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Only the homepage has a dark photo behind the header
  const overHero = pathname === '/' && !scrolled && !open

  return (
    <header className={`header ${overHero ? 'header--clear' : 'header--solid'}`}>
      <div className="container header__inner">
        <Link to="/" aria-label="Clear Sky Windows home">
          <Logo light={overHero} />
        </Link>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Main">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className="nav__link">
              {item.label}
            </NavLink>
          ))}
          <Link to="/quote" className="btn btn--primary nav__cta">Get a Free Quote</Link>
        </nav>

        <button
          className={`burger ${open ? 'burger--open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
