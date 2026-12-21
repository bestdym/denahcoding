// Blog posts live in src/content/blog/*.mdx
// Each file exports `frontmatter` (via remark-mdx-frontmatter) and a default MDX component.
// To add an article: create a new .mdx file in src/content/blog/ and it appears automatically.

const modules = import.meta.glob('../content/blog/*.mdx', { eager: true })

const slugFromPath = (path) => path.split('/').pop().replace(/\.mdx$/, '')

const formatDate = (date) =>
  new Date(date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })

export const posts = Object.entries(modules)
  .map(([path, mod]) => ({
    slug: slugFromPath(path),
    ...mod.frontmatter,
    dateLabel: formatDate(mod.frontmatter.date),
    Component: mod.default,
  }))
  .filter((p) => !p.draft)
  .sort((a, b) => new Date(b.date) - new Date(a.date))

export const categories = ['Semua', ...new Set(posts.map((p) => p.category))]

export const getPost = (slug) => posts.find((p) => p.slug === slug)
