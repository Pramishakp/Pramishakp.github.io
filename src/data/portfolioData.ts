import {
  CareerMilestone,
  CaseStudyData,
  CaseStudyId,
  CertificateData,
  ExperienceCardData,
  SkillMatrixCardData,
  StackTechItem,
} from '../types/portfolio';

export const IMAGES = {
  heroWorkspace: '/src/assets/images/hero_workspace_1797504967707.jpg',
  ourBasketArt: '/assets/aistudio/ourbasket_art.jpg_baa493b5.jpeg',
  famBloomArt: '/assets/aistudio/togetherwell_art.jpg_35d6879d.jpeg',
} as const;

export const PROFILE = {
  name: 'Pramisha K P',
  role: 'Software developer.',
  email: 'pramishakp1995@gmail.com',
  location: 'Kochi, Kerala, India',
  shortLocation: 'Kochi, Kerala · Open to opportunities',
  linkedinUrl: 'https://www.linkedin.com/in/pramisha-k-p-54b7a617b',
  linkedinLabel: 'linkedin.com/in/pramisha-k-p-54b7a617b',
  githubUrl: 'https://github.com/Pramishakp',
  githubLabel: 'github.com/Pramishakp',
  gumroadUrl: 'https://pramil.gumroad.com',
  gumroadLabel: 'pramil.gumroad.com',
} as const;

export const STACK_TECH_ITEMS: StackTechItem[] = [
  {
    id: 'php',
    label: '<?php',
    description:
      'Core PHP — Built backend application logic, relational schemas, and secure web modules across freelance projects.',
    positionClass: 'top-2 left-2 sm:-left-3',
  },
  {
    id: 'laravel',
    label: 'Laravel',
    description:
      'Laravel — Designed database structures and wrote complex SQL queries at Signtech.',
    positionClass: '-top-1 left-1/2 -translate-x-1/2',
  },
  {
    id: 'codeigniter',
    label: 'CodeIgniter',
    description:
      'CodeIgniter — Developed backend modules and debugged existing web applications at Minnitz 360.',
    positionClass: 'top-1/4 right-2 sm:-right-3',
  },
  {
    id: 'js',
    label: '{ js }',
    description:
      'JavaScript & TypeScript — Built interactive client-side features, AJAX/JSON flows, and React 19 full-stack PWAs.',
    positionClass: 'bottom-1/4 right-2 sm:-right-3',
  },
  {
    id: 'python',
    label: 'python()',
    description:
      'Core Python — Hands-on core Python experience and Learnbay data science coursework.',
    positionClass: '-bottom-1 left-1/2 -translate-x-1/2',
  },
  {
    id: 'django',
    label: 'Django',
    description:
      'Django — Built academic web applications with structured models and views for college juniors.',
    positionClass: 'bottom-1/4 left-2 sm:-left-3',
  },
];

