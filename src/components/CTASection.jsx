import Button from './Button.jsx'
import Reveal from './Reveal.jsx'

export default function CTASection({
  title = 'Punya ide proyek? Mari rancang denahnya bersama.',
  text = 'Ceritakan kebutuhan Anda. Kami akan membalas dalam 1 hari kerja dengan langkah selanjutnya dan konsultasi gratis.',
}) {
  return (
    <section className="container-page py-20">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-sage-500 px-8 py-16 sm:px-16">
        <div className="grid-bg-dark absolute inset-0" />
        <div className="absolute -top-20 -right-20 hidden h-72 w-72 rounded-full bg-slate-brand-700 ring-[18px] ring-sage-500 md:block" />
        <div className="absolute right-40 -bottom-40 hidden h-80 w-80 rounded-full border-[56px] border-sage-400/40 md:block" />
        <div className="relative max-w-2xl">
          <h2 className="text-3xl leading-tight font-bold text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-white/80">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="light" arrow>
              Mulai proyek
            </Button>
            <Button to="/work" variant="ghostLight">
              Lihat portofolio
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
