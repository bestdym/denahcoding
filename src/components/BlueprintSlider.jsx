import { memo, useEffect, useRef, useState } from 'react'
import './ProcessArt.css'

const REST = 47
const SWEEP = 34 // jarak geser otomatis dari tengah, dalam persen
const PERIOD = 10000 // satu putaran bolak-balik, dalam ms

const menu = [
  { name: 'Kopi susu aren', price: 'Rp 18.000', drink: '#a8672f', art: '#f6dfbf' },
  { name: 'Matcha latte', price: 'Rp 24.000', drink: '#7fa23c', art: '#e6efc4' },
  { name: 'Teh tarik', price: 'Rp 15.000', drink: '#c9803f', art: '#efc793' },
]

function Cup({ drink, art, className }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <circle cx="104" cy="108" r="90" fill="#3b1d0f" opacity=".14" />
      <circle cx="98" cy="98" r="90" fill="#fff" />
      <circle cx="98" cy="98" r="72" fill="#f3ebe0" />
      <rect x="138" y="126" width="50" height="20" rx="10" fill="#fff" transform="rotate(42 138 136)" />
      <circle cx="98" cy="98" r="60" fill="#fff" />
      <circle cx="98" cy="98" r="51" fill={drink} />
      <path
        d="M98 134C74 116 64 102 67 87c3-13 20-16 31-3 11-13 28-10 31 3 3 15-7 29-31 47z"
        fill={art}
      />
      <path d="M98 122C83 110 77 101 80 93c3-7 12-7 18 1 6-8 15-8 18-1 3 8-3 17-18 29z" fill={drink} />
    </svg>
  )
}

const beans = [
  [58, 40, 20], [150, 8, -35], [268, 34, 60], [292, 170, 10], [226, 268, -50], [36, 226, 75], [84, 282, 25],
]

// Hiasan hanya ada di website jadi: ini yang ditambahkan pada tahap desain.
function CupScene() {
  return (
    <svg viewBox="0 0 320 300" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <circle cx="160" cy="150" r="148" fill="#ffc130" />
      {beans.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <ellipse rx="13" ry="9" fill="#6d3a1c" />
          <path d="M-12 0q6-5 12 0t12 0" fill="none" stroke="#ffc130" strokeWidth="2" />
        </g>
      ))}
    </svg>
  )
}

// Teks yang sama dipakai di kedua lapisan supaya posisi denah dan hasil jadinya persis bertumpuk.
function Text({ wire, children }) {
  return <span className={wire ? 'wire-text' : undefined}>{children}</span>
}

function Photo({ wire, className, ...cup }) {
  if (!wire) return <Cup className={className} {...cup} />
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" stroke="#0b8048" strokeWidth="1.5" aria-hidden="true">
      <rect x="8" y="8" width="180" height="180" fill="#fff" />
      <path d="M8 8l180 180M188 8L8 188" opacity=".45" />
      <circle cx="98" cy="98" r="90" strokeDasharray="5 5" />
    </svg>
  )
}

function Note({ className, children }) {
  return (
    <span className={`absolute rounded bg-brand-500 px-1.5 py-0.5 text-[11px] font-medium text-white ${className}`}>
      {children}
    </span>
  )
}

