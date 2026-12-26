/**
 * Centralized Portfolio Data Configuration — SINGLE SOURCE OF TRUTH
 * ---------------------------------------------------------------------------
 * UPDATE-ON-BUILD RULE: whenever anything new is built, shipped, renamed or
 * materially changed, update this file in the same round of work — add/edit
 * the project entry (title, badge, description, techStack, features, image,
 * githubUrl, liveUrl), refresh skills/stats/highlights, and verify every
 * link live before pushing. Never leave a stale name, number or dead link.
 * Personal info, projects, skills, experience, education and highlights all
 * render from here; index.html only holds static hero/about/contact copy.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'Md Irfan Mahmud',
    shortName: 'Irfan Mahmud',
    monogram: 'IM',
    role: 'Software Developer & Software Engineering Student',
    tagline: 'Building reliable software systems, algorithmic solutions, and fast web experiences.',
    university: 'Daffodil International University (DIU)',
    semester: '5th Semester',
    cgpa: '3.50',
    location: 'Tongi, Gazipur, Bangladesh',
    whatsappDisplay: '+880 1671-754565',
    whatsappUrl: 'https://wa.me/8801671754565',
    openToWork: true,
    resumePath: 'assets/cv.pdf',
    resumeDownloadName: 'Md_Irfan_Mahmud_CV.pdf',
    languages: ['English', 'Bangla'],
    socials: [
      { label: 'GitHub', url: 'https://github.com/mdirfanmahmud537', icon: 'github' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/', icon: 'linkedin' },
      { label: 'X (Twitter)', url: 'https://x.com/MdIrfanMah9035', icon: 'x' },
      { label: 'Facebook', url: 'https://www.facebook.com/md.irfan.mahmud.302607/', icon: 'facebook' },
      { label: 'Instagram', url: 'https://www.instagram.com/irfan.begeistert/', icon: 'instagram' },
      { label: 'WhatsApp', url: 'https://wa.me/8801671754565', icon: 'whatsapp' }
    ]
  },

  /**
   * Contact Form Delivery Configuration (GitHub Pages compatible)
   * ---------------------------------------------------------------------------
   * Supported providers:
   *  1. 'web3forms' -> endpoint: 'https://api.web3forms.com/submit', accessKey: 'YOUR_PUBLIC_ACCESS_KEY'
   *  2. 'formspree' -> endpoint: 'https://formspree.io/f/YOUR_FORM_ID', accessKey: ''
   *
   * Leave endpoint empty ('') until configured; the UI will inform visitors honestly
   * and provide LinkedIn / WhatsApp contact actions without faking submission success.
   */
  // TODO(owner): no public email is published anywhere on this site or in
  // assets/cv.pdf. Add one here / in the contact section only if you decide
  // to make an email address public.
  contactService: {
    // Preferred: provider 'worker' posts to same-origin /api/contact
    // (src/worker.js: server validation + Turnstile + rate limit; the
    // Web3Forms access key then stays a Worker secret, never in this file).
    // Set turnstileSiteKey (public) after creating a Turnstile widget.
    provider: 'worker',
    endpoint: '',
    accessKey: '',
    turnstileSiteKey: ''
  },

  stats: [
    { value: '3.50', label: 'DIU CGPA (5th Sem)' },
    { value: '4,252', label: 'Snake Mania Checklist Species' },
    { value: '326', label: 'Fully Profiled Species' },
    { value: 'C Banking', label: 'Deposits · Transfers · Role Auth' }
  ],

  skills: [
    {
      name: 'React & TypeScript',
      category: 'programming',
      focus: 'Component UIs, Vite, TanStack Query',
      detail: 'Built the SentinelOps monitoring dashboard frontend with React, TypeScript, Tailwind CSS and Recharts.',
      icon: 'code'
    },
    {
      name: 'JavaScript, HTML5 & CSS3',
      category: 'programming',
      focus: 'Responsive Web & PWA Engineering',
      detail: 'Snake Mania: semantic markup, offline-first PWA, Leaflet atlas and 22-language i18n, live in production.',
      icon: 'globe'
    },
    {
      name: 'Python & FastAPI',
      category: 'programming',
      focus: 'REST APIs, WebSockets, Async Services',
      detail: 'SentinelOps backend: FastAPI with SQLAlchemy, Alembic, JWT auth, RBAC and a monitoring scheduler.',
      icon: 'terminal'
    },
    {
      name: 'Supabase & PostgreSQL',
      category: 'programming',
      focus: 'Relational Data, Auth & Migrations',
      detail: 'Snake Mania runs on Supabase/PostgreSQL (large species dataset, row-level data, hosted auth); SentinelOps uses PostgreSQL 16.',
      icon: 'layers'
    },
    {
      name: 'C Programming',
      category: 'programming',
      focus: 'Pointers, Structs, Memory & File I/O',
      detail: 'Built a persistent CLI banking system with deposits, transfers and role-based auth, plus core algorithmic exercises.',
      icon: 'code'
    },
    {
      name: 'Data Structures & Algorithms',
      category: 'programming',
      focus: 'Arrays, Linked Lists, Stacks & Queues',
      detail: 'Algorithmic complexity, recursion, number theory, and structured problem solving.',
      icon: 'layers'
    },
    {
      name: 'Java (Currently Learning)',
      category: 'programming',
      focus: 'Object-Oriented Programming Coursework',
      detail: 'Learning classes, encapsulation and inheritance through DIU OOP coursework — not yet a production skill.',
      icon: 'terminal'
    },
    {
      name: 'Git & GitHub',
      category: 'tools',
      focus: 'Version Control, CI & Deployments',
      detail: 'Repository organization, branching, GitHub Actions CI, GitHub Pages and Cloudflare Pages deployments.',
      icon: 'git'
    },
    {
      name: 'Problem Solving',
      category: 'softskills',
      focus: 'Debugging & Analytical Breakdown',
      detail: 'Decomposing complex requirements into testable, maintainable modules.',
      icon: 'cpu'
    },
    {
      name: 'Content Development & Mentorship',
      category: 'softskills',
      focus: 'Educational & Technical Materials',
      detail: 'Structured learning materials at Biopark Coaching and SSC Science mentoring.',
      icon: 'pen'
    }
  ],

  projects: [
    {
      id: 'snake-mania',
      title: 'Snake Mania — Interactive Snake Encyclopedia',
      category: 'web',
      badge: 'Live Product · Featured',
      description:
        'A live, offline-ready snake encyclopedia covering all 4,252 checklist species (33 families, 551 genera), with 326 fully profiled species, source-labelled venom data and native localization in 22 languages.',
      techStack: ['JavaScript', 'HTML5', 'CSS3', 'Supabase', 'PostgreSQL', 'Leaflet.js', 'PWA'],
      features: [
        '4,252 checklist species; 326 fully profiled (18 families, 107 genera) with taxonomy and habitat explorers',
        'Venom status for every species: 1,810 venomous & mildly venomous, 2,143 non-venomous, 299 not yet verified — unknowns shown honestly',
        '3,223 checklist species with a verified photo; Leaflet world atlas, quiz, comparison tool and 22-language i18n'
      ],
      image: {
        avif: 'assets/images/snake-menia-640.avif',
        avif2x: 'assets/images/snake-menia-960.avif',
        webp: 'assets/images/snake-menia-640.webp',
        webp2x: 'assets/images/snake-menia-960.webp',
        fallback: 'assets/images/snake-menia-640.webp',
        alt: 'Snake Mania web application hero interface showing the 4,252-species archive',
        width: 640,
        height: 360
      },
      // TODO(owner): confirm snake-menia-640 is a current real screenshot
      // of the live site; refresh it if the homepage has changed.
      imageKind: 'screenshot',
      caseStudy: {
        problem: 'Bring every checklist snake species into one live, offline-ready encyclopedia, without hiding what is not yet verified.',
        role: 'Built and maintain the product end to end: data model on Supabase/PostgreSQL, frontend, atlas, quiz and 22-language localization.',
        challenge: 'Labelling venom status for all 4,252 species from sources while keeping the 299 not-yet-verified species visibly unknown, and keeping the site usable offline as a PWA.',
        result: 'Live at snake-menia.pages.dev with 326 fully profiled species, 3,223 species with a verified photo, a Leaflet world atlas, comparison tool and quiz.'
      },
      githubUrl: 'https://github.com/mdirfanmahmud537/Snake-Mania',
      liveUrl: 'https://snake-menia.pages.dev',
      liveLabel: 'Live Site'
    },
    {
      id: 'sentinelops',
      title: 'SentinelOps — Infrastructure Monitoring & Incident Management',
      category: 'web',
      badge: 'Full-Stack · Live Demo',
      description:
        'An open-source infrastructure monitoring and intelligent incident management platform: website/API/TCP/DNS checks, a Python host agent, live WebSocket dashboard, incidents, alerts and public status pages. Live demo deployed (Cloudflare Pages + Render + Neon, free tier) — the free-tier backend may take ~1 min to wake.',
      techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'WebSocket', 'Docker'],
      features: [
        'Scheduled monitoring with SSRF-safe checks, deduplicated incidents and alert rules with cooldowns',
        'JWT auth with owner/admin/engineer/viewer RBAC, workspace isolation and audit logs on every write',
        'Statistical anomaly detection that reports insufficient data honestly instead of guessing; English + Bengali UI'
      ],
      image: {
        fallback: 'assets/images/sentinelops.svg',
        alt: 'SentinelOps monitoring dashboard illustration with service health and incident panels',
        width: 640,
        height: 360
      },
      // TODO(owner): image is an illustration, not a real screenshot.
      // Replace assets/images/sentinelops.svg with a real dashboard
      // screenshot and set imageKind to 'screenshot'.
      imageKind: 'illustration',
      caseStudy: {
        problem: 'Monitor websites, APIs, TCP and DNS services and manage the incidents they raise from one platform instead of scattered checks.',
        role: 'Built the full stack: React + TypeScript dashboard, Python/FastAPI backend, PostgreSQL data layer and a Python host agent.',
        challenge: 'SSRF-safe scheduled checks, deduplicated incidents with alert cooldowns, JWT auth with owner/admin/engineer/viewer RBAC and workspace isolation, and anomaly detection that reports insufficient data honestly instead of guessing.',
        result: 'Live demo deployed on Cloudflare Pages + Render + Neon (free tier, backend may take ~1 min to wake), with incidents, alerts, public status pages and an English + Bengali UI.'
      },
      githubUrl: 'https://github.com/mdirfanmahmud537/SentinelOps',
      liveUrl: 'https://sentinelops-e4b.pages.dev',
      liveLabel: 'Live Demo'
    },
    {
      id: 'banking-system',
      title: 'Banking Transaction Management System',
      category: 'systems',
      badge: 'SE 133 Capstone',
      description:
        'Software Development Capstone Project at Daffodil International University. A modular C console application implementing SRS requirements FR1–FR24 and NFR1–NFR6.',
      techStack: ['C Language', 'File I/O', 'Structs', 'Multi-Role Auth', 'Audit Log'],
      features: [
        'Role-based authentication for Admin, Staff, and Customer sessions',
        'Deposits, withdrawals, transfers, sorted reports, and low-balance alerts',
        'Pipe-delimited text file persistence with automated backup and restore'
      ],
      image: {
        fallback: 'assets/images/banking-cli.svg',
        alt: 'Banking Transaction Management System C console architecture preview',
        width: 640,
        height: 360
      },
      // TODO(owner): image is an illustration, not a real screenshot.
      // Replace assets/images/banking-cli.svg with a real terminal
      // screenshot and set imageKind to 'screenshot'.
      imageKind: 'illustration',
      caseStudy: {
        problem: 'Implement the SE 133 capstone SRS (FR1-FR24, NFR1-NFR6) as a working console banking system in C.',
        role: 'Engineered the modular C application: account flows, role-based sessions, reports and file persistence.',
        challenge: 'Multi-role authentication for Admin, Staff and Customer sessions, pipe-delimited text-file persistence with audit trails, and automated backup and restore.',
        result: 'Deposits, withdrawals, transfers, sorted reports and low-balance alerts working from the console; source is public in the Capstone-Project repository. No live demo: it is a local C program.'
      },
      githubUrl: 'https://github.com/mdirfanmahmud537/Capstone-Project',
      liveUrl: 'https://github.com/mdirfanmahmud537/Capstone-Project/blob/main/banking-transaction-management-system.c',
      liveLabel: 'Source Code'
    },
    {
      id: 'academic-work',
      title: 'Academic Coursework & Algorithmic Problem Solving',
      category: 'academic',
      badge: 'DIU Repository',
      description:
        'Semester-organized undergraduate Software Engineering repository at DIU documenting foundational C programming labs, number theory algorithms, and ongoing OOP coursework.',
      techStack: ['C Language', 'Algorithms', 'Problem Solving', 'Java (learning)'],
      features: [
        'Semester-01 C implementations: Prime checks, Armstrong, GCD/LCM, Fibonacci, Floyd\'s Triangle',
        'Palindrome & Perfect Number algorithms, digit sum, and BMI classification',
        'Clean semester-wise folder structure for university lab tasks'
      ],
      image: {
        fallback: 'assets/images/academic-work.svg',
        alt: 'Academic Work repository structure and C algorithm snippet preview',
        width: 640,
        height: 360
      },
      // TODO(owner): image is an illustration, not a real screenshot.
      // Replace assets/images/academic-work.svg with a real repository
      // screenshot and set imageKind to 'screenshot'.
      imageKind: 'illustration',
      caseStudy: {
        problem: 'Keep undergraduate coursework findable and reviewable semester by semester instead of scattered lab files.',
        role: 'Author and maintain the repository: C lab implementations, algorithm exercises and ongoing OOP coursework notes.',
        challenge: 'A clean semester-wise structure that still shows the progression from C fundamentals to data structures and Java OOP (currently learning).',
        result: 'Semester-01 C implementations published (prime checks, Armstrong, GCD/LCM, Fibonacci, Floyd\'s Triangle, palindrome and perfect-number algorithms), with later semesters added as coursework progresses.'
      },
      githubUrl: 'https://github.com/mdirfanmahmud537/Academic_Work',
      liveUrl: 'https://github.com/mdirfanmahmud537/Academic_Work/tree/main/Semester-01',
      liveLabel: 'Explore Semester-01'
    }
  ],

  experience: [
    {
      period: 'May 2025 – July 2026',
      role: 'Content Development',
      organization: 'Biopark Coaching',
      description:
        'Produced educational and presentation content, structured study materials, and instructional slide decks tailored for student comprehension.'
    },
    {
      period: '2025 – 2026',
      role: 'Academic Tutor',
      organization: 'Private Academic Mentorship',
      description:
        'Taught Science, Mathematics, and Physics to SSC-level students with individualized problem-solving coaching and exam preparation.'
    }
  ],

  education: [
    {
      period: '2025 – Present (5th Semester)',
      degree: 'B.Sc. in Software Engineering',
      institution: 'Daffodil International University (DIU)',
      details:
        'CGPA: 3.50. Core coursework in Software Engineering, Data Structures & Algorithms, Object-Oriented Programming (Java, currently learning), and Database Systems.'
    },
    {
      period: '2023 – 2024',
      degree: 'Higher Secondary Certificate (HSC — Science)',
      institution: 'BAF Shaheen College Dhaka',
      details:
        'Result: GPA 5.00 (All). Strong foundation in Higher Mathematics, Physics, Chemistry, and ICT.'
    },
    {
      period: '2020 – 2022',
      degree: 'Secondary School Certificate (SSC — Science)',
      institution: 'Safiuddin Sarker Academy & College',
      details:
        'Result: GPA 5.00 (All). Built core quantitative, scientific, and analytical foundations.'
    }
  ],

  highlights: [
    {
      badge: 'Live Product',
      title: 'Snake Mania',
      issuer: 'Live at snake-menia.pages.dev',
      description:
        'Built and maintain an offline-capable snake encyclopedia with source-labelled venom data, Leaflet world atlas, 22-language localization, quiz engine, and comparison tools.',
      meta: 'JavaScript · Supabase · PWA',
      url: 'https://snake-menia.pages.dev',
      linkLabel: 'Open Live Site'
    },
    {
      badge: 'Live Demo',
      title: 'SentinelOps Monitoring Platform',
      issuer: 'Live Demo · sentinelops-e4b.pages.dev',
      description:
        'React + TypeScript dashboard with a Python/FastAPI backend and PostgreSQL: monitoring, incidents, alerts, RBAC and audit logs. Live demo on Cloudflare Pages + Render + Neon (free tier; backend may take ~1 min to wake).',
      meta: 'React · TypeScript · FastAPI',
      url: 'https://sentinelops-e4b.pages.dev',
      linkLabel: 'Open Live Demo'
    },
    {
      badge: 'Perfect GPA 5.00',
      title: 'HSC & SSC Academic Distinction',
      issuer: 'BAF Shaheen College & Safiuddin Sarker Academy',
      description:
        'Achieved GPA 5.00 (All) in Science across both Secondary (2022) and Higher Secondary (2024) board examinations.',
      meta: '2020 – 2024 · Science',
      url: null,
      linkLabel: null
    },
    {
      badge: 'SE 133 Capstone',
      title: 'Banking Transaction System in C',
      issuer: 'Daffodil International University',
      description:
        'Engineered a console banking system with multi-role auth, deposits, withdrawals, transfers, persistent file storage, audit trails, and backup/restore.',
      meta: 'C · Multi-Role Auth',
      url: 'https://github.com/mdirfanmahmud537/Capstone-Project',
      linkLabel: 'View Repository'
    },
    {
      badge: 'CGPA 3.50',
      title: 'Undergraduate Software Engineering Standing',
      issuer: 'Daffodil International University (5th Semester)',
      description:
        'Maintaining a 3.50 CGPA in Software Engineering while actively building practical systems and web applications.',
      meta: 'B.Sc. Software Engineering',
      url: 'https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/',
      linkLabel: 'LinkedIn Profile'
    }
  ]
};
