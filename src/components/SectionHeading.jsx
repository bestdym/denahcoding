import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, text, align = 'left', light = false }) {
  const center = align === 'center'
  return (
    <Reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <span className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</span>}
      <h2
        className={`mt-4 text-3xl leading-tight font-bold sm:text-4xl lg:text-[2.75rem] ${light ? 'text-white' : ''}`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/70' : 'text-slate-brand-500'}`}>
          {text}
        </p>
      )}
    </Reveal>
  )
}
