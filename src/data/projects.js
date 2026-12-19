export const projects = [
  {
    slug: 'lumbung-tani',
    title: 'Lumbung Tani',
    category: 'Web App',
    client: 'Lumbung Tani',
    year: '2026',
    summary: 'A marketplace connecting local farmers directly with restaurants and retailers.',
    challenge:
      'Farmers relied on middlemen and paper records, leading to unfair prices and lost orders.',
    solution:
      'We designed and built a web marketplace with real-time stock, order tracking, and a simple seller dashboard optimized for low-end devices.',
    results: ['3× more direct orders', '40% higher farmer margins', '1,200+ active sellers'],
    tags: ['Next.js', 'Laravel', 'PostgreSQL'],
    color: 'from-sage-400 to-sage-700',
  },
  {
    slug: 'klinikku',
    title: 'KlinikKu',
    category: 'Mobile App',
    client: 'KlinikKu Health',
    year: '2026',
    summary: 'Clinic booking and telemedicine app for patients and doctors.',
    challenge: 'Patients waited hours in queues and the existing app had a confusing booking flow.',
    solution:
      'A full UX redesign plus a new Flutter app with queue estimation, online booking, and video consultations.',
    results: ['Rating 3.6 → 4.7', '65% less waiting time', '50k+ downloads'],
    tags: ['Flutter', 'Firebase', 'UI/UX'],
    color: 'from-slate-brand-500 to-slate-brand-900',
  },
  {
    slug: 'batik-nusantara',
    title: 'Batik Nusantara',
    category: 'E-commerce',
    client: 'Batik Nusantara',
    year: '2025',
    summary: 'Headless e-commerce store for a heritage batik brand.',
    challenge: 'Slow legacy store with poor mobile experience and frequent downtime during sales.',
    solution:
      'Migrated to a headless architecture with a fast storefront, plus an ongoing maintenance plan.',
    results: ['2.4s → 0.9s load time', '+80% mobile conversion', 'Zero downtime in 12 months'],
    tags: ['React', 'Node.js', 'Maintenance'],
    color: 'from-sage-600 to-slate-brand-800',
  },
  {
    slug: 'sekolahpintar',
    title: 'SekolahPintar',
    category: 'UI/UX Design',
    client: 'SekolahPintar',
    year: '2025',
    summary: 'Design system and LMS interface for an online learning platform.',
    challenge: 'Inconsistent UI across 40+ screens made the platform hard to learn and maintain.',
    solution:
      'Research with teachers and students, a new information architecture, and a scalable design system in Figma.',
    results: ['120+ reusable components', '35% faster task completion', 'Dev handoff time halved'],
    tags: ['Figma', 'Design System', 'Research'],
    color: 'from-sage-300 to-sage-600',
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
