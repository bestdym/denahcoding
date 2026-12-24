import { MDXProvider } from '@mdx-js/react'
import { Link, useParams } from 'react-router'
import { PostCard } from '../components/Cards.jsx'
import Icon from '../components/Icon.jsx'
import { LogoMark } from '../components/Logo.jsx'
import { getPost, posts } from '../lib/posts.js'
import NotFound from './NotFound.jsx'

// Custom components available inside every .mdx article
function Callout({ type = 'tip', children }) {
  const styles = {
    tip: 'border-brand-400 bg-brand-50',
    warning: 'border-amber-400 bg-amber-50',
    note: 'border-ink-300 bg-ink-50',
  }
  return <div className={`not-prose my-6 rounded-r-xl border-l-4 p-5 text-[0.95rem] ${styles[type]}`}>{children}</div>
}

const mdxComponents = { Callout }

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />

  const Content = post.Component

  const related = posts.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-brand-900 pt-36 pb-20">
          <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-300">
              <Icon name="arrow" className="h-4 w-4 rotate-180" /> Semua artikel
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
              <span className="rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
                {post.category}
              </span>
              <span className="text-white/60">{post.dateLabel}</span>
              <span className="text-white/30">•</span>
              <span className="text-white/60">{post.readingTime} menit baca</span>
            </div>
            <h1 className="mt-5 text-3xl leading-tight font-bold text-white sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg text-white/70">{post.excerpt}</p>
            <div className="mt-8 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                <LogoMark className="h-7 w-7" />
              </span>
              <div>
                <p className="font-semibold text-white">{post.author || 'Tim Denah Coding'}</p>
                <p className="text-xs text-white/50">Denah Coding</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
          <div className="prose prose-lg max-w-none prose-slate prose-headings:font-bold prose-headings:text-ink-900 prose-a:text-brand-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-ink-900">
            <MDXProvider components={mdxComponents}>
              <Content components={mdxComponents} />
            </MDXProvider>
          </div>

          {post.tags?.length > 0 && (
            <div className="mt-12 flex flex-wrap gap-2 border-t border-ink-900/8 pt-8">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-brand-50/60 py-20">
          <div className="container-page">
            <h2 className="text-3xl font-bold">Lanjut belajar</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
