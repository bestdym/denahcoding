import { useState } from 'react'
import { ProjectCard } from '../components/Cards.jsx'
import CTASection from '../components/CTASection.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { projects } from '../data/projects.js'

const filters = ['Semua', ...new Set(projects.map((p) => p.category))]

export default function Work() {
  const [active, setActive] = useState('Semua')
  const list = active === 'Semua' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      <PageHeader
        title="Proyek yang pernah kami kerjakan."
        text="Buka salah satu untuk melihat masalah awalnya, solusinya, dan hasilnya."
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                active === f
                  ? 'bg-ink-900 text-white'
                  : 'border border-ink-900/10 bg-white text-ink-700 hover:border-brand-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </PageHeader>
      <section className="container-page py-20">
        <div className="grid gap-12 md:grid-cols-2">
          {list.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <CTASection />
    </>
  )
}
