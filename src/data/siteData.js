export const CONTACT_INFO = {
  brand: 'CreativeHub',
  tagline: 'Turning Ideas Into Reality',
  email: 'creativehubteam0@gmail.com',
  phones: [
    {
      display: '+91 90431 57797',
      raw: '9043157797',
      tel: 'tel:+919043157797',
      whatsapp:
        'https://wa.me/919043157797?text=Hi%20CreativeHub%20Team%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.',
    },
    {
      display: '+91 87789 09326',
      raw: '8778909326',
      tel: 'tel:+918778909326',
      whatsapp:
        'https://wa.me/918778909326?text=Hi%20CreativeHub%20Team%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.',
    },
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'works', label: 'Our Works' },
  { id: 'why-us', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact Us' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover & Scope',
    description:
      'We listen closely to your goals, academic guidelines, or business requirements and map out clear deliverables.',
  },
  {
    step: '02',
    title: 'Design & Prototype',
    description:
      'We craft clean wireframes and responsive UI layouts focused on usability, visual polish, and clarity.',
  },
  {
    step: '03',
    title: 'Develop & Test',
    description:
      'We build with modern, well-structured code and test across mobile, tablet, and desktop breakpoints.',
  },
  {
    step: '04',
    title: 'Deliver & Support',
    description:
      'We hand over your finished solution with clear walkthroughs, documentation, and ongoing assistance.',
  },
];

export const SERVICES = [
  {
    id: 'website-development',
    icon: 'Globe',
    title: 'Website Development',
    description:
      'Fast, responsive, and modern business websites, portfolios, and landing pages engineered for clean performance and strong first impressions.',
    highlights: [
      'Mobile-first responsive layouts',
      'SEO-friendly semantic structure',
      'Clean UI & fast load speeds',
    ],
  },
  {
    id: 'web-applications',
    icon: 'Layers',
    title: 'Web Applications',
    description:
      'Custom full-stack web applications with intuitive dashboards, authentication, database integration, and scalable architecture.',
    highlights: [
      'Interactive React frontends',
      'REST APIs & database modeling',
      'Role-based dashboards & workflows',
    ],
  },
  {
    id: 'college-projects',
    icon: 'BookOpen',
    title: 'College Projects',
    description:
      'Practical, well-organized mini and semester academic projects built with readable code so students can understand and present confidently.',
    highlights: [
      'Clear, modular source code',
      'Setup & execution walkthroughs',
      'Aligned with syllabus requirements',
    ],
  },
  {
    id: 'final-year-projects',
    icon: 'GraduationCap',
    title: 'Final Year Projects',
    description:
      'End-to-end capstone software projects from topic finalization and architecture to full working implementation and documentation support.',
    highlights: [
      'Complete working software system',
      'Architecture & report guidance',
      'Viva preparation & code explanation',
    ],
  },
  {
    id: 'ui-ux-design',
    icon: 'Palette',
    title: 'UI/UX Design',
    description:
      'User-centered interface design, wireframing, and cohesive design systems that make digital products effortless and enjoyable to use.',
    highlights: [
      'Wireframes & interactive flows',
      'Accessible typography & color systems',
      'Developer-ready UI components',
    ],
  },
];

export const WORK_CATEGORIES = ['All', 'Websites', 'Web Apps', 'Academic Projects', 'UI/UX'];

