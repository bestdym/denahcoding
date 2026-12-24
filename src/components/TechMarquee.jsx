import { techStack } from '../data/techStack.js'
import './TechMarquee.css'

function LogoList({ copy = false }) {
  return (
    <ul className={`tech-list ${copy ? 'tech-copy' : ''}`} aria-hidden={copy || undefined}>
      {techStack.map((t) => (
        <li key={t.name} className="tech-item" style={{ '--tech-color': t.color }}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={t.path} />
          </svg>
          {t.name}
        </li>
      ))}
    </ul>
  )
}

/* Deretan logo berjalan. Daftar digandakan supaya putarannya tersambung tanpa jeda. */
export default function TechMarquee({ className = '' }) {
  return (
    <div className={className}>
      <h3 className="text-center text-base font-medium text-ink-500">Teknologi yang kami pakai</h3>
      <div className="tech-marquee mt-6">
        <div className="tech-track">
          <LogoList />
          <LogoList copy />
        </div>
      </div>
    </div>
  )
}
