import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'
import { PostCard, ProjectCard, ServiceCard } from '../components/Cards.jsx'
import CTASection from '../components/CTASection.jsx'
import Icon from '../components/Icon.jsx'
import { LogoMark } from '../components/Logo.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { posts } from '../lib/posts.js'
import { projects } from '../data/projects.js'
import { services } from '../data/services.js'
import { faqs, pricing, process, reasons, site, stats, techStack, testimonials } from '../data/site.js'

function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="container-page relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <Reveal>
            <a
              href="#paket"
              className="group inline-flex flex-col gap-1 rounded-3xl border border-sage-200 bg-white/95 px-6 py-4 shadow-md shadow-sage-500/10 transition hover:-translate-y-0.5 hover:border-sage-400 hover:shadow-lg hover:shadow-sage-500/15"
            >
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-brand-600 sm:text-base">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-sage-500" />
                Jasa pembuatan website mulai dari
              </span>
              <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-3xl font-extrabold tracking-tight text-sage-600 sm:text-4xl">
                  Rp 700.000
                </span>
                <span className="text-lg font-semibold text-slate-brand-400 line-through sm:text-xl">
                  Rp 1.500.000
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-sage-50 px-2.5 py-1 text-xs font-bold text-sage-700">
                  Hemat 53%
                </span>
                <Icon
                  name="arrow"
                  className="h-5 w-5 self-center text-sage-500 transition-transform group-hover:translate-x-1"
                />
              </span>
            </a>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-[4rem]">
              Kami merancang &amp; membangun <span className="text-sage-500">produk digital</span> untuk membesarkan
              bisnis Anda.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-brand-500">
              Denah Coding adalah studio pembuatan website &amp; aplikasi mobile. Kami merancang UI/UX yang
              intuitif, membangun aplikasi andal, dan merawatnya agar tetap optimal setelah rilis.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-9 flex flex-wrap gap-3">
            <Button to="/contact" arrow>
              Mulai proyek Anda
            </Button>
            <Button to="/work" variant="outline">
              Lihat portofolio
            </Button>
          </Reveal>
          <Reveal delay={320} className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3">
              {['RK', 'AP', 'SW', 'DN'].map((i, idx) => (
                <span
                  key={i}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${
                    idx % 2 ? 'bg-slate-brand-700' : 'bg-sage-500'
                  }`}
                >
                  {i}
                </span>
              ))}
            </div>
            <p className="text-sm text-slate-brand-500">
              <span className="font-bold text-slate-brand-900">30+ klien</span> mempercayakan produknya kepada kami
            </p>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal delay={200} className="relative mx-auto aspect-square w-full max-w-lg">
          <div className="absolute inset-8 rounded-full bg-sage-100/70 blur-3xl" />
          <LogoMark className="relative h-full w-full p-14 drop-shadow-2xl" />

          <div className="animate-float absolute top-6 -left-2 w-56 rounded-2xl border border-slate-brand-900/5 bg-slate-brand-900 p-4 shadow-2xl sm:-left-8">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-400" />
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span className="h-2 w-2 rounded-full bg-sage-400" />
            </div>
            <pre className="mt-3 font-mono text-[11px] leading-relaxed text-white/80">
              <span className="text-sage-300">const</span> plan = <span className="text-amber-300">blueprint</span>
              {'({\n'}  idea, users,{'\n'}  <span className="text-sage-300">goal</span>:{' '}
              <span className="text-amber-200">'growth'</span>
              {'\n})'}
            </pre>
          </div>

          <div
            className="animate-float absolute right-0 bottom-10 flex items-center gap-3 rounded-2xl border border-slate-brand-900/5 bg-white p-4 shadow-2xl sm:-right-6"
            style={{ animationDelay: '1.5s' }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-500 text-white">
              <Icon name="check" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-brand-900">Berhasil dirilis ke produksi</p>
              <p className="text-xs text-slate-brand-500">Skor Lighthouse 98</p>
            </div>
          </div>

          <div
            className="animate-float absolute bottom-0 left-6 rounded-2xl border border-slate-brand-900/5 bg-white px-4 py-3 shadow-xl"
            style={{ animationDelay: '3s' }}
          >
            <p className="text-xs text-slate-brand-500">UI/UX</p>
            <div className="mt-1 flex gap-1">
              {['bg-sage-500', 'bg-slate-brand-700', 'bg-sage-200', 'bg-slate-brand-100'].map((c) => (
                <span key={c} className={`h-5 w-5 rounded-md ${c}`} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function TechMarquee() {
  const items = [...techStack, ...techStack]
  return (
    <section className="border-y border-slate-brand-900/5 bg-white py-8">
      <div className="container-page flex flex-col items-center gap-6 md:flex-row">
        <p className="shrink-0 text-xs font-semibold tracking-[0.2em] text-slate-brand-500 uppercase">
          Teknologi yang kami gunakan
        </p>
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex w-max gap-12">
            {items.map((t, i) => (
              <span key={i} className="text-lg font-bold whitespace-nowrap text-slate-brand-300">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="container-page py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Layanan kami"
          title="Layanan lengkap, dari sketsa awal hingga perawatan jangka panjang."
        />
        <Button to="/services" variant="outline" arrow className="shrink-0">
          Semua layanan
        </Button>
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <ServiceCard key={s.slug} service={s} index={i} />
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="paket" className="scroll-mt-24 bg-sage-50/60 py-24">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Paket & Harga"
          title="Pilih paket sesuai kebutuhan bisnis Anda"
          text="Harga transparan tanpa biaya tersembunyi. Bisa disesuaikan kembali saat sesi konsultasi gratis."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {pricing.map((pkg, i) => {
            const waText = encodeURIComponent(`Halo Denah Coding, saya tertarik dengan Paket ${pkg.name}.`)
            return (
              <Reveal
                key={pkg.name}
                delay={i * 90}
                className={`relative flex flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.featured
                    ? 'border-sage-500 bg-slate-brand-900 text-white shadow-2xl shadow-slate-brand-900/20'
                    : 'border-slate-brand-900/8 bg-white text-slate-brand-900 hover:border-sage-300 hover:shadow-xl hover:shadow-sage-500/10'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className={`text-xl font-bold ${pkg.featured ? 'text-white' : 'text-slate-brand-900'}`}>
                    {pkg.name}
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      pkg.featured ? 'bg-sage-500 text-white' : 'bg-sage-50 text-sage-600'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <p className={`mt-3 text-sm leading-relaxed ${pkg.featured ? 'text-white/70' : 'text-slate-brand-500'}`}>
                  {pkg.description}
                </p>

                <div className={`mt-6 border-b pb-6 ${pkg.featured ? 'border-white/10' : 'border-slate-brand-900/8'}`}>
                  {pkg.originalPrice ? (
                    <p
                      className={`text-sm font-medium line-through ${
                        pkg.featured ? 'text-white/45' : 'text-slate-brand-400'
                      }`}
                    >
                      {pkg.originalPrice}
                    </p>
                  ) : (
                    <p className={`text-sm font-medium ${pkg.featured ? 'text-white/60' : 'text-slate-brand-500'}`}>
                      Estimasi fleksibel
                    </p>
                  )}
                  <p className={`mt-1 text-3xl font-extrabold sm:text-4xl ${pkg.featured ? 'text-white' : 'text-slate-brand-900'}`}>
                    {pkg.price}
                  </p>
                  <p className={`mt-2 text-xs ${pkg.featured ? 'text-sage-300' : 'text-sage-600'}`}>{pkg.note}</p>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-3 text-sm ${
                        pkg.featured ? 'text-white/85' : 'text-slate-brand-700'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          pkg.featured ? 'bg-sage-500 text-white' : 'bg-sage-100 text-sage-600'
                        }`}
                      >
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>

                <Button
                  href={`${site.whatsapp}?text=${waText}`}
                  variant={pkg.featured ? 'primary' : 'dark'}
                  arrow
                  className="mt-8 w-full"
                >
                  {pkg.cta}
                </Button>
              </Reveal>
            )
          })}
        </div>

        <p className="mt-8 text-center text-xs text-slate-brand-500">
          *Biaya perpanjangan domain &amp; hosting disesuaikan dengan provider pilihan Anda.
        </p>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-slate-brand-900 py-24">
      <div className="grid-bg-dark absolute inset-0" />
      <div className="absolute -right-40 -bottom-40 h-[28rem] w-[28rem] rounded-full border-[80px] border-sage-500/20" />
      <div className="container-page relative grid gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            light
            eyebrow="Mengapa Denah Coding"
            title="Setiap produk hebat dimulai dari rencana yang matang."
            text="Layaknya seorang arsitek, kami tidak pernah mulai membangun tanpa denah yang jelas. Itulah cara kami bekerja tepat waktu, tepat biaya, dan tepat sasaran."
          />
          <div className="mt-12 grid grid-cols-2 gap-6">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-3xl font-extrabold text-white sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-sm text-white/60">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          {reasons.map((r, i) => (
            <Reveal
              key={r.title}
              delay={i * 80}
              className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:bg-white/[0.06]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-500 text-white">
                <Icon name="check" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">{r.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/60">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const nodePositions = [
  'left-1/2 top-[12%] -translate-x-1/2 -translate-y-1/2',
  'left-[86.1%] top-[38.3%] -translate-x-1/2 -translate-y-1/2',
  'left-[72.3%] top-[80.7%] -translate-x-1/2 -translate-y-1/2',
  'left-[27.7%] top-[80.7%] -translate-x-1/2 -translate-y-1/2',
  'left-[13.9%] top-[38.3%] -translate-x-1/2 -translate-y-1/2',
]

const cycleArcs = [
  'M 257 59 A 152 152 0 0 1 320 106',
  'M 352 211 A 152 152 0 0 1 326 285',
  'M 237 347 A 152 152 0 0 1 163 347',
  'M 74 285 A 152 152 0 0 1 48 211',
  'M 80 106 A 152 152 0 0 1 143 59',
]

function Process() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setTimeout(() => {
      setActive((prev) => (prev + 1) % process.length)
    }, 5000)
    return () => clearTimeout(id)
  }, [active])

  const current = process[active]

  return (
    <section className="container-page py-24">
      <SectionHeading
        align="center"
        eyebrow="Cara kerja kami"
        title="Proses yang simpel dan transparan"
        text="Lima fase jelas agar Anda selalu tahu perkembangan proyek Anda."
      />

      <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Circular Cycle Diagram */}
        <Reveal className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[440px] lg:col-span-6">
          {/* Dashed circle path with clockwise arrows */}
          <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
            <defs>
              <marker
                id="cycle-arrow"
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#7a9a84" />
              </marker>
            </defs>
            {/* 5 dashed arcs between the 5 nodes */}
            {cycleArcs.map((d, i) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke={active === i ? '#5c7865' : '#9aa6ae'}
                strokeWidth={active === i ? '2' : '1.5'}
                strokeDasharray="4 4"
                markerEnd="url(#cycle-arrow)"
                className="transition-colors duration-500"
              />
            ))}
          </svg>

          {/* Center Logo Ring */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex h-36 w-36 items-center justify-center rounded-full bg-slate-brand-50/90 shadow-inner sm:h-48 sm:w-48">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-sm sm:h-32 sm:w-32">
                <LogoMark className="h-12 w-12 sm:h-16 sm:w-16" />
              </div>
            </div>
          </div>

          {/* Step Node Buttons */}
          {process.map((p, i) => {
            const isActive = active === i
            return (
              <button
                key={p.step}
                type="button"
                onClick={() => setActive(i)}
                className={`absolute ${nodePositions[i]} flex min-w-[96px] cursor-pointer flex-col items-center rounded-xl border px-3 py-2 text-center transition-all duration-300 sm:min-w-[126px] sm:px-5 sm:py-3 ${
                  isActive
                    ? 'scale-105 border-sage-400 bg-white shadow-lg shadow-sage-500/25 ring-2 ring-sage-200/70'
                    : 'border-slate-brand-900/10 bg-white/95 shadow-sm hover:border-sage-300'
                }`}
              >
                <span
                  className={`text-xs font-bold transition-colors sm:text-sm ${
                    isActive ? 'text-sage-600' : 'text-slate-brand-900'
                  }`}
                >
                  {p.step}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold whitespace-nowrap text-slate-brand-800 sm:text-xs">
                  {p.title}
                </span>
              </button>
            )
          })}
        </Reveal>

        {/* Right: Sliding Detail Panel */}
        <div className="lg:col-span-6">
          <div
            key={current.step}
            className="min-h-[260px]"
            style={{ animation: 'slideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <span className="inline-flex items-center rounded-full bg-sage-50 px-3 py-1 text-xs font-bold text-sage-600">
              Fase {current.step}
            </span>
            <h3 className="mt-4 text-3xl leading-tight font-bold text-slate-brand-900 sm:text-4xl">
              {current.title}
            </h3>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-brand-500">
              {current.text}
            </p>

            {current.activities?.length > 0 && (
              <div className="mt-8">
                <p className="text-sm font-bold text-slate-brand-900">Aktivitas Utama</p>
                <ul className="mt-4 space-y-3">
                  {current.activities.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-brand-600 sm:text-base">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-brand-700 text-white">
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Pagination Dots */}
          <div className="mt-10 flex items-center gap-2.5">
            {process.map((p, i) => {
              const isActive = active === i
              return (
                <button
                  key={p.step}
                  type="button"
                  aria-label={`Tampilkan fase ${p.step}: ${p.title}`}
                  onClick={() => setActive(i)}
                  className={`relative h-2.5 cursor-pointer overflow-hidden rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-10 bg-sage-200'
                      : 'w-2.5 bg-sage-200 hover:bg-sage-300'
                  }`}
                >
                  {isActive && (
                    <span
                      key={active}
                      className="absolute inset-0 origin-left rounded-full bg-sage-500"
                      style={{ animation: 'progressBar 5s linear forwards' }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="bg-sage-50/60 py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Portofolio pilihan" title="Produk yang kami banggakan" />
          <Button to="/work" variant="outline" arrow className="shrink-0">
            Semua proyek
          </Button>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {projects.slice(0, 4).map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="container-page py-24">
      <SectionHeading align="center" eyebrow="Testimoni" title="Kata klien kami" />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal
            key={t.name}
            delay={i * 100}
            className="flex flex-col rounded-3xl border border-slate-brand-900/8 bg-white p-8"
          >
            <span className="font-serif text-6xl leading-none text-sage-300">“</span>
            <p className="mt-2 flex-1 leading-relaxed text-slate-brand-700">{t.quote}</p>
            <div className="mt-8 flex items-center gap-3 border-t border-slate-brand-900/5 pt-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-brand-700 text-sm font-bold text-white">
                {t.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </span>
              <div>
                <p className="font-bold text-slate-brand-900">{t.name}</p>
                <p className="text-xs text-slate-brand-500">{t.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function LatestPosts() {
  if (!posts.length) return null
  return (
    <section className="bg-sage-50/60 py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Belajar bersama kami"
            title="Tutorial coding & insight gratis"
            text="Kami membagikan hal yang kami pelajari saat membangun produk nyata: tutorial, praktik terbaik, dan catatan teknis."
          />
          <Button to="/blog" variant="outline" arrow className="shrink-0">
            Kunjungi blog
          </Button>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => (
            <PostCard key={p.slug} post={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="container-page grid gap-12 py-24 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <SectionHeading
          eyebrow="FAQ"
          title="Ada pertanyaan? Ini jawabannya."
          text="Belum menemukan yang Anda cari? Hubungi kami dan kami balas dalam 1 hari kerja."
        />
      </div>
      <div className="divide-y divide-slate-brand-900/8 lg:col-span-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="py-5">
            <button
              onClick={() => setOpen(open === i ? -1 : i)}
              className="flex w-full items-center justify-between gap-6 text-left"
              aria-expanded={open === i}
            >
              <span className="text-lg font-semibold text-slate-brand-900">{f.q}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                  open === i ? 'rotate-45 border-sage-500 bg-sage-500 text-white' : 'border-slate-brand-900/15'
                }`}
              >
                <Icon name="plus" className="h-4 w-4" />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ${open === i ? 'mt-3 grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <p className="overflow-hidden leading-relaxed text-slate-brand-500">{f.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <Services />
      <Pricing />
      <WhyUs />
      <Process />
      <Work />
      <Testimonials />
      <LatestPosts />
      <Faq />
      <CTASection />
    </>
  )
}
