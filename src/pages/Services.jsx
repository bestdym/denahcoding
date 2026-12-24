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
        title="Website, aplikasi, desain, dan perawatannya."
        text="Ambil satu layanan saja atau serahkan semuanya. Tim yang mengerjakan tetap sama."
      />
      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </div>
      </section>
      <section className="relative overflow-hidden bg-brand-900 py-20">
        <div className="container-page relative">
          <SectionHeading light title="Tahap pengerjaannya" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 80} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <span className="text-sm font-bold text-brand-300">{p.step}</span>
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
