import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { navLinks } from '../data/site.js'
import { useUiStore } from '../store/useUiStore.js'
import Button from './Button.jsx'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

export default function Navbar() {
  const { menuOpen, toggleMenu, closeMenu } = useUiStore()
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => closeMenu(), [pathname, closeMenu])

  const linkCls = ({ isActive }) =>
    `relative text-sm font-medium transition-colors hover:text-sage-600 ${isActive ? 'text-sage-600' : 'text-slate-brand-700'}`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? 'border-b border-slate-brand-900/5 bg-white/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="container-page flex h-18 items-center justify-between">
        <Link to="/" aria-label="Denah Coding home">
          <Logo />
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:block">
          <Button to="/contact" variant="dark" arrow className="py-2.5!">
            Let’s talk
          </Button>
        </div>

        <button
          onClick={toggleMenu}
          className="rounded-lg p-2 text-slate-brand-900 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </nav>

      {menuOpen && (
        <div className="container-page flex flex-col gap-1 pb-6 md:hidden">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-base font-medium ${isActive ? 'bg-sage-50 text-sage-600' : 'text-slate-brand-800'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Button to="/contact" variant="primary" arrow className="mt-3">
            Let’s talk
          </Button>
        </div>
      )}
    </header>
  )
}
