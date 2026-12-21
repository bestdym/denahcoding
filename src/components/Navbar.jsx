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
    `relative py-1 text-sm font-medium transition-colors hover:text-sage-600 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-sage-500 after:transition-transform ${
      isActive ? 'text-sage-600 after:scale-x-100' : 'text-slate-brand-700 after:scale-x-0'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto max-w-6xl border border-white/80 backdrop-blur-xl transition-all duration-300 ${
          menuOpen ? 'rounded-3xl' : 'rounded-full'
        } ${
          scrolled || menuOpen
            ? 'bg-white/85 shadow-xl shadow-slate-brand-900/10'
            : 'bg-white/60 shadow-lg shadow-slate-brand-900/5'
        }`}
      >
      <nav className="flex h-16 items-center justify-between pr-2.5 pl-6 sm:pl-7">
        <Link to="/" aria-label="Beranda Denah Coding">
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
          <Button to="/contact" variant="dark" arrow className="py-3!">
            Diskusi yuk
          </Button>
        </div>

        <button
          onClick={toggleMenu}
          className="mr-1.5 rounded-full p-2 text-slate-brand-900 md:hidden"
          aria-label="Buka menu"
          aria-expanded={menuOpen}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-1 px-4 pb-5 md:hidden">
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
            Diskusi yuk
          </Button>
        </div>
      )}
      </div>
    </header>
  )
}