export const WORKS = [
  {
    id: 'campusflow-erp',
    title: 'CampusFlow Academic Portal',
    category: 'Academic Projects',
    mockupType: 'portal',
    image: '/images/work-campusflow.jpg',
    imageAlt: 'CampusFlow Academic Portal dashboard displayed on a modern laptop',
    summary:
      'A unified student and faculty management system for attendance tracking, assignment submissions, and internal assessment reports.',
    details:
      'Designed as a full-stack academic project blueprint featuring role-based views for students, faculty, and administrators. Includes automated attendance percentage calculations, timetable scheduling, and exportable semester summaries.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Role-based login for Admin, Faculty, and Students',
      'Real-time attendance tracking and low-attendance alerts',
      'Assignment upload portal with deadline management',
      'Responsive dashboard optimized for desktop and mobile',
    ],
  },
  {
    id: 'medisync-scheduler',
    title: 'MediSync Clinic Web App',
    category: 'Web Apps',
    mockupType: 'clinic',
    image: '/images/work-medisync.jpg',
    imageAlt: 'MediSync clinic appointment scheduling web application interface',
    summary:
      'An appointment booking and patient queue management web application tailored for clinics and diagnostic centers.',
    details:
      'Built to streamline clinic workflows with slot availability calendars, digital token generation, doctor schedules, and structured visit history tracking.',
    stack: ['React', 'Vite', 'REST API', 'PostgreSQL'],
    features: [
      'Live doctor availability and time-slot booking',
      'Digital queue status and appointment reminders',
      'Clean patient profile and consultation notes view',
      'Admin panel for managing doctors and clinic hours',
    ],
  },
  {
    id: 'greenleaf-commerce',
    title: 'GreenLeaf Organic Storefront',
    category: 'Websites',
    mockupType: 'commerce',
    image: '/images/work-greenleaf.jpg',
    imageAlt: 'GreenLeaf organic e-commerce storefront on laptop and mobile',
    summary:
      'A clean, conversion-focused e-commerce website featuring category filtering, instant cart updates, and mobile-friendly checkout flows.',
    details:
      'Crafted with modern CSS architecture and fast client-side navigation. Highlights product freshness, transparent pricing, and effortless browsing on smartphones.',
    stack: ['React', 'CSS3', 'Responsive UI', 'Vite'],
    features: [
      'Dynamic category and search filtering',
      'Slide-over shopping cart with live totals',
      'Mobile-optimized product detail cards',
      'Fast page load performance and semantic SEO markup',
    ],
  },
  {
    id: 'smarttrack-capstone',
    title: 'SmartTrack Expense & Budget System',
    category: 'Academic Projects',
    mockupType: 'analytics',
    image: '/images/work-smarttrack.jpg',
    imageAlt: 'SmartTrack expense and budget analytics dashboard in dark emerald UI',
    summary:
      'A final-year capstone web application with interactive spending charts, monthly budget limits, and categorized financial insights.',
    details:
      'Engineered with clear modular code and comprehensive documentation, making it easy to demonstrate core software engineering principles during project reviews.',
    stack: ['React', 'Python', 'FastAPI', 'SQLite'],
    features: [
      'Interactive category-wise spending visualization',
      'Monthly budget targets with threshold warnings',
      'CSV import/export for personal expense records',
      'Clean RESTful backend with structured documentation',
    ],
  },
  {
    id: 'finpulse-design-system',
    title: 'FinPulse Mobile & Web UI Kit',
    category: 'UI/UX',
    mockupType: 'uikit',
    image: '/images/work-finpulse.jpg',
    imageAlt: 'FinPulse mobile and web UI/UX design system components',
    summary:
      'A cohesive multi-screen UI/UX design system built for modern financial tracking apps with accessible contrast and reusable components.',
    details:
      'Focused on information hierarchy, clean typography, and intuitive navigation patterns across both mobile and web breakpoints.',
    stack: ['UI/UX', 'Design System', 'Wireframing', 'Prototyping'],
    features: [
      'Consistent color tokens and typography scale',
      'Interactive onboarding and dashboard prototypes',
      'WCAG-conscious contrast and readable data cards',
      'Component specs ready for frontend implementation',
    ],
  },
  {
    id: 'craftspace-agency',
    title: 'CraftSpace Studio Website',
    category: 'Websites',
    mockupType: 'studio',
    image: '/images/work-craftspace.jpg',
    imageAlt: 'CraftSpace architecture and interior design portfolio website',
    summary:
      'A modern architecture and interior design portfolio website combining bold typography, project galleries, and direct inquiry workflows.',
    details:
      'Designed to showcase visual work without clutter, pairing smooth scroll animations with responsive grids and fast image-free SVG accents.',
    stack: ['React', 'Vite', 'Modern CSS', 'UX Design'],
    features: [
      'Editorial layout with smooth section transitions',
      'Filterable portfolio gallery with detail previews',
      'Validated inquiry form with instant feedback',
      'Fully responsive from small phones to wide monitors',
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    icon: 'Code2',
    title: 'Clean, Maintainable Code',
    description:
      'Every project is written with well-organized, readable code and modern best practices—never messy templates or fragile shortcuts.',
  },
  {
    icon: 'Smartphone',
    title: 'Responsive Across Every Device',
    description:
      'We design and test carefully for mobile phones, tablets, and desktops so your site or application feels natural on every screen.',
  },
  {
    icon: 'Compass',
    title: 'Tailored for Businesses & Students',
    description:
      'Whether you need a production-ready company website or a well-documented final year project, we adapt our workflow to your exact goals.',
  },
  {
    icon: 'MessageSquareCheck',
    title: 'Direct, Transparent Communication',
    description:
      'Work directly with our development team over WhatsApp, phone, or email with regular progress updates and zero guesswork.',
  },
  {
    icon: 'FileText',
    title: 'Clear Walkthroughs & Guidance',
    description:
      'We explain how your project works—from architecture to setup—so you can manage, extend, or present it with complete confidence.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Reliable On-Time Delivery',
    description:
      'We respect deadlines and milestones, keeping scope clear and delivering tested, complete work without unfinished sections.',
  },
];