export const DEFAULT_STACK_DESC =
  'Select a stack card above to inspect where I’ve used it.';

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    key: 'signtech',
    period: 'Oct 2019 – Apr 2023',
    shortTitle: 'Signtech',
    subtitle: 'Freelance development',
    kind: 'Freelance · Thrissur',
    title: 'Signtech',
    description:
      'Developed web applications using PHP, Laravel, and MySQL, with work on application logic, database structures, and SQL queries.',
    tags: ['PHP', 'Laravel', 'MySQL'],
    highlights: [
      'Designed database schemas and wrote complex SQL queries.',
      'Followed coding standards and security practices in web development.',
      'Mentored junior developers on coding standards, Git, and code review practices.',
    ],
  },
  {
    key: 'minnitz',
    period: 'Dec 2019 – 2023',
    shortTitle: 'Minnitz 360',
    subtitle: 'Concurrent freelance',
    kind: 'Freelance · Thrissur',
    title: 'Minnitz 360',
    description:
      'Developed backend logic and web modules using PHP, CodeIgniter, JavaScript, and SQL databases.',
    tags: ['PHP', 'CodeIgniter', 'JavaScript', 'SQL'],
    highlights: [
      'Collaborated with cross-functional development teams.',
      'Troubleshot and debugged existing web applications.',
      'Worked on application performance and reliability.',
    ],
  },
  {
    key: 'python',
    period: 'Additional work',
    shortTitle: 'Python & Django',
    subtitle: 'Core Python · Academic',
    kind: 'Core Python · Academic Django projects',
    title: 'Python & Django projects',
    description:
      'Hands-on core Python experience and Django-based academic projects developed for college juniors.',
    tags: ['Core Python', 'Django', 'Academic projects'],
    highlights: [
      'Developed Django-based academic projects for college juniors.',
      'Additional learning in Python for data science, statistics, and machine learning.',
      'Interested in suitable Python and junior Django opportunities.',
    ],
  },
  {
    key: 'independent',
    period: 'Jan 2025 – Present',
    shortTitle: 'Independent work',
    subtitle: 'OurBasket & FamBloom',
    kind: 'Independent full-stack PWAs · Jan 2025 – Present',
    title: 'OurBasket & FamBloom',
    description:
      'Prototyped initially with ChatGPT Codex (OurBasket & TogetherWell), then redesigned in Stitch and rebuilt in Google AI Studio as full-stack React 19, Express, Firebase, and Gemini-powered PWAs.',
    tags: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Express', 'Firebase', 'Gemini API'],
    highlights: [
      'OurBasket: Offline-first household shopping PWA with Gemini OCR receipt digitizer, unit-rate pack comparator, smart pantry restock, and budget analytics.',
      'FamBloom (evolved from TogetherWell): Clinical-grade cycle & biomarker PWA with ACOG/FIGO modeling, Recharts vitals, encrypted partner sync, and TWA Play Store readiness.',
      'End-to-end AI workflow: Initial logic exploration in ChatGPT Codex → UI architecture in Stitch → Full-stack production builds in Google AI Studio.',
    ],
  },
];

export const EXPERIENCE_CARDS: ExperienceCardData[] = [
  {
    id: 'signtech',
    category: 'php',
    kind: 'Freelance · Thrissur',
    kindAccent: 'primary',
    period: 'Oct 2019 – Apr 2023',
    title: 'Signtech',
    summary:
      'Developed web applications using PHP, Laravel, and MySQL, with core focus on application logic, database structures, and SQL query optimization.',
    bullets: [
      'Designed relational database schemas and wrote complex SQL queries.',
      'Followed coding standards and security practices in web development.',
      'Mentored junior developers on coding standards, Git workflows, and code review practices.',
    ],
    tags: ['PHP', 'Laravel', 'MySQL', 'Git'],
  },
  {
    id: 'minnitz',
    category: 'php',
    kind: 'Concurrent Freelance · Thrissur',
    kindAccent: 'primary',
    period: 'Dec 2019 – 2023',
    title: 'Minnitz 360',
    summary:
      'Developed backend logic and modular web features using PHP, CodeIgniter, JavaScript, HTML5, CSS3, and SQL databases.',
    bullets: [
      'Collaborated with cross-functional development teams on feature delivery.',
      'Troubleshot and debugged existing web applications in production.',
      'Improved application performance, query efficiency, and day-to-day reliability.',
    ],
    tags: ['PHP', 'CodeIgniter', 'JavaScript', 'SQL'],
  },
  {
    id: 'python-django',
    category: 'python',
    kind: 'Academic & Data Coursework',
    kindAccent: 'secondary',
    period: 'Completed · Past Projects',
    title: 'Python & Django Projects',
    summary:
      'Hands-on core Python experience and Django-based academic web applications built for college juniors, supplemented by formal data science training.',
    bullets: [
      'Built Django-based academic web applications with structured models and views.',
      'Completed Learnbay coursework in Python for data science, statistics, and machine learning.',
      'Actively seeking Python and junior Django backend engineering roles.',
    ],
    tags: ['Core Python', 'Django', 'PostgreSQL'],
  },
  {
    id: 'independent-fullstack',
    category: 'fullstack',
    kind: 'Independent Full-Stack PWAs',
    kindAccent: 'primary',
    period: 'Jan 2025 – Present',
    title: 'OurBasket & FamBloom',
    summary:
      'Started with ChatGPT Codex prototypes (OurBasket & TogetherWell), then redesigned in Stitch and rebuilt in Google AI Studio as full-stack React 19, Express, Firebase, and Gemini AI progressive web apps.',
    bullets: [
      'OurBasket: Engineered shared shopping stream, server-side Gemini OCR receipt digitizer, pack-size unit comparator, and offline multi-tab Firestore sync.',
      'FamBloom (formerly TogetherWell): Architected ACOG/FIGO cycle engine, longitudinal Recharts biomarker suite, 4-digit PIN encryption, and 1-page Clinician Brief exports.',
      'Packaged with Workbox PWA offline caching, haptics, and TWA readiness for Google Play Store deployment.',
    ],
    tags: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Express', 'Firebase', 'Gemini API'],
  },
];

