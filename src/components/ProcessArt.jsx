import './ServiceArt.css'
import './ProcessArt.css'

const G = { deep: '#0a432a', main: '#0b8048', mid: '#7fc79c', soft: '#b3dfc4', pale: '#d9efe1', sun: '#ffcb3d', ink: '#121a16' }

// Bagian halaman contoh. Dipakai ulang di tahap 2, 3, dan 5 supaya terlihat halaman yang sama berkembang.
const blocks = [
  { x: 136, y: 88, w: 52, h: 12, fill: G.main },
  { x: 292, y: 88, w: 52, h: 12, fill: G.soft },
  { x: 136, y: 116, w: 104, h: 22, fill: G.ink },
  { x: 136, y: 146, w: 84, h: 10, fill: G.soft },
  { x: 136, y: 168, w: 60, h: 22, fill: G.main },
  { x: 252, y: 116, w: 92, h: 74, fill: G.sun },
  { x: 136, y: 208, w: 62, h: 56, fill: G.pale },
  { x: 209, y: 208, w: 62, h: 56, fill: G.mid },
  { x: 282, y: 208, w: 62, h: 56, fill: G.pale },
]

const pop = (d) => ({ '--d': `${d}s` })

function Page({ children }) {
  return (
    <g className="art-rise">
      <rect x="120" y="44" width="240" height="238" rx="10" fill="#fff" />
      {children}
    </g>
  )
}

function Painted({ from = 0.3 }) {
  return blocks.map((b, i) => (
    <rect key={i} className="art-pop" style={pop(from + i * 0.09)} x={b.x} y={b.y} width={b.w} height={b.h} rx="5" fill={b.fill} />
  ))
}

function Person({ x, y, hair, shirt }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-42 62c0-30 18-44 42-44s42 14 42 44z" fill={shirt} />
      <rect x="-9" y="4" width="18" height="24" rx="9" fill="#d99a6c" />
      <circle cy="-10" r="24" fill="#e8ac7e" />
      <path d="M-25-8c-3-22 10-32 25-32s28 10 25 32c-5-9-12-14-22-14-12 0-22 4-28 14z" fill={hair} />
      <circle cx="-8" cy="-8" r="2.5" fill={G.ink} />
      <circle cx="8" cy="-8" r="2.5" fill={G.ink} />
      <path d="M-6 2q6 6 12 0" fill="none" stroke={G.ink} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  )
}

function Talk() {
  return (
    <>
      <g className="art-rise">
        <Person x={118} y={222} hair={G.ink} shirt={G.main} />
        <Person x={362} y={222} hair="#5b3420" shirt={G.sun} />
        <rect x="52" y="284" width="376" height="10" rx="5" fill={G.deep} />
      </g>
      <g className="talk talk-1">
        <path d="M76 62h136a14 14 0 0114 14v44a14 14 0 01-14 14h-78l-18 18v-18H76a14 14 0 01-14-14V76a14 14 0 0114-14z" fill="#fff" />
        <rect x="82" y="82" width="118" height="9" rx="4.5" fill={G.ink} />
        <rect x="82" y="101" width="78" height="9" rx="4.5" fill={G.soft} />
      </g>
      <g className="talk talk-2">
        <path d="M274 92h130a14 14 0 0114 14v34a14 14 0 01-14 14h-26v18l-18-18h-86a14 14 0 01-14-14v-34a14 14 0 0114-14z" fill={G.main} />
        {[0, 1, 2].map((i) => (
          <circle key={i} className="talk-dot" style={pop(i * 0.18)} cx={319 + i * 20} cy="123" r="6" fill="#fff" />
        ))}
      </g>
      <g className="art-pop" style={pop(0.6)}>
        <rect x="204" y="226" width="72" height="58" rx="6" fill="#fff" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path className="talk-check" style={pop(1.2 + i * 0.7)} pathLength="1" d={`M213 ${240 + i * 15}l4 4 7-8`} fill="none" stroke={G.main} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="231" y={238 + i * 15} width="34" height="5" rx="2.5" fill={G.soft} />
          </g>
        ))}
      </g>
    </>
  )
}

