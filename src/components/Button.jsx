import { Link } from 'react-router'
import Icon from './Icon.jsx'

const variants = {
  primary: 'bg-sage-500 text-white hover:bg-sage-600 shadow-lg shadow-sage-500/25',
  dark: 'bg-slate-brand-900 text-white hover:bg-slate-brand-800',
  outline: 'border border-slate-brand-900/15 text-slate-brand-900 hover:border-sage-500 hover:text-sage-600',
  light: 'bg-white text-slate-brand-900 hover:bg-sage-50',
  ghostLight: 'border border-white/20 text-white hover:bg-white/10',
}

export default function Button({ to, href, variant = 'primary', arrow = false, className = '', children, ...props }) {
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 ${variants[variant]} ${className}`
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
