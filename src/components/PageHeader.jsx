export default function PageHeader({ eyebrow, title, text, children }) {
  return (
    <section className="relative overflow-hidden bg-sage-50/60 pt-36 pb-20">
      <div className="grid-bg absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="container-page relative">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-brand-500">{text}</p>}
        {children}
      </div>
    </section>
  )
}
