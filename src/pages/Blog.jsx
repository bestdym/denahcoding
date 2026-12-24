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
        title="Tutorial dan catatan coding."
        text="Kami tulis dari hal yang kami temui saat mengerjakan proyek. Semuanya gratis."
      >
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  category === c
                    ? 'bg-ink-900 text-white'
                    : 'border border-ink-900/10 bg-white text-ink-700 hover:border-brand-400'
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
            className="w-full rounded-full border border-ink-900/10 bg-white px-5 py-2.5 text-sm outline-none focus:border-brand-500 md:w-72"
          />
        </div>
      </PageHeader>

      <section className="container-page py-20">
        {list.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-ink-500">Artikel tidak ditemukan.</p>
        )}
      </section>
    </>
  )
}
