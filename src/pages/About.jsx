import CTASection from '../components/CTASection.jsx'
import { LogoMark } from '../components/Logo.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { stats } from '../data/site.js'

const values = [
  {
    title: 'Plan before you build',
    text: 'Clear blueprints reduce risk, cost, and rework. Every line of code has a reason.',
  },
  {
    title: 'Craft over shortcuts',
    text: 'We care about details — accessible UI, clean code, and products that age well.',
  },
  {
    title: 'Share the knowledge',
    text: 'We publish tutorials and lessons learned so more people can build great software.',
  },
  {
    title: 'Partners, not vendors',
    text: 'Your success is our success. We stay involved long after the launch day.',
  },
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="We’re the architects of your digital product."
        text="Denah Coding was founded on a simple idea: software should be planned like a building — with a clear floor plan (denah) before a single brick is laid."
      />

      <section className="container-page grid items-center gap-16 py-24 lg:grid-cols-2">
        <Reveal className="relative mx-auto aspect-square w-full max-w-md rounded-[2.5rem] bg-sage-50 p-16">
          <div className="grid-bg absolute inset-0 rounded-[2.5rem]" />
          <LogoMark className="relative h-full w-full" />
        </Reveal>
        <div>
          <SectionHeading eyebrow="Our story" title="Blueprint. Build. Share." />
          <Reveal className="mt-6 space-y-4 text-lg leading-relaxed text-slate-brand-500">
            <p>
              We started as a small group of developers and designers who were tired of seeing projects fail
              because of poor planning — unclear scope, mismatched designs, and code nobody could maintain.
            </p>
            <p>
              Today we help startups, SMEs, and enterprises plan, design, build, and maintain websites and mobile
              apps. Our logo says it all: the open shape is the plan, the solid circle is the product we deliver.
            </p>
            <p>
              Beyond client work, we run a learning blog where we share coding tutorials and real-world lessons —
              because good knowledge, like good code, should be open.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-brand-900 py-20">
        <div className="container-page grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="text-center">
              <p className="text-4xl font-extrabold text-white sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-white/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-page py-24">
        <SectionHeading align="center" eyebrow="Our values" title="What drives us" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 80} className="rounded-3xl border border-slate-brand-900/8 p-8">
              <span className="text-4xl font-extrabold text-sage-200">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-bold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-brand-500">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  )
}