export const SKILL_MATRIX_CARDS: SkillMatrixCardData[] = [
  {
    title: 'Backend & Web Frameworks',
    context: 'Production & Academic',
    contextAccent: 'primary',
    description:
      'Server-side application logic, REST proxying, MVC architecture, authentication, and secure API handling.',
    items: ['Core PHP', 'Laravel', 'CodeIgniter', 'Core Python', 'Django', 'Node.js / Express'],
  },
  {
    title: 'Frontend & Progressive Web',
    context: 'Web & Mobile PWA',
    contextAccent: 'primary',
    description:
      'Responsive interfaces, offline-first PWAs, data visualization, and mobile-first thumb-zone ergonomics.',
    items: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'JavaScript',
      'Recharts',
      'HTML5 / CSS3',
      'PWA / Workbox',
    ],
  },
  {
    title: 'Databases & Tooling',
    context: 'Data & Workflow',
    contextAccent: 'secondary',
    description:
      'Schema modeling, complex SQL querying, offline multi-tab Firestore persistence, and modern build pipelines.',
    items: ['MySQL', 'PostgreSQL', 'Firebase / Firestore', 'Vite 8', 'Git / GitHub'],
  },
  {
    title: 'AI Workflow, Design & Data Science',
    context: 'Architecture & Coursework',
    contextAccent: 'secondary',
    description:
      'End-to-end AI product engineering from Codex prototypes to Stitch UI systems, Google AI Studio builds, and Gemini API integrations.',
    items: [
      'Stitch',
      'Google AI Studio',
      'Gemini API (@google/genai)',
      'ChatGPT Codex',
      'Jupyter Notebook',
      'Google Colab',
      'Tableau & PowerBI',
    ],
  },
];

export const SKILL_TO_EXPERIENCE_IDS: Record<string, string[]> = {
  'Core PHP': ['signtech', 'minnitz'],
  Laravel: ['signtech'],
  CodeIgniter: ['minnitz'],
  'Core Python': ['python-django'],
  Django: ['python-django'],
  'Node.js / Express': ['independent-fullstack'],
  'React 19': ['independent-fullstack'],
  TypeScript: ['independent-fullstack'],
  'Tailwind CSS v4': ['independent-fullstack'],
  JavaScript: ['minnitz', 'independent-fullstack'],
  Recharts: ['independent-fullstack'],
  'HTML5 / CSS3': ['signtech', 'minnitz', 'independent-fullstack'],
  'PWA / Workbox': ['independent-fullstack'],
  MySQL: ['signtech', 'minnitz'],
  PostgreSQL: ['python-django'],
  'Firebase / Firestore': ['independent-fullstack'],
  'Vite 8': ['independent-fullstack'],
  'Git / GitHub': ['signtech', 'minnitz', 'independent-fullstack'],
  Stitch: ['independent-fullstack'],
  'Google AI Studio': ['independent-fullstack'],
  'Gemini API (@google/genai)': ['independent-fullstack'],
  'ChatGPT Codex': ['independent-fullstack'],
  'Jupyter Notebook': ['python-django'],
  'Google Colab': ['python-django'],
  'Tableau & PowerBI': ['python-django'],
};

