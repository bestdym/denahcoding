import CTASection from '../components/CTASection.jsx'
import { LogoMark } from '../components/Logo.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { stats } from '../data/site.js'

const values = [
  {
    title: 'Rencanakan sebelum membangun',
    text: 'Denah yang jelas menekan risiko, biaya, dan revisi berulang. Setiap baris kode punya tujuan.',
  },
  {
    title: 'Utamakan kualitas, bukan jalan pintas',
    text: 'Kami peduli pada detail: UI yang mudah diakses, kode bersih, dan produk yang tahan lama.',
  },
  {
    title: 'Berbagi ilmu',
    text: 'Kami menerbitkan tutorial dan catatan pengalaman agar semakin banyak orang bisa membangun software yang baik.',
  },
  {
    title: 'Partner, bukan sekadar vendor',
    text: 'Keberhasilan Anda adalah keberhasilan kami. Kami tetap mendampingi jauh setelah hari rilis.',
  },
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Tentang kami"
        title="Kami adalah arsitek bagi produk digital Anda."
        text="Denah Coding lahir dari ide sederhana: software sebaiknya direncanakan seperti bangunan, lengkap dengan denah yang jelas sebelum satu bata pun dipasang."
      />

      <section className="container-page grid items-center gap-16 py-24 lg:grid-cols-2">
        <Reveal className="relative mx-auto aspect-square w-full max-w-md rounded-[2.5rem] bg-sage-50 p-16">
          <div className="grid-bg absolute inset-0 rounded-[2.5rem]" />
          <LogoMark className="relative h-full w-full" />
        </Reveal>
        <div>
          <SectionHeading eyebrow="Cerita kami" title="Rancang. Bangun. Bagikan." />
          <Reveal className="mt-6 space-y-4 text-lg leading-relaxed text-slate-brand-500">
            <p>
              Kami berawal dari sekelompok developer dan desainer yang sering melihat proyek gagal karena perencanaan
              yang kurang matang: scope tidak jelas, desain tidak sinkron, dan kode sulit dirawat.
            </p>
            <p>
              Kini kami membantu startup, UMKM, dan perusahaan merencanakan, mendesain, membangun, serta merawat
              website dan aplikasi mobile. Logo kami merepresentasikan hal itu: bentuk terbuka adalah denahnya, dan
              lingkaran penuh adalah produk jadi yang kami serahkan.
            </p>
            <p>
              Di luar proyek klien, kami juga menulis blog belajar berisi tutorial coding dan pengalaman nyata di
              lapangan karena ilmu yang baik layak dibagikan.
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
        <SectionHeading align="center" eyebrow="Nilai kami" title="Yang menggerakkan kami" />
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
