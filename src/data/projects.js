// `client` boleh dikosongkan, barisnya tidak akan ditampilkan.
export const projects = [
  {
    slug: 'ruanggeo',
    title: 'RuangGeo',
    category: 'Aplikasi Mobile',
    client: 'Tim peneliti Universitas Peradaban',
    year: '2026',
    summary: 'Aplikasi belajar geometri untuk siswa SMP dengan model 3D, AR, dan kuis.',
    challenge:
      'Bangun ruang sulit dibayangkan kalau hanya dilihat dari gambar datar di buku. Siswa perlu cara untuk memutar dan melihat bentuknya dari semua sisi.',
    solution:
      'Kami membuat aplikasi Flutter yang menampilkan bangun ruang sebagai model 3D. Siswa bisa memutarnya, melihat jaring-jaringnya, atau memindai kode QR untuk membuka modelnya.',
    features: ['Model 3D dan mode AR', 'Pindai QR untuk membuka objek', 'Rumus bangun ruang dan datar', 'Kuis dan skor siswa'],
    tags: ['Flutter', 'Supabase', 'AR'],
    image: '/projects/ruanggeo.webp',
  },
  {
    slug: 'ardibangun',
    title: 'Karang Taruna Ardibangun',
    category: 'Website',
    client: 'Karang Taruna Ardibangun',
    year: '2026',
    summary: 'Portal organisasi pemuda untuk agenda, laporan kas, berita, dan aspirasi warga.',
    challenge:
      'Agenda, catatan kas, pengumuman, dan masukan warga perlu dikumpulkan di satu tempat yang bisa dibuka siapa saja dan mudah diperbarui pengurus.',
    solution:
      'Kami membuat portal publik untuk warga dan dashboard terpisah untuk pengurus. Semua isi situs, termasuk foto kegiatan, diatur lewat dashboard.',
    features: ['Laporan kas terbuka', 'Agenda dan berita', 'Kotak aspirasi warga', 'Dashboard pengurus dan undian arisan'],
    tags: ['React', 'TypeScript', 'Supabase'],
    image: '/projects/ardibangun.webp',
  },
  {
    slug: 'napnap',
    title: 'Nap Nap',
    category: 'Aplikasi Mobile',
    year: '2026',
    summary: 'Alarm berbasis lokasi yang berbunyi saat Anda sudah dekat dengan tujuan.',
    challenge:
      'Tertidur di perjalanan sering berakhir dengan tujuan yang terlewat. Alarm biasa tidak membantu karena waktu tibanya bisa berubah.',
    solution:
      'Kami membuat alarm yang mengikuti lokasi, bukan jam. Pengguna menandai tujuan di peta dan menentukan radiusnya, lalu aplikasi memantau GPS di latar belakang.',
    features: ['Pilih tujuan langsung di peta', 'Radius alarm bisa diatur', 'Muncul di layar terkunci', 'Mode hemat baterai'],
    tags: ['Flutter', 'Riverpod', 'GPS'],
    image: '/projects/napnap.webp',
  },
  {
    slug: 'kokorokara',
    title: 'Kokorokara',
    category: 'Website',
    client: 'Kokorokara',
    year: '2026',
    summary: 'Website katalog untuk toko buket bunga, lengkap dengan dashboard produk.',
    challenge:
      'Toko bunga perlu etalase online yang tampil rapi, dengan produk dan harga yang bisa diganti sendiri tanpa menyentuh kode.',
    solution:
      'Kami membuat website katalog dengan pencarian dan filter kategori, ditambah dashboard admin untuk mengelola produk, kategori, dan pengaturan toko.',
    features: ['Katalog dengan pencarian dan filter', 'Kelola produk dan kategori', 'Unggah foto produk', 'Kontak WhatsApp dan Instagram'],
    tags: ['Vue', 'Tailwind CSS', 'Supabase'],
    image: '/projects/kokorokara.webp',
  },
  {
    slug: 'jadwal-sholat',
    title: 'Jadwal Sholat & Arah Kiblat',
    category: 'Aplikasi Mobile',
    year: '2026',
    summary: 'Jadwal sholat sesuai lokasi pengguna, dengan hitung mundur dan kompas kiblat.',
    challenge:
      'Waktu sholat berbeda di tiap lokasi. Pengguna perlu jadwal yang menyesuaikan tempatnya, termasuk saat sedang bepergian.',
    solution:
      'Kami membuat aplikasi Flutter yang menghitung jadwal langsung di ponsel dari koordinat GPS, tanpa database. Arah kiblat dibaca dari sensor kompas.',
    features: ['Jadwal mengikuti lokasi GPS', 'Hitung mundur sholat berikutnya', 'Kalender jadwal sebulan', 'Kompas arah kiblat'],
    tags: ['Flutter', 'GPS', 'Sensor kompas'],
    image: '/projects/jadwal-sholat.webp',
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
