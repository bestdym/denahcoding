import { useEffect, useRef, useState } from 'react'
import { process } from '../data/site.js'
import ProcessArt from './ProcessArt.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function ProcessSteps() {
  const [active, setActive] = useState(0)
  const list = useRef(null)

  // Tahap aktif adalah yang melewati garis tengah layar.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActive(Number(hit.target.dataset.index))
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const li of list.current.children) observer.observe(li)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="border-t border-ink-100 py-20 lg:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <SectionHeading
            title="Dari obrolan pertama sampai website online"
            text="Ada lima tahap. Di tiap tahap Anda tahu apa yang sedang dikerjakan dan apa yang perlu disetujui."
          />
          <Reveal className="mt-8 hidden lg:block">
            <ProcessArt index={active} />
          </Reveal>
        </div>
        <ol ref={list}>
          {process.map((p, i) => (
            <li key={p.step} data-index={i} className="relative flex gap-5 pb-12 last:pb-0 sm:gap-7 lg:pb-28 lg:last:pb-16">
              {i < process.length - 1 && (
                <span className="absolute top-11 bottom-1 left-5 w-0.5 -translate-x-1/2 bg-brand-100">
                  <span
                    className={`block h-full origin-top bg-brand-500 transition-transform duration-500 ${i < active ? '' : 'scale-y-0'}`}
                  />
                </span>
              )}
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold transition-colors duration-500 ${
                  i <= active ? 'bg-brand-500 text-white' : 'bg-brand-100 text-brand-700'
                }`}
              >
                {i + 1}
              </span>
              <div className="min-w-0 flex-1 pt-1.5">
                <h3 className="text-xl font-bold lg:text-2xl">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-500 lg:text-lg">{p.text}</p>
                <Reveal className="mt-5 lg:hidden">
                  <ProcessArt index={i} />
                </Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
