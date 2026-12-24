import './FloorPlan.css'

// Denah rumah sebagai latar: dinding, sekat, bukaan pintu, tangga, dan garis ukuran.
const walls = [
  'M60 90H620M700 90H1340V640H60V90',
  'M430 90V250M430 330V640',
  'M60 380H210M290 380H430',
  'M430 300H640M720 300H900',
  'M900 90V210M900 290V640',
  'M900 430H1050M1130 430H1340',
]
const doors = [
  'M620 90V170A80 80 0 00700 90',
  'M430 250H510A80 80 0 01430 330',
  'M210 380V300A80 80 0 01290 380',
  'M640 300V380A80 80 0 00720 300',
  'M900 210H980A80 80 0 01900 290',
  'M1050 430V350A80 80 0 011130 430',
]
const details = [
  // tangga
  'M480 560H660M480 640V560M510 640V560M540 640V560M570 640V560M600 640V560M630 640V560M660 640V560',
  // meja dan kursi
  'M150 190h120v80H150zM175 175h20M225 175h20M175 285h20M225 285h20',
  // tempat tidur
  'M1140 490h150v110h-150zM1250 490v110M1262 505h16v32h-16zM1262 553h16v32h-16z',
  // sofa
  'M1080 130h180v60h-180zM1095 145h150v45',
  // garis ukuran
  'M60 50H1340M60 40V60M430 40V60M900 40V60M1340 40V60M20 90V640M10 90H30M10 380H30M10 640H30',
]

export default function FloorPlan({ className = '' }) {
  return (
    <svg viewBox="0 0 1400 680" preserveAspectRatio="xMidYMin slice" fill="none" className={`floor-plan ${className}`} aria-hidden="true">
      {walls.map((d, i) => (
        <path key={d} d={d} pathLength="1" strokeWidth="7" style={{ '--d': `${i * 0.18}s` }} />
      ))}
      {[...doors, ...details].map((d, i) => (
        <path key={d} d={d} pathLength="1" strokeWidth="2" style={{ '--d': `${1 + i * 0.12}s` }} />
      ))}
    </svg>
  )
}
