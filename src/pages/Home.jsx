import { useState } from 'react'
import { Link } from 'react-router'
import BlueprintSlider from '../components/BlueprintSlider.jsx'
import Button from '../components/Button.jsx'
import { PostCard, ProjectCard } from '../components/Cards.jsx'
import CTASection from '../components/CTASection.jsx'
import FloorPlan from '../components/FloorPlan.jsx'
import Icon from '../components/Icon.jsx'
import ProcessSteps from '../components/ProcessSteps.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceArt from '../components/ServiceArt.jsx'
import TechMarquee from '../components/TechMarquee.jsx'
import { posts } from '../lib/posts.js'
import { projects } from '../data/projects.js'
import { services } from '../data/services.js'
import { faqs, pricing, reasons, stats, testimonials, waLink } from '../data/site.js'

function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40">
      {/* Latar hijau berhenti di tengah slider, jadi slidernya menumpang di dua warna */}
      <div className="absolute inset-x-0 top-0 bottom-[280px] overflow-hidden bg-brand-800 sm:bottom-[340px]">
        <FloorPlan className="absolute inset-0 h-full w-full" />
      </div>
      <div className="container-page relative">
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <h1 className="text-[2.6rem] leading-[1.28] font-bold tracking-[-0.035em] text-white sm:text-6xl sm:leading-[1.25] lg:text-7xl lg:leading-[1.28]">
            Website yang <br />
            <span className="word-plan">
              dirancang
              <i />
              <i />
              <i />
              <i />
            </span>{' '}
            dulu, <br />
            baru <span className="word-built">dibangun.</span>
          </h1>
          <div>
            <p className="max-w-lg text-lg leading-relaxed text-white/85">
              Kami membuat website dan aplikasi untuk usaha Anda. Rancangannya Anda lihat dan setujui dulu, setelah itu
              baru kami mulai coding.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button href={waLink('Halo Denah Coding, saya ingin konsultasi gratis.')} variant="light">
                Konsultasi gratis
              </Button>
              <Button to="/#paket" variant="ghostLight">
                Harga mulai {pricing[0].price}
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-12 lg:mt-16">
          <BlueprintSlider />
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="paket" className="scroll-mt-16 border-t border-ink-100 bg-ink-50 py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          title="Harganya jelas sejak awal"
          text="Pilih yang paling mendekati kebutuhan Anda. Isinya masih bisa disesuaikan saat konsultasi."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pricing.map((pkg) => {
            const f = pkg.featured
            return (
              <div
                key={pkg.name}
                className={`flex flex-col rounded-2xl p-7 sm:p-8 ${
                  f ? 'bg-brand-800 text-white' : 'border border-ink-900/10 bg-white text-ink-900'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className={`text-xl font-bold ${f ? 'text-white' : ''}`}>{pkg.name}</h3>
                  {f && (
                    <span className="rounded-md bg-sun px-2.5 py-1 text-xs font-semibold text-ink-900">{pkg.badge}</span>
                  )}
                </div>
                <p className={`mt-2 text-sm leading-relaxed ${f ? 'text-white/75' : 'text-ink-500'}`}>
                  {pkg.description}
                </p>
                <p className={`mt-6 min-h-5 text-sm font-medium ${f ? 'text-white/75' : 'text-ink-500'}`}>
                  {pkg.pricePrefix}
                </p>
                <p
                  className={`mt-1 font-bold tracking-tight ${
                    pkg.pricePrefix
                      ? 'text-4xl lg:text-3xl xl:text-4xl'
                      : 'text-3xl leading-10 lg:text-2xl lg:leading-9 xl:text-3xl xl:leading-10'
                  }`}
                >
                  {pkg.price}
                </p>
                <p className={`mt-2 text-sm ${f ? 'text-white/75' : 'text-ink-500'}`}>{pkg.note}</p>
                <ul className={`mt-7 flex-1 space-y-3 border-t pt-7 ${f ? 'border-white/15' : 'border-ink-900/10'}`}>
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm leading-relaxed">
                      <Icon name="check" className={`mt-0.5 h-4 w-4 shrink-0 ${f ? 'text-sun' : 'text-brand-500'}`} />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Button
                  href={waLink(`Halo Denah Coding, saya tertarik dengan Paket ${pkg.name}.`)}
                  variant={f ? 'light' : 'outline'}
                  className="mt-8 w-full"
                >
                  {pkg.cta}
                </Button>
              </div>
            )
          })}
        </div>
        <p className="mt-6 text-sm text-ink-500">
          *Biaya perpanjangan domain dan hosting mengikuti provider yang Anda pilih.
        </p>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="container-page py-20 lg:py-24">
      <SectionHeading
        title="Yang bisa kami kerjakan"
        text="Ambil satu layanan saja, atau serahkan semuanya dari desain sampai perawatan."
      />
      <ul className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
        {services.map((s, i) => (
          <li key={s.slug}>
            <Link
              to={`/services/${s.slug}`}
              className="group grid items-center gap-x-16 gap-y-6 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-500 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-0"
            >
              {/* Baris genap: gambar pindah ke kanan. Di HP gambar selalu di atas. */}
              <Reveal className={`lg:col-span-7 ${i % 2 ? 'md:order-2 lg:col-start-6' : ''}`}>
                <ServiceArt slug={s.slug} className="rounded-2xl" />
              </Reveal>
              <div className={i % 2 ? 'md:order-1 lg:col-span-4 lg:col-start-1 lg:row-start-1' : 'lg:col-span-4 lg:col-start-9'}>
                <h3 className="text-2xl font-bold transition-colors group-hover:text-brand-600 sm:text-3xl">{s.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink-500">{s.short}</p>
                <ul className="mt-5 space-y-2.5">
                  {s.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-start gap-3 text-ink-800">
                      <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-brand-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-600">
                  Lihat detail
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <TechMarquee className="mt-20 lg:mt-24" />
    </section>
  )
}

function Work() {
  return (
    <section className="border-t border-ink-100 py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading title="Beberapa proyek kami" />
          <Button to="/work" variant="outline" className="shrink-0 self-start sm:self-auto">
            Semua proyek
          </Button>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {projects.slice(0, 4).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="bg-brand-900 py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading light title="Kenapa kami mulai dari denah" text="Mengubah gambar jauh lebih murah daripada membongkar kode. Karena itu semua keputusan besar kami selesaikan di rancangan." />
        <div className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title}>
              <h3 className="text-lg font-bold text-white">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-white/75">{r.text}</p>
            </div>
          ))}
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-8 border-t border-white/15 pt-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm text-white/75">{s.label}</dt>
              <dd className="text-3xl font-bold text-white">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="container-page py-20 lg:py-24">
      <SectionHeading title="Kata klien" />
      <div className="mt-10 grid gap-10 md:grid-cols-3">
        {testimonials.map((t) => (
          <Reveal key={t.name} className="flex flex-col border-t-2 border-brand-500 pt-6">
            <blockquote className="flex-1 text-lg leading-relaxed text-ink-800">“{t.quote}”</blockquote>
            <p className="mt-6 font-semibold text-ink-900">{t.name}</p>
            <p className="text-sm text-ink-500">{t.role}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function LatestPosts() {
  if (!posts.length) return null
  return (
    <section className="border-t border-ink-100 py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading title="Catatan dari meja kerja" text="Tutorial dan tips coding yang kami tulis sambil mengerjakan proyek." />
          <Button to="/blog" variant="outline" className="shrink-0 self-start sm:self-auto">
            Semua artikel
          </Button>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="border-t border-ink-100 py-20 lg:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <SectionHeading title="Yang sering ditanyakan" text="Pertanyaan Anda belum ada di sini? Tanyakan langsung lewat WhatsApp." />
        <div className="divide-y divide-ink-900/15 border-y border-ink-900/15">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-ink-900"
                  >
                    {f.q}
                    <Icon
                      name="plus"
                      className={`h-5 w-5 shrink-0 text-brand-600 transition-transform ${isOpen ? 'rotate-45' : ''}`}
                    />
                  </button>
                </h3>
                <p id={`faq-${i}`} hidden={!isOpen} className="max-w-2xl pb-6 leading-relaxed text-ink-500">
                  {f.a}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Pricing />
      <Services />
      <ProcessSteps />
      <Work />
      <WhyUs />
      <Testimonials />
      <LatestPosts />
      <Faq />
      <CTASection />
    </>
  )
}
