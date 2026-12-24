import { Link } from 'react-router'
import ProjectCover from './ProjectCover.jsx'
import Reveal from './Reveal.jsx'
import ServiceArt from './ServiceArt.jsx'

export function ServiceCard({ service }) {
  return (
    <Reveal>
      <Link
        to={`/services/${service.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-900/10 transition-colors hover:border-brand-500"
      >
        <ServiceArt slug={service.slug} />
        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <h3 className="text-2xl font-bold">{service.title}</h3>
          <p className="mt-2 flex-1 leading-relaxed text-ink-500">{service.short}</p>
          <span className="mt-5 text-sm font-semibold text-brand-600 group-hover:underline">Lihat detail</span>
        </div>
      </Link>
    </Reveal>
  )
}

export function ProjectCard({ project }) {
  return (
    <Reveal>
      <Link to={`/work/${project.slug}`} className="group block">
        <ProjectCover project={project} className="aspect-[16/10]" />
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-bold transition-colors group-hover:text-brand-600">{project.title}</h3>
          <span className="shrink-0 text-sm text-ink-500">
            {project.category}, {project.year}
          </span>
        </div>
        <p className="mt-1.5 leading-relaxed text-ink-500">{project.summary}</p>
      </Link>
    </Reveal>
  )
}

export function PostCard({ post }) {
  return (
    <Reveal>
      <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col">
        <pre className="flex aspect-[16/9] items-end overflow-hidden rounded-2xl bg-brand-900 p-5 font-mono text-xs leading-relaxed text-brand-100">
          <code>{post.snippet || `// ${post.category}`}</code>
        </pre>
        <p className="mt-4 text-sm text-ink-500">
          {post.category}, {post.readingTime} menit baca
        </p>
        <h3 className="mt-2 text-lg leading-snug font-bold transition-colors group-hover:text-brand-600">{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-500">{post.excerpt}</p>
      </Link>
    </Reveal>
  )
}
