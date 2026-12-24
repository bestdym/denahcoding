# Denah Coding

Company website + blog for **Denah Coding** — web & mobile app development, UI/UX design, and maintenance.

## Stack

- Vite + React 19, React Router, Zustand
- Tailwind CSS v4 (+ typography plugin)
- MDX for blog articles (with syntax highlighting)

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run lint     # oxlint
```

## Structure

```
src/
  components/   shared UI (Navbar, Footer, Logo, Cards, Button, ...)
  layouts/      MainLayout (navbar + footer)
  pages/        Home, Services, ServiceDetail, Work, ProjectDetail, About, Blog, BlogPost, Contact
  data/         site.js, services.js, projects.js  ← edit company content here
  content/blog/ *.mdx articles                      ← write tutorials here
  lib/posts.js  loads MDX articles
  store/        Zustand stores
```

## Writing an article

Create `src/content/blog/my-article.mdx`:

```mdx
---
title: 'My Article'
excerpt: 'Short summary.'
date: '2026-12-20'
category: 'JavaScript'
readingTime: 5
snippet: "console.log('hi')"
tags: ['js']
---

Content in **Markdown**, with code blocks and <Callout type="tip">callouts</Callout>.
```

It appears automatically at `/blog/my-article`. Add `draft: true` to hide it.

## Brand colors

- Logo: `#5C7865` dan `#3B4852` (tetap, jangan ikut warna UI)
- Hijau `#0B8048` (`brand-500`)
- Tinta `#121A16` (`ink-900`)
- Aksen kuning `#FFCB3D` (`sun`)
