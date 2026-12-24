export const services = [
  {
    slug: 'web-development',
    icon: 'web',
    title: 'Pembuatan Website',
    short: 'Company profile, landing page, toko online, sampai dashboard internal.',
    description:
      'Kami membangun website dan aplikasi web modern yang cepat diakses, ramah SEO, dan mudah dikembangkan seiring pertumbuhan bisnis Anda. Baik company profile, toko online, maupun sistem internal kustom, semuanya dibangun dengan arsitektur bersih.',
    features: [
      'Company profile & landing page',
      'Platform e-commerce & booking',
      'Dashboard & panel admin kustom',
      'Pembuatan API & integrasi pihak ketiga',
      'Optimasi kecepatan & ramah SEO',
      'Integrasi CMS untuk kelola konten mudah',
    ],
    stack: ['React', 'Next.js', 'Vue', 'Laravel', 'Node.js', 'PostgreSQL'],
  },
  {
    slug: 'mobile-apps',
    icon: 'mobile',
    title: 'Aplikasi Mobile',
    short: 'Satu aplikasi untuk Android dan iOS, dari versi pertama sampai terbit di toko aplikasi.',
    description:
      'Dari tahap MVP hingga siap produksi, kami mengembangkan aplikasi mobile untuk iOS dan Android dengan teknologi lintas platform: satu basis kode, performa setara native, dan rilis lebih cepat.',
    features: [
      'iOS & Android dari satu basis kode',
      'Pengembangan MVP untuk startup',
      'Fitur offline-first & real-time',
      'Notifikasi push & pembayaran dalam aplikasi',
      'Publikasi ke App Store & Play Store',
      'Backend & API khusus aplikasi Anda',
    ],
    stack: ['Flutter', 'React Native', 'Firebase', 'Node.js', 'Supabase'],
  },
  {
    slug: 'ui-ux-design',
    icon: 'design',
    title: 'Desain UI/UX',
    short: 'Alur dan tampilan yang gampang dipakai, lengkap dengan prototype yang bisa dicoba.',
    description:
      'Desain yang baik adalah denah bagi produk yang hebat. Kami memadukan riset pengguna, arsitektur informasi, dan estetika visual agar pengguna langsung paham dan betah memakai produk Anda.',
    features: [
      'Riset pengguna & pemetaan persona',
      'User flow & arsitektur informasi',
      'Wireframe & prototype interaktif',
      'Desain UI high-fidelity',
      'Design system & pustaka komponen',
      'Usability testing & audit UX',
    ],
    stack: ['Figma', 'FigJam', 'Maze', 'Framer'],
  },
  {
    slug: 'maintenance',
    icon: 'maintenance',
    title: 'Maintenance',
    short: 'Backup, update keamanan, dan perbaikan bug setelah website atau aplikasi Anda online.',
    description:
      'Perangkat lunak tidak pernah benar-benar selesai. Paket maintenance kami menjaga aplikasi web dan mobile Anda tetap sehat dengan monitoring proaktif, pembaruan keamanan, backup rutin, dan perbaikan berkelanjutan.',
    features: [
      'Monitoring uptime 24/7',
      'Patch keamanan & update dependensi',
      'Backup & pemulihan otomatis',
      'Perbaikan bug dengan waktu respon jelas',
      'Optimasi performa berkala',
      'Laporan bulanan & update fitur kecil',
    ],
    stack: ['Docker', 'GitHub Actions', 'Sentry', 'Cloudflare', 'AWS'],
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
