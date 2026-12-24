export default function PageHeader({ title, text, art, children }) {
  return (
    <section className="border-b border-ink-100 pt-32 pb-14 lg:pt-40">
      <div className={`container-page ${art ? 'grid items-center gap-10 lg:grid-cols-2' : ''}`}>
        <div>
          <h1 className="max-w-4xl text-4xl leading-[1.1] font-bold text-balance sm:text-5xl">{title}</h1>
          {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-500">{text}</p>}
          {children}
        </div>
        {art}
      </div>
    </section>
  )
}
