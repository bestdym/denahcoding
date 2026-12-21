import { Link, useParams } from 'react-router'
import { ProjectCard } from '../components/Cards.jsx'
import CTASection from '../components/CTASection.jsx'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import { getProject, projects } from '../data/projects.js'
import NotFound from './NotFound.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const more = projects.filter((p) => p.slug !== slug).slice(0, 2)
  const meta = [
    ['Klien', project.client],
    ['Kategori', project.category],
    ['Tahun', project.year],
  ]

  return (
    <>
      <section className="pt-32">
        <div className="container-page">
          <Link to="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-sage-600">
            <Icon name="arrow" className="h-4 w-4 rotate-180" /> Kembali ke portofolio
          </Link>
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold sm:text-5xl lg:text-6xl">{project.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-brand-500">{project.summary}</p>
          <div className="mt-10 flex flex-wrap gap-10 border-y border-slate-brand-900/8 py-6">
            {meta.map(([k, v]) => (
              <div key={k}>
                <p className="text-xs tracking-widest text-slate-brand-500 uppercase">{k}</p>
                <p className="mt-1 font-semibold text-slate-brand-900">{v}</p>
              </div>
            ))}
            <div>
              <p className="text-xs tracking-widest text-slate-brand-500 uppercase">Stack</p>
              <p className="mt-1 font-semibold text-slate-brand-900">{project.tags.join(' · ')}</p>
            </div>
          </div>
        </div>
        <div className="container-page mt-12">
          <div
            className={`relative aspect-[16/8] overflow-hidden rounded-[2rem] bg-gradient-to-br ${project.color}`}
          >
            <div className="grid-bg-dark absolute inset-0" />
            <div className="absolute inset-x-[10%] top-[14%] bottom-0 rounded-t-3xl bg-white/95 p-6 shadow-2xl">
              <div className="h-4 w-1/3 rounded bg-slate-brand-100" />
              <div className="mt-3 h-4 w-1/4 rounded bg-sage-100" />
              <div className="mt-8 grid grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className={`h-28 rounded-xl ${i % 2 ? 'bg-sage-50' : 'bg-slate-brand-50'}`} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page grid gap-12 py-24 md:grid-cols-3">
        <Reveal>
          <h2 className="text-2xl font-bold">Tantangan</h2>
          <p className="mt-4 leading-relaxed text-slate-brand-500">{project.challenge}</p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-2xl font-bold">Solusi kami</h2>
          <p className="mt-4 leading-relaxed text-slate-brand-500">{project.solution}</p>
        </Reveal>
        <Reveal delay={200} className="rounded-3xl bg-sage-500 p-8 text-white">
          <h2 className="text-2xl font-bold text-white">Hasil</h2>
          <ul className="mt-4 space-y-3">
            {project.results.map((r) => (
              <li key={r} className="flex items-center gap-3 font-semibold">
                <Icon name="check" className="h-5 w-5 shrink-0" /> {r}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="bg-sage-50/60 py-24">
        <div className="container-page">
          <h2 className="text-3xl font-bold">Proyek lainnya</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {more.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}