export const CERTIFICATES: CertificateData[] = [
  {
    id: 'python-ds',
    category: 'python-ml',
    categoryLabel: 'Python',
    homeCategoryLabel: 'Python',
    title: 'Python for Data Science',
    issuer: 'Learnbay',
    issued: '9 Feb 2024',
    homeIssued: '9 February 2024',
    credentialId: '239nptbj',
    description:
      'Core Python programming, data structures, NumPy and Pandas data manipulation, and exploratory analysis workflows in Jupyter Notebook.',
  },
  {
    id: 'stats-ml',
    category: 'python-ml',
    categoryLabel: 'Statistics & ML',
    homeCategoryLabel: 'Statistics & machine learning',
    title: 'Statistics and Machine Learning for Data Science',
    issuer: 'Learnbay',
    issued: '24 May 2024',
    homeIssued: '24 May 2024',
    credentialId: '666oq79',
    description:
      'Probability distributions, statistical inference, regression, classification, and foundational machine-learning concepts.',
  },
  {
    id: 'tableau-powerbi',
    category: 'bi',
    categoryLabel: 'Data Visualization',
    homeCategoryLabel: 'Data visualisation',
    title: 'Tableau & PowerBi for Data Science & AI',
    issuer: 'Learnbay',
    issued: '5 Aug 2024',
    homeIssued: '5 August 2024',
    credentialId: '107142r8i',
    description:
      'Interactive reporting dashboards, metric storytelling, and visual exploration across structured datasets.',
  },
];