const SampleSite = memo(function SampleSite({ wire = false }) {
  const box = wire ? 'border-brand-500 bg-white' : 'border-transparent'
  return (
    <div className={`absolute inset-0 flex flex-col ${wire ? 'paper' : 'bg-[#ffd569] text-[#3b1d0f]'}`}>
      <div className={`flex items-center justify-between border-b px-5 py-4 sm:px-10 ${wire ? 'border-brand-500' : 'border-[#3b1d0f]/15'}`}>
        <span className="text-base font-bold sm:text-lg">
          <Text wire={wire}>Kedai Teras</Text>{' '}
          <span className="hidden text-sm font-normal opacity-75 sm:inline">(contoh)</span>
        </span>
        <span className="flex gap-5 text-sm font-medium sm:gap-8">
          <Text wire={wire}>Menu</Text>
          <Text wire={wire}>Lokasi</Text>
        </span>
      </div>

      <div className="relative grid flex-1 grid-cols-[1.15fr_1fr] items-center gap-4 px-5 sm:px-10">
        <div className="relative">
          <p className="text-[1.45rem] leading-[1.15] font-bold tracking-tight sm:text-4xl lg:text-5xl">
            <Text wire={wire}>Kopi enak, lima langkah dari rumah.</Text>
          </p>
          <p className="mt-4 hidden max-w-sm text-base sm:block">
            <Text wire={wire}>Pesan lewat website, ambil di kedai tanpa antre.</Text>
          </p>
          <span
            className={`mt-5 inline-block rounded-lg border px-4 py-2.5 text-sm font-semibold ${
              wire ? 'border-brand-500 bg-white text-brand-600' : 'border-[#3b1d0f] bg-[#3b1d0f] text-white'
            }`}
          >
            Pesan sekarang
          </span>
          {wire && <Note className="-top-7 left-0">Judul utama</Note>}
        </div>
        <div className="relative mx-auto w-full max-w-[290px]">
          {!wire && (
            <div className="absolute -inset-[9%]">
              <CupScene />
            </div>
          )}
          <Photo wire={wire} drink="#a8672f" art="#f6dfbf" className={`relative w-full ${wire ? '' : 'cup-sway'}`} />
        </div>
        {wire && <Note className="top-4 right-5 sm:right-10">Foto produk</Note>}
      </div>

      <div className="grid grid-cols-3 gap-2 px-5 pb-5 sm:gap-4 sm:px-10 sm:pb-8">
        {menu.map((m) => (
          <div
            key={m.name}
            className={`flex flex-col items-start gap-2 rounded-xl border p-2.5 sm:flex-row sm:items-center sm:gap-4 sm:p-3 ${box} ${wire ? '' : 'bg-white'}`}
          >
            <Photo wire={wire} drink={m.drink} art={m.art} className="w-10 shrink-0 sm:w-14" />
            <div className="text-xs leading-snug sm:text-sm">
              <p className="font-semibold">
                <Text wire={wire}>{m.name}</Text>
              </p>
              <p className="mt-0.5">
                <Text wire={wire}>{m.price}</Text>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
})

export default function BlueprintSlider() {
  const [pos, setPos] = useState(REST)
  const [auto, setAuto] = useState(true)
  const stage = useRef(null)

  // Bergeser sendiri bolak-balik selama terlihat, sampai pengunjung memegang garisnya.
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let last = 0
    let elapsed = 0
    const step = (now) => {
      if (last) elapsed += now - last
      last = now
      setPos(50 + SWEEP * Math.cos((elapsed / PERIOD) * 2 * Math.PI))
      frame = requestAnimationFrame(step)
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      last = 0
      if (entry.isIntersecting) frame = requestAnimationFrame(step)
    })
    observer.observe(stage.current)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [auto])

  const stop = () => setAuto(false)
  const move = (e) => {
    stop()
    setPos(Number(e.target.value))
  }

  return (
    <figure className="overflow-hidden rounded-2xl border border-ink-900/15 bg-ink-900 shadow-2xl shadow-ink-900/20">
      <figcaption className="flex items-center justify-between gap-4 bg-ink-900 px-5 py-3 text-sm font-semibold text-white sm:px-10">
        <span>1. Denah</span>
        <span className="hidden font-normal text-white/75 sm:inline">Geser garisnya untuk membandingkan</span>
        <span>2. Website jadi</span>
      </figcaption>
      <div ref={stage} className="relative h-[430px] overflow-hidden select-none sm:h-[540px]">
        <div aria-hidden="true">
          <SampleSite />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <SampleSite wire />
          </div>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="0.5"
          value={pos}
          onChange={move}
          onPointerDown={stop}
          onFocus={stop}
          aria-label="Geser untuk membandingkan denah dan website jadi"
          aria-valuetext={`${Math.round(pos)}% denah`}
          className="compare-range peer absolute inset-y-0 -left-[22px] z-10 h-full w-[calc(100%+44px)] outline-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ink-900 peer-focus-visible:[&>span]:outline-3"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink-900 text-white outline-offset-2 outline-brand-500">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
            </svg>
          </span>
        </div>
      </div>
    </figure>
  )
}