function Plan() {
  return (
    <>
      <Page>
        {Array.from({ length: 9 }, (_, i) => (
          <path key={`v${i}`} d={`M${144 + i * 24} 44v238`} stroke={G.pale} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <path key={`h${i}`} d={`M120 ${68 + i * 24}h240`} stroke={G.pale} />
        ))}
      </Page>
      {blocks.map((b, i) => (
        <path
          key={i}
          className="plan-line"
          style={pop(0.4 + i * 0.22)}
          pathLength="1"
          d={`M${b.x} ${b.y}h${b.w}v${b.h}h-${b.w}z`}
          fill="#fff"
          stroke={G.main}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      ))}
      <path className="plan-line" style={pop(2.3)} pathLength="1" d="M252 116l92 74M344 116l-92 74" fill="none" stroke={G.mid} strokeWidth="2" />
      {/* Penggaris */}
      <g className="art-pop" style={pop(0.2)}>
        <rect x="68" y="44" width="34" height="238" rx="5" fill={G.sun} />
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M102 ${59 + i * 17}h-${i % 3 ? 8 : 15}`} stroke={G.ink} strokeWidth="2" />
        ))}
      </g>
      <g className="plan-pencil">
        <g transform="rotate(32)">
          <path d="M0 0l-9-20h18z" fill="#f3d9b5" />
          <path d="M0 0l-3.5-8h7z" fill={G.ink} />
          <rect x="-9" y="-88" width="18" height="68" fill={G.main} />
          <rect x="-3" y="-88" width="6" height="68" fill={G.mid} />
          <rect x="-9" y="-98" width="18" height="12" rx="4" fill="#fff" />
        </g>
      </g>
    </>
  )
}

function Paint() {
  return (
    <>
      <Page />
      {blocks.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} rx="5" fill="none" stroke={G.soft} strokeWidth="1.5" />
      ))}
      <Painted from={0.5} />
      <g className="art-pop" style={pop(1.2)}>
        <circle cx="298" cy="153" r="22" fill="#fff" />
        <circle cx="298" cy="153" r="13" fill="#a8672f" />
      </g>
      <g className="art-float" style={{ '--t': '5.4s' }}>
        <rect x="376" y="84" width="58" height="142" rx="14" fill="#fff" />
        {[G.main, G.sun, G.deep, G.soft].map((c, i) => (
          <circle key={c} cx="405" cy={106 + i * 32} r="11" fill={c} />
        ))}
        <circle className="paint-ring" cx="405" cy="106" r="15" fill="none" stroke={G.ink} strokeWidth="2.5" />
      </g>
      <g className="paint-cursor">
        <path d="M0 0l0 25 6.5-6 4.5 10.5 5-2.2-4.5-10 9-.8z" fill={G.ink} stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </>
  )
}

const code = [
  [0, 46, G.sun], [14, 84, '#fff'], [14, 58, G.mid], [28, 92, '#fff'], [28, 66, G.sun], [28, 78, G.mid], [14, 50, '#fff'], [0, 30, G.sun],
]

function Build() {
  return (
    <>
      <g className="art-rise">
        <rect x="56" y="52" width="230" height="216" rx="12" fill={G.ink} />
        <circle cx="74" cy="70" r="4" fill={G.sun} />
        <circle cx="87" cy="70" r="4" fill={G.mid} />
        <circle cx="100" cy="70" r="4" fill="#fff" />
        {code.map(([x, w, c], i) => (
          <g key={i}>
            <rect x="72" y={94 + i * 20} width="8" height="7" rx="2" fill="#fff" opacity=".25" />
            <rect className="code-line" style={pop(0.5 + i * 0.28)} x={94 + x} y={94 + i * 20} width={w} height="7" rx="3.5" fill={c} />
          </g>
        ))}
        <rect className="status" x="130" y="232" width="4" height="13" fill={G.sun} />
      </g>
      {/* Diuji di dua ukuran layar */}
      <g className="art-pop" style={pop(0.4)}>
        <rect x="268" y="96" width="156" height="106" rx="9" fill={G.deep} />
        <rect x="276" y="104" width="140" height="90" rx="4" fill="#fff" />
        <rect x="286" y="116" width="54" height="10" rx="3" fill={G.ink} />
        <rect x="286" y="133" width="42" height="6" rx="3" fill={G.soft} />
        <rect x="286" y="147" width="32" height="12" rx="4" fill={G.main} />
        <rect x="350" y="116" width="56" height="43" rx="5" fill={G.sun} />
        <rect x="286" y="170" width="120" height="14" rx="4" fill={G.pale} />
        <path d="M330 202h32l5 18h-42z" fill={G.mid} />
        <rect x="312" y="218" width="68" height="7" rx="3.5" fill={G.deep} />
      </g>
      <g className="art-pop" style={pop(0.6)}>
        <rect x="384" y="160" width="62" height="116" rx="12" fill={G.ink} stroke={G.soft} strokeWidth="4" />
        <rect x="391" y="168" width="48" height="100" rx="6" fill="#fff" />
        <rect x="397" y="176" width="36" height="28" rx="4" fill={G.sun} />
        <rect x="397" y="211" width="32" height="7" rx="3" fill={G.ink} />
        <rect x="397" y="223" width="24" height="5" rx="2.5" fill={G.soft} />
        <rect x="397" y="238" width="36" height="12" rx="4" fill={G.main} />
      </g>
      {[[424, 96], [446, 268]].map(([x, y], i) => (
        <g key={x} className="art-pop" style={pop(2.4 + i * 0.4)}>
          <circle cx={x} cy={y} r="17" fill={G.main} stroke="#fff" strokeWidth="4" />
          <path d={`M${x - 7} ${y}l5 6 9-11`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </>
  )
}

function Online() {
  return (
    <>
      <g className="art-rise">
        <rect x="96" y="30" width="288" height="256" rx="14" fill="#fff" />
        <path d="M96 74V44a14 14 0 0114-14h260a14 14 0 0114 14v30z" fill={G.deep} />
        <rect x="136" y="40" width="208" height="24" rx="12" fill="#fff" />
        <rect x="149" y="50" width="10" height="8" rx="2" fill={G.main} />
        <path d="M151 50v-3a3 3 0 016 0v3" fill="none" stroke={G.main} strokeWidth="2" />
        <text x="168" y="56.5" fontSize="12" fontWeight="600" fill={G.ink}>
          usahaanda.com
        </text>
        <rect className="online-load" x="96" y="74" width="288" height="4" fill={G.sun} />
      </g>
      <Painted from={0.7} />
      <circle cx="298" cy="153" r="22" fill="#fff" />
      <circle cx="298" cy="153" r="13" fill="#a8672f" />
      {/* Pengunjung berdatangan */}
      {[[70, 214, G.main], [412, 196, G.main], [58, 142, G.deep]].map(([x, y, c], i) => (
        <g key={i} className="visitor" style={pop(1.4 + i * 0.7)}>
          <circle cx={x} cy={y} r="22" fill="#fff" />
          <circle cx={x} cy={y - 6} r="7" fill={c} />
          <path d={`M${x - 13} ${y + 13}c0-10 6-14 13-14s13 4 13 14z`} fill={c} />
        </g>
      ))}
      <g className="art-pop" style={pop(1.2)}>
        <rect x="338" y="96" width="98" height="38" rx="19" fill={G.main} stroke="#fff" strokeWidth="4" />
        <circle className="status" cx="360" cy="115" r="6" fill={G.sun} />
        <text x="374" y="120" fontSize="14" fontWeight="700" fill="#fff">
          Online
        </text>
      </g>
    </>
  )
}

const scenes = [
  { Scene: Talk, bg: 'bg-[#ffe7a6]' },
  { Scene: Plan, bg: 'bg-brand-200' },
  { Scene: Paint, bg: 'bg-brand-800' },
  { Scene: Build, bg: 'bg-brand-200' },
  { Scene: Online, bg: 'bg-[#ffe7a6]' },
]

export default function ProcessArt({ index, className = '' }) {
  const { Scene, bg } = scenes[index] ?? scenes[0]
  return (
    <div className={`overflow-hidden rounded-2xl transition-colors duration-500 ${bg} ${className}`}>
      {/* key: adegan diputar dari awal setiap kali tahapnya berganti */}
      <svg key={index} viewBox="0 0 480 324" className="service-art block w-full" aria-hidden="true">
        <Scene />
      </svg>
    </div>
  )
}
