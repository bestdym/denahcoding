import './ServiceArt.css'

const G = { deep: '#0a432a', main: '#0b8048', mid: '#7fc79c', soft: '#b3dfc4', pale: '#d9efe1', sun: '#ffcb3d', ink: '#121a16' }

// Tiap gambar digambar dalam keadaan akhirnya; animasi hanya menambah gerak.
// Jadi saat "reduce motion" aktif, gambar tetap utuh.

function Cursor() {
  return <path d="M0 0l0 25 6.5-6 4.5 10.5 5-2.2-4.5-10 9-.8z" fill={G.ink} stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
}

function WebArt() {
  return (
    <>
      <ellipse cx="240" cy="252" rx="170" ry="8" fill={G.deep} opacity=".12" />
      <g className="art-rise">
        <rect x="86" y="36" width="308" height="210" rx="12" fill="#fff" />
        <path d="M86 62V48a12 12 0 0112-12h284a12 12 0 0112 12v14z" fill={G.deep} />
        <circle cx="102" cy="49" r="3.5" fill={G.sun} />
        <circle cx="114" cy="49" r="3.5" fill={G.mid} />
        <circle cx="126" cy="49" r="3.5" fill="#fff" />
      </g>
      <g className="art-pop" style={{ '--d': '.35s' }}>
        <rect x="106" y="78" width="38" height="8" rx="4" fill={G.main} />
        <rect x="318" y="79" width="22" height="6" rx="3" fill={G.soft} />
        <rect x="350" y="79" width="22" height="6" rx="3" fill={G.soft} />
      </g>
      <g className="art-pop" style={{ '--d': '.5s' }}>
        <rect x="106" y="110" width="118" height="15" rx="4" fill={G.ink} />
        <rect x="106" y="132" width="84" height="15" rx="4" fill={G.ink} />
        <rect x="106" y="160" width="106" height="6" rx="3" fill={G.soft} />
        <rect x="106" y="172" width="88" height="6" rx="3" fill={G.soft} />
      </g>
      <g className="art-pop" style={{ '--d': '.65s' }}>
        <g className="web-button">
          <rect x="106" y="194" width="76" height="26" rx="7" fill={G.main} />
          <rect x="122" y="204" width="44" height="6" rx="3" fill="#fff" />
        </g>
      </g>
      {/* Toko */}
      <g className="art-pop" style={{ '--d': '.8s' }}>
        <rect x="246" y="104" width="128" height="122" rx="8" fill={G.pale} />
        <rect x="262" y="140" width="96" height="78" fill="#fff" />
        <rect x="270" y="166" width="36" height="30" rx="2" fill={G.mid} />
        <path d="M274 190l10-18M284 192l12-22" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
        <rect x="318" y="164" width="28" height="54" rx="2" fill={G.deep} />
        <circle cx="340" cy="192" r="2.5" fill={G.sun} />
        <rect x="256" y="218" width="108" height="5" rx="2" fill={G.deep} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path
            key={i}
            d={`M${256 + i * 18} 126h18v22a9 9 0 01-18 0z`}
            fill={i % 2 ? '#fff' : G.sun}
            stroke={G.deep}
            strokeWidth="1.5"
          />
        ))}
        <rect x="254" y="118" width="112" height="10" rx="3" fill={G.deep} />
      </g>
      <g className="art-float" style={{ '--t': '5.2s' }}>
        <rect x="40" y="86" width="62" height="46" rx="12" fill={G.sun} />
        <path d="M61 100l-9 9 9 9M81 100l9 9-9 9M74 98l-6 22" fill="none" stroke={G.ink} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Pesan masuk setelah tombol diklik */}
      <g className="web-message">
        <path d="M372 76h62a12 12 0 0112 12v24a12 12 0 01-12 12h-42l-14 13v-13h-6a12 12 0 01-12-12V88a12 12 0 0112-12z" fill={G.main} />
        <rect x="376" y="90" width="54" height="6" rx="3" fill="#fff" />
        <rect x="376" y="103" width="36" height="6" rx="3" fill={G.soft} />
      </g>
      <g className="web-cursor">
        <Cursor />
      </g>
    </>
  )
}

function Product({ y, tone }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x="199" y="0" width="82" height="40" rx="7" fill={G.pale} />
      <circle cx="219" cy="20" r="13" fill="#fff" />
      <circle cx="219" cy="20" r="8.5" fill={tone} />
      <rect x="239" y="11" width="33" height="6" rx="3" fill={G.ink} />
      <rect x="239" y="23" width="22" height="5" rx="2.5" fill={G.mid} />
    </g>
  )
}

