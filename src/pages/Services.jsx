import { ServiceCard } from '../components/Cards.jsx'
import CTASection from '../components/CTASection.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { services } from '../data/services.js'
import { process } from '../data/site.js'

export default function Services() {
  return (
    <>
      <PageHeader
        align="center"
        eyebrow="Layanan"
        title="Semua yang Anda butuhkan untuk meluncurkan produk digital."
        text="Satu tim untuk strategi, desain, pengembangan, dan maintenance agar tidak ada detail yang terlewat."
      />
      <section className="container-page py-24">
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>
      <section className="relative overflow-hidden bg-slate-brand-900 py-24">
        <div className="grid-bg-dark absolute inset-0" />
        <div className="absolute -right-40 -bottom-40 h-[28rem] w-[28rem] rounded-full border-[80px] border-sage-500/20" />
        <div className="container-page relative">
          <SectionHeading light eyebrow="Proses kami" title="Dari denah menuju peluncuran dan pengembangan" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 80} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="text-sm font-bold text-sage-300">{p.step}</span>
                <h3 className="mt-3 text-xl font-bold text-white">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}
