import { waLink } from '../data/site.js'
import Button from './Button.jsx'
import Reveal from './Reveal.jsx'

export default function CTASection({
  title = 'Ceritakan dulu kebutuhannya, belum harus jadi pesan.',
  text = 'Konsultasinya gratis. Kami bantu tentukan halaman yang perlu, kisaran biaya, dan lama pengerjaannya.',
}) {
  return (
    <section className="container-page py-20">
      <Reveal className="grid items-end gap-8 rounded-2xl bg-brand-500 p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <h2 className="text-3xl leading-tight font-bold text-balance text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 text-lg text-white/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={waLink('Halo Denah Coding, saya ingin konsultasi gratis.')} variant="light">
            Chat WhatsApp
          </Button>
          <Button to="/contact" variant="ghostLight">
            Isi formulir
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