function MobileArt() {
  return (
    <>
      <defs>
        <clipPath id="art-phone-list">
          <rect x="193" y="82" width="94" height="126" />
        </clipPath>
      </defs>
      <ellipse cx="240" cy="260" rx="120" ry="7" fill={G.ink} opacity=".12" />
      <g className="art-rise">
        <rect x="184" y="18" width="112" height="238" rx="20" fill={G.ink} />
        <rect x="191" y="25" width="98" height="224" rx="14" fill="#fff" />
        <path d="M191 78V39a14 14 0 0114-14h70a14 14 0 0114 14v39z" fill={G.main} />
        <rect x="224" y="31" width="32" height="7" rx="3.5" fill={G.ink} />
        <rect x="201" y="50" width="46" height="7" rx="3.5" fill="#fff" />
        <rect x="201" y="63" width="30" height="5" rx="2.5" fill={G.soft} />
        <circle cx="272" cy="58" r="8" fill={G.sun} />
        <g clipPath="url(#art-phone-list)">
          <g className="phone-list">
            {['#a8672f', G.main, G.sun, '#a8672f', G.main].map((tone, i) => (
              <Product key={i} y={88 + i * 46} tone={tone} />
            ))}
          </g>
        </g>
        <rect x="191" y="208" width="98" height="27" fill="#fff" />
        <rect x="201" y="214" width="78" height="21" rx="7" fill={G.deep} />
        <rect x="222" y="222" width="36" height="5" rx="2.5" fill="#fff" />
      </g>
      {/* Keranjang */}
      <g className="art-float" style={{ '--t': '5.6s' }}>
        <rect x="92" y="126" width="72" height="72" rx="18" fill={G.main} />
        <path d="M108 146h7l7 27h25l6-19h-34" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="126" cy="183" r="4" fill="#fff" />
        <circle cx="144" cy="183" r="4" fill="#fff" />
        <g className="phone-badge">
          <circle cx="162" cy="128" r="12" fill={G.ink} />
          <path d="M162 122v12M156 128h12" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>
      {/* Notifikasi */}
      <g className="phone-notif">
        <rect x="266" y="92" width="148" height="54" rx="14" fill="#fff" stroke={G.ink} strokeOpacity=".1" />
        <circle cx="293" cy="119" r="16" fill={G.pale} />
        <g className="phone-bell">
          <path d="M284 124c3-2 3-5 3-8a6 6 0 0112 0c0 3 0 6 3 8z" fill={G.main} />
          <path d="M290 127a3 3 0 006 0z" fill={G.main} />
        </g>
        <rect x="319" y="107" width="76" height="8" rx="4" fill={G.ink} />
        <rect x="319" y="122" width="52" height="6" rx="3" fill={G.soft} />
      </g>
    </>
  )
}

const LEAF = 'M176 190C134 150 150 84 250 70C262 156 226 204 176 190Z'

function DesignArt() {
  return (
    <>
      <g className="art-rise">
        <rect x="96" y="32" width="238" height="204" rx="10" fill="#fff" />
        {[0, 1, 2, 3, 4, 5, 6, 7].flatMap((x) =>
          [0, 1, 2, 3, 4, 5, 6].map((y) => (
            <circle key={`${x}-${y}`} cx={117 + x * 28} cy={50 + y * 28} r="1.4" fill={G.soft} />
          )),
        )}
      </g>
      {/* Garis bantu kurva */}
      <g stroke={G.mid} strokeWidth="1.5">
        <path d="M134 150L176 190L226 204M150 84L250 70L262 156" fill="none" />
      </g>
      {[[134, 150], [226, 204], [150, 84], [262, 156]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="#fff" stroke={G.main} strokeWidth="2" />
      ))}
      <path className="pen-fill" d={LEAF} fill={G.main} />
      <path className="pen-fill" d="M180 184C196 148 216 112 242 80M196 151l-24-10M212 122l-22-10M200 146l28 2" fill="none" stroke={G.soft} strokeWidth="4" strokeLinecap="round" />
      <path className="pen-line" d={LEAF} pathLength="1" fill="none" stroke={G.deep} strokeWidth="4" strokeLinejoin="round" />
      {[[176, 190], [250, 70]].map(([x, y]) => (
        <rect key={x} x={x - 5} y={y - 5} width="10" height="10" fill="#fff" stroke={G.main} strokeWidth="2.5" />
      ))}
      {/* Palet warna */}
      <g className="art-float" style={{ '--t': '5.8s' }}>
        <rect x="306" y="58" width="92" height="120" rx="14" fill={G.sun} />
        <rect x="320" y="72" width="40" height="7" rx="3.5" fill={G.ink} />
        {[[G.main, 0], [G.deep, 1], [G.soft, 2], ['#fff', 3]].map(([c, i]) => (
          <g key={c} className="art-pop" style={{ '--d': `${0.5 + i * 0.12}s` }}>
            <rect x={320 + (i % 2) * 34} y={90 + Math.floor(i / 2) * 34} width="28" height="28" rx="7" fill={c} />
          </g>
        ))}
        <rect x="320" y="160" width="62" height="5" rx="2.5" fill={G.ink} opacity=".25" />
        <circle className="design-knob" cx="350" cy="162.5" r="6" fill={G.ink} />
      </g>
      {/* Pena: ujungnya di titik 0,0 */}
      <g className="pen-tool">
        <g transform="rotate(-38)">
          <path d="M0 0L-13-30L-9-46H9L13-30Z" fill={G.sun} stroke={G.ink} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M0-3V-25" stroke={G.ink} strokeWidth="2.5" />
          <circle cy="-27" r="3.5" fill={G.ink} />
          <rect x="-11" y="-62" width="22" height="16" rx="3" fill="#fff" stroke={G.ink} strokeWidth="2.5" />
        </g>
      </g>
    </>
  )
}

