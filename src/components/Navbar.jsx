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
    `relative py-1 text-sm font-medium transition-colors hover:text-brand-600 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-500 after:transition-transform ${
      isActive ? 'text-brand-600 after:scale-x-100' : 'text-ink-700 after:scale-x-0'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto max-w-6xl border border-ink-900/10 bg-white transition-shadow duration-300 ${
          menuOpen ? 'rounded-3xl' : 'rounded-full'
        } ${scrolled || menuOpen ? 'shadow-lg shadow-ink-900/10' : ''}`}
      >
        <nav className="flex h-16 items-center justify-between pr-3 pl-5 sm:pl-7">
          <Link to="/" aria-label="Beranda Denah Coding">
            <Logo />
          </Link>

          <div className="hidden items-center gap-6 lg:flex xl:gap-9">
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkCls}>
                {l.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:block">
            <Button to="/contact" className="rounded-full! py-2.5!">
              Mulai proyek
            </Button>
          </div>

          <button
            onClick={toggleMenu}
            className="rounded-full p-2 text-ink-900 lg:hidden"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </nav>

        {menuOpen && (
          <div className="flex flex-col gap-1 px-4 pb-4 lg:hidden">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium ${isActive ? 'bg-brand-50 text-brand-600' : 'text-ink-800'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Button to="/contact" className="mt-3 rounded-full!">
              Mulai proyek
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
