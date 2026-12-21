import { useMemo, useState } from 'react'
import { PostCard } from '../components/Cards.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { categories, posts } from '../lib/posts.js'

export default function Blog() {
  const [category, setCategory] = useState('Semua')
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter(
      (p) =>
        (category === 'Semua' || p.category === category) &&
        (!q || p.title.toLowerCase().includes(q) || p.excerpt?.toLowerCase().includes(q)),
    )
  }, [category, query])

  return (
    <>
      <PageHeader
        eyebrow="Blog & tutorial"
        title="Belajar coding dengan cara yang praktis."
        text="Tutorial, tips, dan pengalaman dari membangun produk web dan mobile nyata. Gratis selamanya."
      >
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  category === c
                    ? 'bg-slate-brand-900 text-white'
                    : 'border border-slate-brand-900/10 bg-white text-slate-brand-700 hover:border-sage-400'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari artikel…"
            className="w-full rounded-full border border-slate-brand-900/10 bg-white px-5 py-2.5 text-sm outline-none focus:border-sage-500 md:w-72"
          />
        </div>
      </PageHeader>

      <section className="container-page py-20">
        {list.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => (
              <PostCard key={p.slug} post={p} index={i % 3} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-slate-brand-500">Artikel tidak ditemukan.</p>
        )}
      </section>
    </>
  )
}
