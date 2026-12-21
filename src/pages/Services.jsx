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
        eyebrow="Services"
        title="Everything you need to launch and grow a digital product."
        text="One team for strategy, design, development, and maintenance, so nothing gets lost between handoffs."
      />
      <section className="container-page py-24">
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>
      <section className="bg-slate-brand-900 py-24">
        <div className="container-page">
          <SectionHeading light eyebrow="Our process" title="From blueprint to launch and beyond" />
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
