import Reveal from './Reveal.jsx'

export default function SectionHeading({ title, text, align = 'left', light = false }) {
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <h2 className={`text-3xl leading-tight font-bold text-balance sm:text-4xl ${light ? 'text-white' : ''}`}>
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-ink-500'}`}>{text}</p>
      )}
    </Reveal>
  )
}