function Gear({ x, y, r, color, hole, className }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        {[0, 45, 90, 135].map((a) => (
          <rect key={a} x={-r * 0.2} y={-r * 1.28} width={r * 0.4} height={r * 2.56} rx={r * 0.08} fill={color} transform={`rotate(${a})`} />
        ))}
        <circle r={r} fill={color} />
        <circle r={r * 0.42} fill={hole} />
      </g>
    </g>
  )
}

function MaintenanceArt() {
  return (
    <>
      <ellipse cx="240" cy="254" rx="150" ry="7" fill={G.ink} opacity=".12" />
      <Gear x={352} y={76} r={36} color={G.sun} hole="#e6eae7" className="gear" />
      <Gear x={404} y={122} r={21} color={G.mid} hole="#e6eae7" className="gear gear-reverse" />
      <g className="art-rise">
        <path d="M212 210h56l8 40h-72z" fill={G.mid} />
        <rect x="190" y="244" width="100" height="8" rx="4" fill={G.deep} />
        <rect x="110" y="56" width="260" height="164" rx="14" fill={G.deep} />
        <rect x="121" y="67" width="238" height="142" rx="6" fill="#fff" />
        <circle className="status" cx="139" cy="85" r="5" fill={G.main} />
        <rect x="151" y="81" width="58" height="8" rx="4" fill={G.ink} />
        <rect x="312" y="81" width="32" height="8" rx="4" fill={G.soft} />
        <path d="M133 118h214M133 146h214M133 174h214" stroke={G.pale} strokeWidth="2" />
        <path
          className="pulse-line"
          d="M133 146h44l9-14 11 34 15-54 14 48 9-14h34l8-12 10 24 8-12h52"
          pathLength="1"
          fill="none"
          stroke={G.main}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={133 + i * 74} y="188" width="64" height="8" rx="4" fill={i === 0 ? G.mid : G.pale} />
        ))}
      </g>
      <g className="art-float" style={{ '--t': '5.4s' }}>
        <path d="M108 132c14 10 26 13 40 13v32c0 25-17 40-40 49-23-9-40-24-40-49v-32c14 0 26-3 40-13z" fill={G.main} stroke="#e6eae7" strokeWidth="6" />
        <path className="shield-check" d="M90 178l13 13 24-26" pathLength="1" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  )
}

const arts = {
  'web-development': { Art: WebArt, bg: 'bg-brand-200' },
  'mobile-apps': { Art: MobileArt, bg: 'bg-[#ffe7a6]' },
  'ui-ux-design': { Art: DesignArt, bg: 'bg-brand-800' },
  maintenance: { Art: MaintenanceArt, bg: 'bg-ink-100' },
}

export default function ServiceArt({ slug, className = '' }) {
  const entry = arts[slug]
  if (!entry) return null
  const { Art, bg } = entry
  return (
    <div className={`overflow-hidden ${bg} ${className}`}>
      <svg viewBox="0 0 480 280" className="service-art block w-full" aria-hidden="true">
        <Art />
      </svg>
    </div>
  )
}
