import { Link, useParams } from 'react-router'
import Button from '../components/Button.jsx'
import CTASection from '../components/CTASection.jsx'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { getService, services } from '../data/services.js'
import NotFound from './NotFound.jsx'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <NotFound />

  const others = services.filter((s) => s.slug !== slug)

  return (
    <>
      <PageHeader eyebrow="Layanan" title={service.title} text={service.short}>
        <div className="mt-8">
          <Button to="/contact" arrow>
            Diskusikan proyek Anda
          </Button>
        </div>
      </PageHeader>

      <section className="container-page grid gap-16 py-24 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-3xl">Ringkasan</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-brand-500">{service.description}</p>
          </Reveal>
          <Reveal className="mt-12">
            <h2 className="text-2xl font-bold sm:text-3xl">Yang Anda dapatkan</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl border border-slate-brand-900/8 p-5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sage-600">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-slate-brand-800">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <aside className="space-y-6">
          <Reveal className="rounded-3xl bg-slate-brand-900 p-8 text-white">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-500">
              <Icon name={service.icon} className="h-7 w-7" />
            </span>
            <h3 className="mt-6 text-lg font-bold text-white">Tools &amp; teknologi</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.stack.map((t) => (
                <span key={t} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal className="rounded-3xl border border-slate-brand-900/8 p-8">
            <h3 className="text-lg font-bold">Layanan lainnya</h3>
            <ul className="mt-4 space-y-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    to={`/services/${o.slug}`}
                    className="group flex items-center justify-between text-slate-brand-700 hover:text-sage-600"
                  >
                    {o.title}
                    <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </section>
      <CTASection />
    </>
  )
}
