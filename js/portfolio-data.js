/**
 * Centralized Portfolio Data Configuration — SINGLE SOURCE OF TRUTH
 * ---------------------------------------------------------------------------
 * UPDATE-ON-BUILD RULE: whenever anything new is built, shipped, renamed or
 * materially changed, update this file in the same round of work — add/edit
 * the project entry (title, badge, description, techStack, features, image,
 * githubUrl, liveUrl), refresh skills/stats, and verify every
 * link live before pushing. Never leave a stale name, number or dead link.
 * Personal info, projects, skills, experience and education all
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
    // /api/contact exists only on the Cloudflare Workers host. On GitHub
    // Pages (github.io) there is no delivery endpoint, so the form shows
    // a clear "not yet activated" notice with Message on LinkedIn /
    // Message on WhatsApp fallback buttons and sends nothing.
    // Public Turnstile Site Key for the Workers hostname (safe to publish).
    // The Turnstile Secret Key must never go in this file -- it is set only
    // with `wrangler secret put` (see CLOUDFLARE_DEPLOY.md).
    provider: 'worker',
    endpoint: '',
    accessKey: '',
    turnstileSiteKey: '0x4AAAAAAHCh1oySImApKL3O'
  },

  stats: [
    { value: '3.50', label: 'DIU CGPA (5th Sem)' },
    { value: '4,252', label: 'Snake Mania Checklist Species' },
    { value: '326', label: 'Fully Profiled Species' },
    { value: '3', label: 'Live Projects' }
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
      name: 'Cyber Security (Defensive)',
      category: 'tools',
      focus: 'Security Headers, TLS, SSRF-Safe Scanning',
      detail: 'ShieldPosture audits HTTPS/TLS, security headers, cookie flags and DNS email authentication with an A–F grade; Password Strength Checker scores passwords fully client-side.',
      icon: 'cpu'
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
        'Live, offline-ready encyclopedia of 4,252 snake species — 326 fully profiled.',
      techStack: ['JavaScript', 'HTML5', 'CSS3', 'Supabase', 'PostgreSQL', 'Leaflet.js', 'PWA'],
      features: [
        'Source-labelled venom status; 299 unknown shown honestly',
        '3,223 species with a verified photo',
        'Leaflet atlas, quiz, compare tool, 22-language i18n'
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
        problem: 'Bring every checklist snake species (4,252 species, 33 families, 551 genera; 326 fully profiled across 18 families and 107 genera) into one live, offline-ready encyclopedia, without hiding what is not yet verified.',
        role: 'Built and maintain the product end to end: data model on Supabase/PostgreSQL, frontend, atlas, quiz and 22-language localization.',
        challenge: 'Labelling venom status for all 4,252 species from sources (1,810 venomous & mildly venomous, 2,143 non-venomous) while keeping the 299 not-yet-verified species visibly unknown, and keeping the site usable offline as a PWA.',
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
        'Monitoring & incident platform for websites, APIs, TCP and DNS — live demo.',
      techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'WebSocket', 'Docker'],
      features: [
        'SSRF-safe checks, deduplicated incidents, alert cooldowns',
        'JWT + RBAC, workspace isolation, audit logs',
        'Live demo; free-tier backend may take ~1 min to wake'
      ],
      image: {
        webp: 'assets/images/sentinelops-640.webp',
        webp2x: 'assets/images/sentinelops-960.webp',
        fallback: 'assets/images/sentinelops-640.webp',
        alt: 'SentinelOps Command Center dashboard screenshot with service health, response-time chart and incidents',
        width: 640,
        height: 360
      },
      imageKind: 'screenshot',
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
      id: 'shieldposture',
      title: 'ShieldPosture — Website Security Posture Scanner',
      category: 'web',
      badge: 'Cyber Security · Source Only (No Live Demo Yet)',
      description:
        'Defensive A–F website security scanner: TLS, headers, cookies, DNS.',
      techStack: ['Python', 'FastAPI', 'TLS', 'DNS', 'SSRF Protection', 'pytest'],
      features: [
        'Read-only public checks; SSRF-safe by design',
        '52 tests; sample scans Snake/Sentinel 72/C, Portfolio 67/C',
        'No live demo yet — run it locally from the GitHub repository'
      ],
      image: {
        fallback: 'assets/images/shieldposture.svg',
        alt: 'ShieldPosture illustration: shield with an A–F security grade dial',
        width: 640,
        height: 360
      },
      imageKind: 'illustration',
      caseStudy: {
        problem: 'Site owners rarely know how their externally visible security configuration looks — TLS, headers, cookies and DNS email authentication — or how to fix it.',
        role: 'Built the FastAPI scanner and static UI: transparent weighted scoring, per-category scores and copy-paste fix snippets for every finding.',
        challenge: 'Scanning arbitrary domains safely: every resolved IP must be public, redirects re-validated, ports limited to 80/443, with timeouts, size caps and per-IP rate limiting.',
        result: '52 tests passing and real sample scans published in the repo (Snake Mania 72/C, SentinelOps 72/C, Portfolio 67/C; DNS scores 0 on platform subdomains, shown honestly). No live demo yet.'
      },
      githubUrl: 'https://github.com/mdirfanmahmud537/ShieldPosture',
      liveUrl: null,
      liveLabel: null
    },
    {
      id: 'password-strength-checker',
      title: 'Password Strength Checker',
      category: 'web',
      badge: 'Cyber Security · Beginner · Live Demo',
      description:
        'Beginner password checker, 0–100 score — never leaves your device.',
      techStack: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'pytest'],
      features: [
        'Length, variety, common-password & pattern checks',
        '17 tests; web version fully offline, nothing sent',
        'Live demo on GitHub Pages'
      ],
      image: {
        fallback: 'assets/images/password-checker.svg',
        alt: 'Password Strength Checker illustration: password field with a strength meter',
        width: 640,
        height: 360
      },
      imageKind: 'illustration',
      caseStudy: {
        problem: 'Beginners reuse weak, common passwords without knowing why they are weak or how to improve them.',
        role: 'Built a well-commented Python CLI (hidden input via getpass) and a single-file web version with the same scoring logic.',
        challenge: 'Honest scoring: entropy estimate, common-password cap, repeat/sequence penalties, and crack-time wording labelled as a rough estimate — with zero network calls.',
        result: '17 tests passing, Python/JS scoring parity verified, live demo on GitHub Pages. Passwords are never stored, logged or sent anywhere.'
      },
      githubUrl: 'https://github.com/mdirfanmahmud537/Password-Strength-Checker',
      liveUrl: 'https://mdirfanmahmud537.github.io/Password-Strength-Checker/',
      liveLabel: 'Live Demo'
    },
    {
      id: 'banking-system',
      title: 'Banking Transaction Management System',
      category: 'systems',
      badge: 'SE 133 Capstone',
      description:
        'DIU SE 133 capstone: modular C console banking app (SRS FR1–FR24, NFR1–NFR6).',
      techStack: ['C Language', 'File I/O', 'Structs', 'Multi-Role Auth', 'Audit Log'],
      features: [
        'Admin, Staff & Customer role-based auth',
        'Deposits, withdrawals, transfers, reports',
        'File persistence with backup & restore'
      ],
      image: {
        webp: 'assets/images/banking-cli-640.webp',
        webp2x: 'assets/images/banking-cli-960.webp',
        fallback: 'assets/images/banking-cli-640.webp',
        alt: 'Banking Transaction Management System terminal screenshot: account created and deposit successful',
        width: 640,
        height: 360
      },
      imageKind: 'screenshot',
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
        'Semester-organized DIU coursework: C labs, algorithms and Java OOP (learning).',
      techStack: ['C Language', 'Algorithms', 'Problem Solving', 'Java (learning)'],
      features: [
        'Semester-01 C: primes, Armstrong, GCD/LCM, Fibonacci',
        "Floyd's Triangle, palindrome & perfect numbers",
        'Clean semester-wise folder structure'
      ],
      image: {
        webp: 'assets/images/academic-work-640.webp',
        webp2x: 'assets/images/academic-work-960.webp',
        fallback: 'assets/images/academic-work-640.webp',
        alt: 'Academic_Work GitHub repository contents listing Semester-01 C programs',
        width: 640,
        height: 360
      },
      imageKind: 'screenshot',
      caseStudy: {
        problem: 'Keep undergraduate coursework findable and reviewable semester by semester instead of scattered lab files.',
        role: 'Author and maintain the repository: C lab implementations, algorithm exercises and ongoing OOP coursework notes.',
        challenge: 'A clean semester-wise structure that still shows the progression from C fundamentals to data structures and Java OOP (currently learning).',
        result: 'Semester-01 C implementations published (prime checks, Armstrong, GCD/LCM, Fibonacci, Floyd\'s Triangle, palindrome and perfect-number algorithms, digit sum, BMI classification), with later semesters added as coursework progresses.'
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
  ]
};
