import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import { navLinks } from '../../data/navigation'
import Container from './Container'
import Button from '../ui/Button'
import logo from '../../assets/logo.svg'

export default function Navbar() {
  const [openState, setOpenState] = useState({ open: false, pathname: '' })
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const open = openState.open && openState.pathname === location.pathname

  const toggleMenu = () =>
    setOpenState((prev) => ({
      open: !(prev.open && prev.pathname === location.pathname),
      pathname: location.pathname,
    }))

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenState((prev) => ({ ...prev, open: false }))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-ink-700/80 bg-ink-950/90 backdrop-blur-xl'
          : 'border-transparent bg-ink-950/70 backdrop-blur-md'
      }`}
    >
      <Container>
        <nav className="flex h-20 items-center justify-between gap-6" aria-label="Primary">
          <Link to="/" className="inline-flex flex-shrink-0 items-center" aria-label="Tuoll Digital home">
            <img src={logo} alt="Tuoll Digital" className="h-9 w-auto sm:h-10" />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <NavLink
                    to={link.href}
                    end={link.href === '/'}
                    className={({ isActive }) =>
                      `text-sm font-medium transition-colors duration-200 hover:text-white ${
                        isActive ? 'text-white' : 'text-slate-400'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Button as={Link} to="/contact" variant="primary" size="md">
              Let&apos;s Talk
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-white md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={toggleMenu}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </nav>
      </Container>

      <div
        id="mobile-nav"
        className={`border-t border-ink-700/70 bg-ink-950/98 backdrop-blur-xl md:hidden ${
          open ? 'block' : 'hidden'
        }`}
      >
        <Container className="py-5">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink
                  to={link.href}
                  end={link.href === '/'}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.04] text-white'
                        : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-ink-700/70 pt-5">
            <Button as={Link} to="/contact" variant="primary" size="md" className="w-full">
              Let&apos;s Talk
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </div>
    </header>
  )
}
