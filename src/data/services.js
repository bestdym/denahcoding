export const services = [
  {
    slug: 'web-development',
    icon: 'web',
    title: 'Web Development',
    short: 'Fast, scalable websites and web apps — from company profiles to complex dashboards.',
    description:
      'We build modern websites and web applications that load fast, rank well, and scale with your business. Whether you need a company profile, an e-commerce store, or a custom internal system, we engineer it with clean architecture and maintainable code.',
    features: [
      'Company profile & landing pages',
      'E-commerce & booking platforms',
      'Custom dashboards & admin panels',
      'API development & third-party integrations',
      'SEO-friendly, performance-optimized builds',
      'CMS integration for easy content updates',
    ],
    stack: ['React', 'Next.js', 'Vue', 'Laravel', 'Node.js', 'PostgreSQL'],
  },
  {
    slug: 'mobile-apps',
    icon: 'mobile',
    title: 'Mobile App Development',
    short: 'Cross-platform iOS & Android apps that feel native and are a joy to use.',
    description:
      'From MVP to production, we develop mobile apps for iOS and Android using cross-platform technology — one codebase, native performance, and faster time to market.',
    features: [
      'iOS & Android from a single codebase',
      'MVP development for startups',
      'Offline-first & real-time features',
      'Push notifications & in-app payments',
      'App Store & Play Store publishing',
      'Backend & API for your app',
    ],
    stack: ['Flutter', 'React Native', 'Firebase', 'Node.js', 'Supabase'],
  },
  {
    slug: 'ui-ux-design',
    icon: 'design',
    title: 'UI/UX Design',
    short: 'Research-driven interfaces that are beautiful, intuitive, and convert.',
    description:
      'Good design is a blueprint for good products. We combine user research, information architecture, and visual craft to design interfaces people understand instantly — and love coming back to.',
    features: [
      'User research & persona mapping',
      'User flows & information architecture',
      'Wireframes & interactive prototypes',
      'High-fidelity UI design',
      'Design systems & component libraries',
      'Usability testing & UX audits',
    ],
    stack: ['Figma', 'FigJam', 'Maze', 'Framer'],
  },
  {
    slug: 'maintenance',
    icon: 'maintenance',
    title: 'Maintenance & Support',
    short: 'Keep your product secure, fast, and up to date — long after launch.',
    description:
      'Software is never “done”. Our maintenance plans keep your web and mobile apps healthy with proactive monitoring, security patches, backups, and continuous improvements.',
    features: [
      '24/7 uptime monitoring',
      'Security patches & dependency updates',
      'Automated backups & recovery',
      'Bug fixing with guaranteed response times',
      'Performance optimization',
      'Monthly reports & small feature updates',
    ],
    stack: ['Docker', 'GitHub Actions', 'Sentry', 'Cloudflare', 'AWS'],
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
