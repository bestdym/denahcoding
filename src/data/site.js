export const site = {
  name: 'Denah Coding',
  tagline: 'Merancang produk digital yang bekerja nyata.',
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

export const navLinks = [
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
    title: 'Discover',
    text: 'Kami mendiskusikan kebutuhan, meriset target pengguna dan kompetitor, lalu menyepakati tujuan dan scope proyek.',
    activities: ['Diskusi kebutuhan', 'Riset target user & kompetitor', 'Penentuan tujuan & scope'],
  },
  {
    step: '02',
    title: 'Blueprint',
    text: 'Menyusun struktur halaman, wireframe, user flow, serta roadmap teknis lengkap dengan estimasi waktu dan biaya.',
    activities: ['Struktur halaman & wireframe', 'User flow & roadmap teknis', 'Estimasi waktu & biaya'],
  },
  {
    step: '03',
    title: 'Design',
    text: 'Merancang UI/UX yang rapi dan konsisten, panduan gaya warna serta font, dan prototype yang bisa direvisi.',
    activities: ['Desain antarmuka UI/UX', 'Panduan gaya (warna & font)', 'Prototype interaktif siap revisi'],
  },
  {
    step: '04',
    title: 'Build & Test',
    text: 'Pengembangan frontend dan backend, integrasi sistem, pengujian di berbagai perangkat, hingga revisi akhir.',
    activities: ['Coding frontend & backend', 'Integrasi API & sistem', 'Uji lintas perangkat & revisi'],
  },
  {
    step: '05',
    title: 'Launch & Grow',
    text: 'Deploy ke server dengan domain dan hosting, lalu dilanjutkan maintenance, monitoring, backup, serta optimasi.',
    activities: ['Deploy, domain & hosting', 'Maintenance, monitoring & backup', 'Optimasi kecepatan & SEO'],
  },
]

export const reasons = [
  {
    title: 'Berawal dari rencana yang jelas',
    text: 'Setiap proyek dimulai dengan blueprint matang, sehingga scope, jadwal, dan biaya tetap terkendali.',
  },
  {
    title: 'Desain + coding dalam satu tim',
    text: 'Desainer dan developer bekerja berdampingan, jadi hasil akhir selalu sesuai dengan desain yang Anda setujui.',
  },
  {
    title: 'Komunikasi transparan',
    text: 'Laporan progres rutin setiap minggu dan jalur komunikasi langsung dengan tim yang mengerjakan produk Anda.',
  },
  {
    title: 'Partner jangka panjang',
    text: 'Kami tidak menghilang setelah rilis. Layanan maintenance menjaga produk Anda tetap aman dan berkembang.',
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
