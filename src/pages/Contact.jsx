import { useState } from 'react'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import { services } from '../data/services.js'
import { site } from '../data/site.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // No backend yet: opens the visitor's email client with the form pre-filled.
  const submit = (e) => {
    e.preventDefault()
    const body = `Nama: ${form.name}\nEmail: ${form.email}\nPerusahaan: ${form.company}\nLayanan: ${form.service}\n\n${form.message}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Pertanyaan proyek baru dari ${form.name}`,
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const input =
    'w-full rounded-xl border border-slate-brand-900/10 bg-white px-4 py-3 text-slate-brand-900 outline-none transition placeholder:text-slate-brand-300 focus:border-sage-500 focus:ring-4 focus:ring-sage-500/10'

  return (
    <>
      <PageHeader
        eyebrow="Kontak"
        title="Mari bangun sesuatu yang hebat bersama."
        text="Ceritakan proyek Anda dan kami akan membalas dalam 1 hari kerja dengan langkah selanjutnya."
      />
      <section className="container-page grid gap-12 py-20 lg:grid-cols-5">
        <Reveal className="space-y-6 lg:col-span-2">
          {[
            { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
            { icon: 'phone', label: 'WhatsApp', value: site.phone, href: site.whatsapp },
            { icon: 'pin', label: 'Lokasi', value: site.address },
            { icon: 'clock', label: 'Jam kerja', value: 'Senin sampai Jumat, 09:00 sampai 18:00 WIB' },
          ].map((c) => (
            <div key={c.label} className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sage-50 text-sage-600">
                <Icon name={c.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm text-slate-brand-500">{c.label}</p>
                {c.href ? (
                  <a href={c.href} className="font-semibold text-slate-brand-900 hover:text-sage-600">
                    {c.value}
                  </a>
                ) : (
                  <p className="font-semibold text-slate-brand-900">{c.value}</p>
                )}
              </div>
            </div>
          ))}
          <div className="rounded-3xl bg-slate-brand-900 p-8 text-white">
            <h3 className="text-xl font-bold text-white">Lebih suka ngobrol cepat?</h3>
            <p className="mt-2 text-sm text-white/70">Kirim pesan lewat WhatsApp untuk respon lebih cepat.</p>
            <Button href={site.whatsapp} variant="primary" arrow className="mt-6">
              Chat di WhatsApp
            </Button>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-3">
          <form
            onSubmit={submit}
            className="space-y-5 rounded-3xl border border-slate-brand-900/8 bg-white p-8 shadow-xl shadow-slate-brand-900/5 sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-brand-900">Nama *</span>
                <input required value={form.name} onChange={update('name')} className={input} placeholder="Budi Santoso" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-brand-900">Email *</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  className={input}
                  placeholder="budi@perusahaan.com"
                />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-brand-900">Perusahaan / Usaha</span>
              <input value={form.company} onChange={update('company')} className={input} placeholder="Nama perusahaan" />
            </label>
            <div>
              <span className="mb-2 block text-sm font-semibold text-slate-brand-900">Saya tertarik dengan</span>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <button
                    type="button"
                    key={s.slug}
                    onClick={() => setForm({ ...form, service: s.title })}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      form.service === s.title
                        ? 'bg-sage-500 text-white'
                        : 'border border-slate-brand-900/10 text-slate-brand-700 hover:border-sage-400'
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-brand-900">Detail proyek *</span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={update('message')}
                className={input}
                placeholder="Ceritakan tujuan, target waktu, dan detail lain tentang proyek Anda."
              />
            </label>
            <Button type="submit" arrow className="w-full sm:w-auto">
              Kirim pesan
            </Button>
            {sent && (
              <p className="text-sm text-sage-600">
                Terima kasih! Aplikasi email Anda akan terbuka. Jika tidak, kirim email ke {site.email}.
              </p>
            )}
          </form>
        </Reveal>
      </section>
    </>
  )
}
