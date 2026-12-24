export const site = {
  name: 'Denah Coding',
  tagline: 'Website yang dirancang dulu, baru dibangun.',
  email: 'hello@denahcoding.com',
  phone: '+62 812-0000-0000',
  whatsapp: 'https://wa.me/6281200000000',
  address: 'Indonesia, melayani klien di seluruh dunia',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/denahcoding' },
    { label: 'LinkedIn', href: 'https://linkedin.com/company/denahcoding' },
    { label: 'GitHub', href: 'https://github.com/denahcoding' },
  ],
}

export const waLink = (text) => `${site.whatsapp}?text=${encodeURIComponent(text)}`

export const navLinks = [
  { label: 'Beranda', to: '/' },
  { label: 'Layanan', to: '/services' },
  { label: 'Portofolio', to: '/work' },
  { label: 'Tentang', to: '/about' },
  { label: 'Blog', to: '/blog' },
]

export const stats = [
  { value: '50+', label: 'Proyek selesai' },
  { value: '30+', label: 'Klien puas' },
  { value: '99.9%', label: 'Uptime aplikasi terkelola' },
  { value: '4+', label: 'Tahun pengalaman' },
]

export const process = [
  {
    step: '01',
    title: 'Ngobrol kebutuhan',
    text: 'Anda cerita soal usaha, target pelanggan, dan hasil yang diharapkan. Kami bantu tentukan apa saja yang perlu dibuat.',
  },
  {
    step: '02',
    title: 'Gambar denahnya',
    text: 'Kami susun struktur halaman, wireframe, dan alur pemakaian, lengkap dengan estimasi waktu dan biaya.',
  },
  {
    step: '03',
    title: 'Desain tampilan',
    text: 'Warna, font, dan tata letak dirancang sampai jadi prototype yang bisa Anda klik, coba, dan revisi.',
  },
  {
    step: '04',
    title: 'Bangun dan uji',
    text: 'Desain yang sudah disetujui masuk ke tahap coding, lalu kami uji di berbagai ukuran layar dan perangkat.',
  },
  {
    step: '05',
    title: 'Online dan dirawat',
    text: 'Kami pasang domain dan hosting sampai website bisa diakses. Setelah itu tersedia paket maintenance.',
  },
]

export const reasons = [
  {
    title: 'Biaya dan jadwal tidak melebar',
    text: 'Isi pekerjaan disepakati di awal, jadi Anda tahu apa yang dibayar dan kapan selesainya.',
  },
  {
    title: 'Hasilnya sama dengan desainnya',
    text: 'Desainer dan developer kami bekerja dalam satu tim, dengan rancangan yang sama di depan mata.',
  },
  {
    title: 'Progres dilaporkan tiap minggu',
    text: 'Anda bisa bertanya langsung ke orang yang mengerjakan, tanpa lewat banyak perantara.',
  },
  {
    title: 'Tetap dibantu setelah online',
    text: 'Kalau ada bug, perlu update, atau mau menambah fitur, Anda tahu harus menghubungi siapa.',
  },
]

export const techStack = [
  'React',
  'Next.js',
  'Vue',
  'Laravel',
  'Node.js',
  'Flutter',
  'React Native',
  'Tailwind CSS',
  'PostgreSQL',
  'Firebase',
  'Figma',
  'Docker',
]

export const testimonials = [
  {
    quote:
      'Denah Coding mengubah ide yang masih berantakan menjadi aplikasi web yang cepat dan rapi. Tahap blueprint saja sudah menghemat banyak waktu revisi.',
    name: 'Rina Kartika',
    role: 'Founder, Lumbung Tani',
  },
  {
    quote:
      'Perbaikan UI/UX dari mereka menaikkan rating aplikasi kami dari 3.6 menjadi 4.7. Komunikasinya jelas dan selalu tepat waktu.',
    name: 'Andi Pratama',
    role: 'Product Manager, KlinikKu',
  },
  {
    quote:
      'Sudah lebih dari setahun pakai paket maintenance mereka, nol kendala downtime dan responnya cepat setiap ada permintaan.',
    name: 'Sarah Wijaya',
    role: 'Operations Lead, Batik Nusantara',
  },
]

export const pricing = [
  {
    name: 'Starter',
    badge: 'Hemat',
    description: 'Cocok untuk UMKM, portofolio, atau landing page promosi satu halaman.',
    originalPrice: 'Rp 1.500.000',
    price: 'Rp 700.000',
    note: 'Estimasi 5 sampai 7 hari kerja',
    featured: false,
    features: [
      '1 halaman landing page responsif',
      'Desain modern & mobile friendly',
      'Integrasi tombol WhatsApp & sosial media',
      'Optimasi kecepatan & SEO dasar',
      'Gratis revisi minor 2×',
    ],
    cta: 'Pilih Starter',
  },
  {
    name: 'Bisnis',
    badge: 'Paling Populer',
    description: 'Pilihan terbaik untuk company profile profesional dan bisnis berkembang.',
    originalPrice: 'Rp 3.500.000',
    price: 'Rp 1.900.000',
    note: 'Estimasi 2 sampai 3 minggu',
    featured: true,
    features: [
      'Hingga 5 halaman kustom',
      'Desain UI/UX eksklusif & konsisten',
      'Form kontak & integrasi WhatsApp',
      'Optimasi kecepatan & SEO on-page',
      'Gratis setup domain & hosting*',
      'Garansi maintenance 1 bulan',
    ],
    cta: 'Pilih Bisnis',
  },
  {
    name: 'Custom',
    badge: 'Fleksibel',
    description: 'Untuk toko online, sistem internal, dashboard, atau aplikasi mobile.',
    originalPrice: null,
    price: 'Hubungi Kami',
    note: 'Estimasi menyesuaikan scope',
    featured: false,
    features: [
      'Web app / e-commerce / aplikasi mobile',
      'Arsitektur & database kustom',
      'Panel admin & integrasi API',
      'Riset UI/UX & prototype interaktif',
      'Pengujian lintas perangkat menyeluruh',
      'Opsi maintenance jangka panjang',
    ],
    cta: 'Konsultasi Gratis',
  },
]

export const faqs = [
  {
    q: 'Berapa lama waktu pengerjaan satu proyek?',
    a: 'Website company profile biasanya memakan waktu 3 sampai 6 minggu. Aplikasi web atau mobile berkisar 2 sampai 4 bulan tergantung scope. Estimasi pastinya kami berikan setelah tahap diskusi awal.',
  },
  {
    q: 'Berapa biayanya?',
    a: 'Setiap proyek memiliki kebutuhan yang berbeda. Setelah konsultasi gratis, kami kirimkan proposal harga transparan per fitur agar Anda tahu persis apa yang Anda bayar.',
  },
  {
    q: 'Apakah bisa melanjutkan atau memperbaiki kode yang sudah ada?',
    a: 'Bisa. Kami terbiasa mengambil alih, mengaudit, dan mengembangkan produk yang sudah berjalan, mulai dari perbaikan bug hingga redesign total.',
  },
  {
    q: 'Apa yang terjadi setelah aplikasi rilis?',
    a: 'Anda bisa memilih paket maintenance kami yang mencakup monitoring, pembaruan keamanan, backup rutin, perbaikan bug, dan penambahan fitur kecil.',
  },
]
