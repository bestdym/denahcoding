import { memo, useEffect, useRef, useState } from 'react'

const REST = 47
const SWEEP = 34 // jarak geser otomatis dari tengah, dalam persen
const PERIOD = 10000 // satu putaran bolak-balik, dalam ms

// Ukuran asli screenshot. Denah digambar dengan koordinat yang sama supaya persis bertumpuk.
const SHOT = { src: '/projects/duitku.webp', width: 1632, height: 903 }

// Kotak: x, y, lebar, tinggi, radius
const boxes = [
  [65, 3, 1474, 77, 38],
  [1282, 21, 107, 42, 21],
  [1400, 17, 121, 51, 25],
  [100, 252, 1404, 284, 34],
  [915, 289, 268, 97, 20],
  [1200, 289, 268, 97, 20],
  [915, 403, 268, 97, 20],
  [1200, 403, 268, 97, 20],
  [1355, 571, 149, 42, 21],
]

// Teks: isi, x, garis dasar, lebar, ukuran huruf, tebal. Isi null = angka, digambar sebagai balok kosong.
const texts = [
  ['DuitKu', 148, 50, 67, 22, 700],
  ['Ringkasan', 545, 50, 89, 18, 600],
  ['Transaksi', 671, 50, 79, 18],
  ['Dompet', 787, 50, 72, 18],
  ['Target', 896, 50, 56, 18],
  ['dimas', 1328, 48, 47, 17, 600],
  ['+ Catat', 1424, 49, 74, 18, 600],
  [null, 100, 133, 136, 15, 600],
  ['Ringkasan Keuangan', 100, 183, 326, 36, 700],
  ['Total Saldo Keseluruhan', 136, 348, 184, 17],
  [null, 136, 418, 352, 58, 700],
  ['Gabungan semua dompet & rekening aktif', 136, 454, 325, 17],
  ['Masuk bulan ini', 960, 324, 104, 15],
  [null, 935, 360, 140, 22, 700],
  ['Keluar bulan ini', 1245, 324, 103, 15],
  [null, 1220, 360, 140, 22, 700],
  ['Dana terkumpul', 960, 438, 110, 15],
  [null, 935, 475, 119, 22, 700],
  ['Target aktif', 1245, 438, 78, 15],
  [null, 1220, 475, 64, 22, 700],
  ['Dompet & Rekening', 100, 588, 193, 21, 700],
  ['Posisi saldo saat ini di masing-masing penyimpanan', 100, 614, 387, 16],
  ['Kelola Dompet', 1373, 598, 114, 16, 600],
]

const wallets = [
  { x: 100, name: 'Uang Cash', nameW: 92, info: 'Uang tunai di dompet fisik', infoW: 180, totalW: 176, shareX: 405, fill: 232 },
  { x: 575, name: 'Dompet Digital', nameW: 131, info: 'GoPay, OVO, DANA, ShopeePay', infoW: 223, totalW: 149, shareX: 889, fill: 32 },
  { x: 1050, name: 'Rekening Bank', nameW: 127, info: 'tabungan', infoW: 67, totalW: 57, shareX: 1364, fill: 0 },
]

function WireText({ item: [label, x, y, width, size, weight = 500] }) {
  if (label === null) {
    return <rect x={x} y={y - size * 0.75} width={width} height={size * 0.8} rx={size * 0.2} className="fill-brand-200" />
  }
  return (
    <>
      <rect x={x - 3} y={y - size * 0.85} width={width + 6} height={size * 1.15} rx="3" className="fill-brand-100" />
      <text x={x} y={y} textLength={width} lengthAdjust="spacingAndGlyphs" fontSize={size} fontWeight={weight} className="fill-brand-700">
        {label}
      </text>
    </>
  )
}

// Tempat ikon atau gambar: kotak dengan silang.
function Placeholder({ x, y, size }) {
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} rx="4" className="fill-white" />
      <path d={`M${x} ${y}l${size} ${size}M${x + size} ${y}l${-size} ${size}`} opacity=".5" />
    </g>
  )
}

function Note({ x, y, width, children }) {
  return (
    <g stroke="none">
      <rect x={x} y={y - 16} width={width} height="32" rx="6" className="fill-brand-500" />
      <text x={x + width / 2} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="600" className="fill-white">
        {children}
      </text>
    </g>
  )
}

const Wireframe = memo(function Wireframe() {
  return (
    <div className="paper absolute inset-0">
      {/* xMinYMin slice sama dengan object-cover object-left-top pada gambarnya */}
      <svg
        viewBox={`0 0 ${SHOT.width} ${SHOT.height}`}
        preserveAspectRatio="xMinYMin slice"
        className="h-full w-full stroke-brand-500"
        strokeWidth="2"
        fill="none"
      >
        {boxes.map(([x, y, w, h, r]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={r} className="fill-white/70" />
        ))}
        <Placeholder x={92} y={21} size={43} />
        <Placeholder x={1287} y={26} size={32} />
        <path d="M542 65h95" strokeWidth="3" />
        {[[936, 311], [1221, 311], [936, 425], [1221, 425]].map(([x, y]) => (
          <Placeholder key={`${x}-${y}`} x={x} y={y} size={15} />
        ))}
        {wallets.map((w) => (
          <g key={w.name}>
            <rect x={w.x} y="641" width="454" height="254" rx="28" className="fill-white/70" />
            <rect x={w.shareX} y="675" width={w.x + 429 - w.shareX} height="33" rx="16" />
            <Placeholder x={w.x + 26} y={667} size={51} />
            <rect x={w.x + 27} y="863" width="401" height="6" rx="3" />
            {w.fill > 0 && <rect x={w.x + 27} y="863" width={w.fill} height="6" rx="3" className="fill-brand-500" />}
          </g>
        ))}
        <g stroke="none">
          {texts.map((t) => (
            <WireText key={`${t[1]}-${t[2]}`} item={t} />
          ))}
          {wallets.map((w) => (
            <g key={w.name}>
              <WireText item={[null, w.shareX + 14, 697, w.x + 429 - w.shareX - 28, 14, 600]} />
              <WireText item={[w.name, w.x + 26, 757, w.nameW, 18, 600]} />
              <WireText item={[w.info, w.x + 26, 780, w.infoW, 15]} />
              <WireText item={[null, w.x + 26, 834, w.totalW, 29, 700]} />
            </g>
          ))}
        </g>
        <Note x={690} y={80} width={156}>Menu utama</Note>
        <Note x={136} y={252} width={184}>Ringkasan saldo</Note>
        <Note x={300} y={641} width={150}>Kartu dompet</Note>
      </svg>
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
      <div ref={stage} className="relative h-[430px] overflow-hidden select-none sm:aspect-[1632/903] sm:h-auto">
        <div aria-hidden="true">
          <img {...SHOT} alt="" className="absolute inset-0 h-full w-full object-cover object-left-top" />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Wireframe />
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
          aria-label="Geser untuk membandingkan denah dan hasil jadi aplikasi DuitKu"
          aria-valuetext={`${Math.round(pos)}% denah`}
          className="compare-range peer absolute inset-y-0 -left-[22px] z-10 h-full w-[calc(100%+44px)] outline-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-sun peer-focus-visible:[&>span]:outline-3"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-ink-900 outline-offset-2 outline-brand-500">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
            </svg>
          </span>
        </div>
      </div>
    </figure>
  )
}
