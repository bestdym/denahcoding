import { Link } from 'react-router'
import { services } from '../data/services.js'
import { navLinks, site } from '../data/site.js'
import Icon from './Icon.jsx'
import Logo from './Logo.jsx'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-brand-950 text-white/70">
      <div className="grid-bg-dark absolute inset-0 opacity-60" />
      <div className="container-page relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            Studio produk digital yang merancang website, aplikasi mobile, dan UI/UX, sekaligus berbagi ilmu seputar
            coding.
          </p>
          <div className="mt-6 flex gap-3">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 px-4 py-2 text-xs font-medium transition hover:border-sage-400 hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-sm font-semibold text-white">Perusahaan</h4>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-sage-300">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="transition hover:text-sage-300">
                Kontak
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-sm font-semibold text-white">Layanan</h4>
          <ul className="mt-4 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="transition hover:text-sage-300">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-sm font-semibold text-white">Hubungi kami</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Icon name="mail" className="h-4 w-4 text-sage-400" />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Icon name="phone" className="h-4 w-4 text-sage-400" />
              {site.phone}
            </li>
            <li className="flex items-start gap-3">
              <Icon name="pin" className="mt-0.5 h-4 w-4 text-sage-400" />
              {site.address}
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs sm:flex-row">
          <p>© {year} Denah Coding. Hak cipta dilindungi.</p>
          <p>Dirancang &amp; dibangun dengan sepenuh hati di Indonesia.</p>
        </div>
      </div>
    </footer>
  )
}
