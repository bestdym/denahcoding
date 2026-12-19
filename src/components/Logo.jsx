import { useId } from 'react'

export function LogoMark({ className = 'h-9 w-9', mono = false }) {
  const id = useId().replace(/:/g, '')
  const green = mono ? 'currentColor' : '#5C7865'
  const dark = mono ? 'currentColor' : '#3B4852'
  return (
    <svg viewBox="0 0 1902 1960" className={className} aria-hidden="true">
      <defs>
        <mask id={`m${id}`}>
          <rect width="1902" height="1960" fill="#fff" />
          <circle cx="912" cy="1046" r="457" fill="#000" />
          <circle cx="1475" cy="423" r="470" fill="#000" />
          <rect x="1752" y="0" width="200" height="1960" fill="#000" />
          <line x1="1150" y1="1222" x2="1720" y2="1690" stroke="#000" strokeWidth="42" />
        </mask>
      </defs>
      <g fill={green} mask={`url(#m${id})`} opacity={mono ? 0.75 : 1}>
        <circle cx="912" cy="1046" r="684" fill="none" stroke={green} strokeWidth="456" />
        <path d="M1200 700 L1748 700 L1752 1280 Q1752 1440 1670 1555 L1636 1597 L1200 1250 Z" />
      </g>
      <circle cx="1475" cy="423" r="427" fill={dark} />
    </svg>
  )
}

export default function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span
        className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-slate-brand-900'}`}
      >
        denah<span className="text-sage-500">coding</span>
      </span>
    </span>
  )
}
