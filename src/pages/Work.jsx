import { useState } from 'react'
import { ProjectCard } from '../components/Cards.jsx'
import CTASection from '../components/CTASection.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { projects } from '../data/projects.js'

const filters = ['All', ...new Set(projects.map((p) => p.category))]

export default function Work() {
  const [active, setActive] = useState('All')
  const list = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="Real products, real results."
        text="A selection of websites, apps, and design systems we’ve planned, built, and maintained for our clients."
      >
        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                active === f
                  ? 'bg-slate-brand-900 text-white'
                  : 'border border-slate-brand-900/10 bg-white text-slate-brand-700 hover:border-sage-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </PageHeader>
      <section className="container-page py-20">
        <div className="grid gap-12 md:grid-cols-2">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>
      <CTASection />
    </>
  )
}
