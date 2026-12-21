import { Link } from 'react-router'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export function ServiceCard({ service, index = 0 }) {
  return (
    <Reveal delay={index * 80}>
      <Link
        to={`/services/${service.slug}`}
        className="group relative flex h-full flex-col rounded-3xl border border-slate-brand-900/8 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-sage-300 hover:shadow-2xl hover:shadow-sage-500/10"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-50 text-sage-600 transition-colors group-hover:bg-sage-500 group-hover:text-white">
          <Icon name={service.icon} className="h-7 w-7" />
        </span>
        <h3 className="mt-6 text-xl font-bold">{service.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-brand-500">{service.short}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sage-600">
          Selengkapnya <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </Link>
    </Reveal>
  )
}

export function ProjectCard({ project, index = 0 }) {
  return (
    <Reveal delay={index * 80}>
      <Link to={`/work/${project.slug}`} className="group block">
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br ${project.color} p-8`}
        >
          <div className="grid-bg-dark absolute inset-0" />
          {/* Mock browser window */}
          <div className="absolute inset-x-8 top-12 bottom-0 translate-y-4 rounded-t-2xl bg-white/95 p-4 shadow-2xl transition-transform duration-500 group-hover:translate-y-0">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-brand-100" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-brand-100" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-brand-100" />
            </div>
            <div className="mt-4 h-3 w-1/2 rounded bg-slate-brand-100" />
            <div className="mt-2 h-3 w-1/3 rounded bg-sage-100" />
            <div className="mt-5 grid grid-cols-3 gap-2">
              <div className="h-16 rounded-lg bg-sage-50" />
              <div className="h-16 rounded-lg bg-sage-100" />
              <div className="h-16 rounded-lg bg-slate-brand-50" />
            </div>
          </div>
          <span className="absolute top-4 left-4 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {project.category}
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold transition-colors group-hover:text-sage-600">{project.title}</h3>
            <p className="mt-1 text-sm text-slate-brand-500">{project.summary}</p>
          </div>
          <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-brand-900/10 transition group-hover:border-sage-500 group-hover:bg-sage-500 group-hover:text-white">
            <Icon name="arrow" className="h-4 w-4 -rotate-45" />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

export function PostCard({ post, index = 0 }) {
  return (
    <Reveal delay={index * 80}>
      <Link
        to={`/blog/${post.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-brand-900/8 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-brand-900/5"
      >
        <div className="relative flex aspect-[16/9] items-end overflow-hidden bg-slate-brand-900 p-6">
          <div className="grid-bg-dark absolute inset-0" />
          <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-sage-500/40 blur-2xl" />
          <pre className="relative font-mono text-xs leading-relaxed text-sage-200/80">
            <code>{post.snippet || `// ${post.category}`}</code>
          </pre>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3 text-xs">
            <span className="rounded-full bg-sage-50 px-3 py-1 font-semibold text-sage-600">{post.category}</span>
            <span className="text-slate-brand-500">{post.readingTime} menit baca</span>
          </div>
          <h3 className="mt-4 text-lg leading-snug font-bold transition-colors group-hover:text-sage-600">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-brand-500">{post.excerpt}</p>
          <p className="mt-5 text-xs text-slate-brand-500">{post.dateLabel}</p>
        </div>
      </Link>
    </Reveal>
  )
}
