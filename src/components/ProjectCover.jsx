// Isi `image` pada data proyek (mis. '/projects/napnap.webp') untuk menampilkan screenshot asli.
export default function ProjectCover({ project, className = '' }) {
  if (project.image)
    return (
      <img
        src={project.image}
        alt={`Tampilan ${project.title}`}
        loading="lazy"
        className={`w-full rounded-2xl border border-ink-900/10 object-cover object-top ${className}`}
      />
    )
  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-end overflow-hidden rounded-2xl p-6 sm:p-8 ${project.color} ${className}`}
    >
      <span className="text-4xl leading-none font-bold tracking-tight sm:text-5xl">{project.title}</span>
    </div>
  )
}
