export const projects = [
  {
    slug: 'lumbung-tani',
    title: 'Lumbung Tani',
    category: 'Web App',
    client: 'Lumbung Tani',
    year: '2026',
    summary: 'Marketplace yang menghubungkan petani lokal langsung dengan restoran dan peritel.',
    challenge:
      'Petani sebelumnya bergantung pada perantara dan pencatatan kertas, sehingga harga tidak transparan dan pesanan sering tercecer.',
    solution:
      'Kami merancang dan membangun marketplace web dengan stok real-time, pelacakan pesanan, serta dashboard penjual ringan untuk perangkat berspesifikasi rendah.',
    results: ['3× lebih banyak pesanan langsung', 'Margin petani naik 40%', '1.200+ penjual aktif'],
    tags: ['Next.js', 'Laravel', 'PostgreSQL'],
    color: 'from-sage-400 to-sage-700',
  },
  {
    slug: 'klinikku',
    title: 'KlinikKu',
    category: 'Mobile App',
    client: 'KlinikKu Health',
    year: '2026',
    summary: 'Aplikasi booking klinik dan telemedisin untuk pasien dan dokter.',
    challenge: 'Pasien harus mengantre berjam-jam dan alur booking pada aplikasi lama membingungkan.',
    solution:
      'Redesign UX menyeluruh ditambah aplikasi Flutter baru dengan estimasi antrean, booking online, dan konsultasi video.',
    results: ['Rating 3.6 → 4.7', 'Waktu tunggu turun 65%', '50rb+ unduhan'],
    tags: ['Flutter', 'Firebase', 'UI/UX'],
    color: 'from-slate-brand-500 to-slate-brand-900',
  },
  {
    slug: 'batik-nusantara',
    title: 'Batik Nusantara',
    category: 'E-commerce',
    client: 'Batik Nusantara',
    year: '2025',
    summary: 'Toko online modern berbasis headless untuk brand batik lokal.',
    challenge: 'Toko lama lambat dibuka, kurang nyaman di ponsel, dan sering down saat promo besar.',
    solution:
      'Migrasi ke arsitektur headless dengan tampilan depan super cepat, disertai paket maintenance berkelanjutan.',
    results: ['Load time 2.4d → 0.9d', 'Konversi mobile +80%', 'Nol downtime dalam 12 bulan'],
    tags: ['React', 'Node.js', 'Maintenance'],
    color: 'from-sage-600 to-slate-brand-800',
  },
  {
    slug: 'sekolahpintar',
    title: 'SekolahPintar',
    category: 'UI/UX Design',
    client: 'SekolahPintar',
    year: '2025',
    summary: 'Design system dan antarmuka LMS untuk platform belajar online.',
    challenge: 'Tampilan tidak konsisten di lebih dari 40 layar membuat platform sulit dipelajari dan dirawat.',
    solution:
      'Riset bersama guru dan siswa, arsitektur informasi baru, serta design system rapi di Figma.',
    results: ['120+ komponen siap pakai', 'Tugas selesai 35% lebih cepat', 'Waktu handoff dev terpangkas separuh'],
    tags: ['Figma', 'Design System', 'Research'],
    color: 'from-sage-300 to-sage-600',
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