export const CASE_STUDIES: Record<CaseStudyId, CaseStudyData> = {
  ourbasket: {
    id: 'ourbasket',
    tabLabel: 'OurBasket',
    statusBadge: 'Full-stack PWA · Offline-first',
    statusMeta: 'Web & PWA · Jan 2025 – Present',
    homeCategoryLabel: 'Web & PWA',
    title: 'OurBasket — Household shopping & expenses',
    summary:
      'A full-stack household shopping and expense PWA built with React 19, TypeScript, Tailwind CSS v4, offline multi-tab Firestore persistence, and a server-side AI Receipt Digitizer to solve fragmented lists, price opacity, and supermarket connectivity drops.',
    homeSummary:
      'Built with React 19, TypeScript, and Tailwind CSS v4 to solve supermarket connectivity drops and price opacity using offline multi-tab Firestore persistence and a server-side AI Receipt Digitizer.',
    homeTags: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Express',
      'Firestore Offline',
      'Gemini AI OCR',
    ],
    homeFeatureTitle: 'Core features',
    homeFeatures: [
      {
        label: 'Shared Shopping Stream',
        detail:
          'Urgency sorting, natural-language voice batch parsing, and 1-tap plain-text WhatsApp sharing.',
      },
      {
        label: 'Smart Pantry & Pack Comparator',
        detail:
          'Automatic replenishment with 1-tap restock plus instant per-kg, per-L, and per-pc unit-rate math.',
      },
      {
        label: 'AI Receipt Digitizer & Live Trip Broadcast',
        detail:
          'Server-side Gemini OCR converting paper receipts into itemized lines, categories, and savings alongside live trip status.',
      },
      {
        label: 'Monthly Expense & Budget Intelligence',
        detail:
          'Budget tracking progress ring, partner spend split, and browser-native Excel export.',
      },
    ],
    homeArchitectureTitle: 'Architecture & evolution',
    homeArchitectureSummary:
      'Powered by React 19, TypeScript, Tailwind CSS v4, Vite 8, Express Node.js, Firebase Auth & offline multi-tab Cloud Firestore persistence, PWA offline caching, and server-side Gemini Interactions API proxying. Prototyped in ChatGPT Codex, redesigned in Stitch, and rebuilt in Google AI Studio.',
    githubShowcaseUrl: 'https://github.com/Pramishakp/our-basket-showcase',
    githubShowcaseLabel: 'GitHub showcase',
    imageSrc: IMAGES.ourBasketArt,
    imageAlt:
      'OurBasket grocery tote bag filled with fresh vegetables, market receipt, and smartphone on kitchen slate counter',
    problemAndSolution: {
      heading: 'Problem & Solution',
      body: 'Household shopping suffers from fragmented lists, unclear unit pricing across pack sizes, and cellular dead zones inside supermarkets. OurBasket solves this with real-time cross-device sync backed by offline multi-tab Firestore persistence, instant unit-rate comparisons, voice batch parsing, and a server-side AI Receipt Digitizer.',
    },
    coreFlows: [
      {
        title: 'Shared Shopping Stream',
        description:
          'Urgency sorting, natural-language voice batch parsing, and 1-tap plain-text WhatsApp sharing for fast household coordination.',
      },
      {
        title: 'Smart Pantry Inventory',
        description:
          'Automatic replenishment tracking with 1-tap restock straight back to the active shopping basket.',
      },
      {
        title: 'Pack Size & Price Comparator',
        description:
          'Instant unit-rate math (per kg, per L, per pc) to compare package sizes and pinpoint the best value pack.',
      },
      {
        title: 'AI Receipt Digitizer',
        description:
          'Server-side Gemini OCR via Express that transforms paper receipts into itemized lines, categories, and store savings.',
      },
      {
        title: 'Live Trip Broadcast',
        description:
          'Informs household members in real time when someone is actively at the store along with their expected return time.',
      },
      {
        title: 'Monthly Expense & Budget Intelligence',
        description:
          'Budget tracking progress ring, partner spend split, and browser-native Excel export.',
      },
    ],
    challenges: [
      {
        title: '01 · Offline multi-tab Firestore persistence',
        description:
          'Supermarket aisles frequently drop cellular signal. Configured offline multi-tab Cloud Firestore persistence paired with PWA asset caching so household members can check off items, compare unit prices, and queue updates across tabs with automatic sync on reconnect.',
      },
      {
        title: '02 · AI Receipt Digitizer & server-side Gemini Interactions API proxying',
        description:
          'Paper receipts vary widely in layout and line formatting. Proxying receipt uploads through an Express Node.js backend to the Google Gemini Interactions API turns raw receipts into itemized lines, categories, and store savings while keeping credentials strictly server-side.',
      },
      {
        title: '03 · Mobile-first thumb-zone ergonomics & unit-rate comparator',
        description:
          'Designed bottom-anchored controls, urgency filters, 1-tap pantry restocks, and instant per-kg / per-L / per-pc unit-rate calculations so shoppers holding a basket can compare packs and update lists comfortably with one hand.',
      },
    ],
    evolutionTitle: 'From ChatGPT Codex Prototype to Stitch & Google AI Studio',
    evolutionBody:
      'OurBasket began as an early prototype built with ChatGPT Codex to validate shared grocery lists and receipt parsing. I later redesigned the interface system in Stitch and rebuilt the full-stack PWA in Google AI Studio on React 19, TypeScript, Tailwind CSS v4, Express Node.js, Vite 8, Firebase Firestore & Auth, and the Google Gemini API.',
    architecture: [
      {
        label: 'Frontend & Styling',
        value: 'React 19, TypeScript, Tailwind CSS v4, Vite 8',
      },
      {
        label: 'Backend & AI Receipt Digitizer',
        value: 'Express Node.js backend, Google Gemini API (server-side Interactions API proxy)',
      },
      {
        label: 'Accounts & Sync',
        value: 'Firebase Authentication & Cloud Firestore (offline multi-tab persistence)',
      },
      {
        label: 'Offline, Exports & Sharing',
        value: 'PWA offline caching, browser-native Excel export, 1-tap WhatsApp text share',
      },
      {
        label: 'Design & Build Workflow',
        value: 'Prototyped with ChatGPT Codex → UI in Stitch → Rebuilt in Google AI Studio',
      },
    ],
  },
  fambloom: {
    id: 'fambloom',
    tabLabel: 'FamBloom',
    statusBadge: 'Full-stack PWA · Offline TWA ready',
    statusMeta: 'Healthcare PWA · Evolved from TogetherWell',
    homeCategoryLabel: 'Healthcare PWA',
    title: 'FamBloom — Clinical cycle & biomarker tracker',
    summary:
      'A privacy-first, dual-user clinical menstrual cycle and biomarker platform featuring FIGO/WHO metrics, longitudinal Recharts vitals, cycle-synced Gemini AI coaching, and offline PWA TWA packaging ready for the Google Play Store.',
    homeSummary:
      'Evolved from TogetherWell into a privacy-first clinical menstrual cycle platform with FIGO/WHO metrics, Recharts vitals, Gemini AI coaching, encrypted partner sync, and offline PWA TWA packaging.',
    homeTags: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Recharts Vitals',
      'Gemini AI',
      'Offline PWA / TWA',
    ],
    homeFeatureTitle: 'Core clinical & privacy features',
    homeFeatures: [
      {
        label: 'Clinical Menstrual Cycle Engine',
        detail:
          '4-phase modeling adhering to ACOG 21–35 day standards and FIGO/WHO Heavy Menstrual Bleeding (>80 mL) metrics, plus BBT/LH tests.',
      },
      {
        label: 'Longitudinal Recharts Vitals & Biomarkers',
        detail:
          'Cardiovascular, metabolic (HbA1c, glucose), hematology, endocrinology (TSH, Vitamin D), and WHO BMI trends in interactive ComposedCharts.',
      },
      {
        label: 'Gemini AI Coaching & Zero-Compromise Privacy',
        detail:
          'Cycle-synced nutrition and workout coaching via @google/genai alongside 4-digit PIN lock, client-side encryption, and strict intimacy isolation.',
      },
      {
        label: 'Doctor Exports & Offline PWA TWA Packaging',
        detail:
          '1-page print-ready Clinician Brief, .ics exports, navigator.vibrate haptics, and Workbox caching packaged as a Play Store TWA.',
      },
    ],
    homeArchitectureTitle: 'Evolution & TWA architecture',
    homeArchitectureSummary:
      'Built on React 19, TypeScript, Vite, Tailwind CSS v4, Recharts, Express, Firebase Firestore subcollection rules, @google/genai, and Workbox offline PWA TWA packaging. Originally prototyped as TogetherWell in ChatGPT Codex, redesigned in Stitch, and rebuilt as FamBloom in Google AI Studio.',
    githubShowcaseUrl: 'https://github.com/Pramishakp/FamBloom-Portfolio',
    githubShowcaseLabel: 'GitHub showcase',
    imageSrc: IMAGES.famBloomArt,
    imageAlt:
      'FamBloom morning wellness routine on bedside table with journal, cup of tea, and smartphone',
    problemAndSolution: {
      heading: 'Overview & Privacy Posture',
      body: 'Mainstream cycle trackers often monetize sensitive health data while lacking clinical rigor. Evolving from an earlier couple wellbeing prototype (TogetherWell), FamBloom pairs offline-first local storage, client-side encryption, an optional 4-digit privacy PIN lock, and strict Firestore subcollection rules so intimate reflections never leave the user’s control.',
    },
    coreFlows: [
      {
        title: 'Clinical Menstrual Cycle & Fertility Engine',
        description:
          '4-phase algorithmic modeling (Menstrual, Follicular, Ovulatory, Luteal) adhering to ACOG 21–35 day regularity standards and FIGO/WHO Heavy Menstrual Bleeding (>80 mL) screening metrics, plus BBT/LH tracking and unambiguous medical symptom iconography.',
      },
      {
        title: 'Longitudinal Recharts Vitals & Biomarkers Tracking',
        description:
          'Multi-system tracking across Cardiovascular (BP, Resting HR), Metabolic (Fasting Glucose, HbA1c, SpO2), Hematology (Haemoglobin, Ferritin), Endocrinology (TSH, Free T4, Vitamin D, B12), and Anthropometry (BMI with WHO color-coded scales) rendered in interactive Recharts ComposedCharts.',
      },
      {
        title: 'Cycle-Phase Synced Gemini AI Coaching',
        description:
          'Dynamic phase-matched nutrition and workout coaching (from iron/magnesium and yin yoga during menstruation to heavy lifts and antioxidants in fertile windows) paired with server-side Google Gemini (@google/genai) Q&A.',
      },
      {
        title: 'Dual-Role Partner Sync & Intimacy Isolation',
        description:
          'Granular privacy lets the menstruating partner coordinate daily support signals (rest requests, assistance) while keeping intimate logs and sexual drive records strictly isolated on-device.',
      },
      {
        title: 'Doctor Consultation Export & Offline PWA TWA Packaging',
        description:
          '1-page print-ready Clinician Brief (intimacy excluded) with optional care team fields or Self Health Report mode, iCalendar (.ics) exports, Web Vibration API (navigator.vibrate) haptics, and Workbox offline PWA caching packaged as a Trusted Web Activity (TWA) for Google Play Store deployment.',
      },
    ],
    challenges: [
      {
        title: '01 · Clinical menstrual cycle tracking & FIGO/WHO metrics',
        description:
          'Formulated 4-phase cycle prediction and regularity checks adhering to ACOG 21–35 day standards and FIGO/WHO HMB (>80 mL) screening thresholds, paired with unambiguous symptom iconography (ovulation pain, cramps, bloating, back pain, vaginal itching, breast tenderness, insomnia, dizziness).',
      },
      {
        title: '02 · Zero-compromise privacy & dual-user Firestore isolation',
        description:
          'Combined offline-first local storage, client-side encryption, a 4-digit privacy PIN lock, and strict Firestore subcollection security rules so married partners can coordinate support signals while private intimacy records never leave the user’s device.',
      },
      {
        title: '03 · Recharts vitals & cycle-synced Gemini AI coaching',
        description:
          'Embedded multi-reading time-series Recharts ComposedCharts across Profile and Reports views and connected server-side @google/genai endpoints for phase-matched nutrition and workout coaching.',
      },
      {
        title: '04 · Clinician Brief exports, haptics & offline PWA TWA packaging',
        description:
          'Built a 1-page print-ready Clinician Brief (with Self Health Report option), .ics calendar exports, navigator.vibrate tactile feedback, and Workbox offline precaching packaged for Trusted Web Activity (TWA) distribution on Google Play.',
      },
    ],
    evolutionTitle: 'Evolution: TogetherWell (ChatGPT Codex) → FamBloom (Stitch & AI Studio)',
    evolutionBody:
      'Started as TogetherWell, a couple health logging prototype built with ChatGPT Codex. To support clinical menstrual cycle tracking, FIGO/WHO metrics, Recharts vitals, Gemini AI coaching, and offline PWA TWA packaging, I redesigned the product in Stitch and rebuilt it in Google AI Studio as FamBloom on React 19, TypeScript, Vite, Tailwind CSS v4, Express, Firebase, and @google/genai.',
    architecture: [
      {
        label: 'Frontend & Recharts Vitals',
        value: 'React 19, TypeScript, Vite, Tailwind CSS v4, Recharts ComposedCharts',
      },
      {
        label: 'Backend & Gemini AI Coaching',
        value: 'Node.js / Express, Google Gemini AI (@google/genai)',
      },
      {
        label: 'Clinical Standards & Privacy',
        value:
          'ACOG 21–35d & FIGO/WHO HMB (>80 mL) metrics, Firestore subcollection rules, 4-digit PIN & client-side encryption',
      },
      {
        label: 'Offline PWA & TWA Packaging',
        value:
          'Workbox offline PWA caching, Google Play Store TWA packaging, navigator.vibrate haptics, .ics & 1-page Clinician Brief',
      },
      {
        label: 'Design & Build Workflow',
        value: 'TogetherWell prototype in ChatGPT Codex → UI in Stitch → FamBloom rebuild in Google AI Studio',
      },
    ],
  },
};

export const LANGUAGES = [
  {
    name: 'Malayalam',
    level: 'Native or bilingual proficiency',
    shortLevel: 'Native or bilingual',
    cvLevel: 'Native',
  },
  {
    name: 'English',
    level: 'Professional working proficiency',
    shortLevel: 'Professional working',
    cvLevel: 'Professional',
  },
  {
    name: 'Tamil',
    level: 'Professional working proficiency',
    shortLevel: 'Professional working',
    cvLevel: 'Professional',
  },
  {
    name: 'Hindi',
    level: 'Professional working proficiency',
    shortLevel: 'Professional working',
    cvLevel: 'Professional',
  },
];
