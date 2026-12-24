import { Link } from 'react-router'
import Icon from './Icon.jsx'

const variants = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  dark: 'bg-ink-900 text-white hover:bg-ink-800',
  outline: 'border border-ink-900/15 text-ink-900 hover:border-brand-500 hover:text-brand-600',
  light: 'bg-white text-ink-900 hover:bg-brand-50',
  ghostLight: 'border border-white/40 text-white hover:bg-white/10',
}

export default function Button({ to, href, variant = 'primary', arrow = false, className = '', children, ...props }) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${variants[variant]} ${className}`
  const content = (
    <>
      {children}
      {arrow && <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
    </>
  )
  if (to)
    return (
      <Link to={to} className={cls} {...props}>
        {content}
      </Link>
    )
  if (href)
    return (
      <a href={href} className={cls} target="_blank" rel="noreferrer" {...props}>
        {content}
      </a>
    )
  return (
    <button className={cls} {...props}>
      {content}
    </button>
  )
}
