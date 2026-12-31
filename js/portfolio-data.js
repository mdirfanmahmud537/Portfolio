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
    role: 'Software Engineering Student',
    tagline: 'Software Engineering student interested in AI, machine learning and Python.',
    university: 'Daffodil International University (DIU)',
    semester: '6th Semester (5th completed)',
    cgpa: '3.70',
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
   *     (also add https://formspree.io to CSP connect-src in index.html + _headers)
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
    { value: '3.70', label: 'CGPA' },
    { value: '5th', label: 'Semester Completed' },
    { value: '6th', label: 'Semester Starting' },
    { value: '4', label: 'Live Projects' }
  ],

  skills: [
    { name: 'C Programming', category: 'programming', focus: 'Structured Programming', detail: 'Learned in semester 2; used for the semester 4 capstone banking project.', icon: 'code' },
    { name: 'Data Structures', category: 'programming', focus: 'Semester 3 Coursework', detail: 'Core data structures studied as part of the Software Engineering programme.', icon: 'layers' },
    { name: 'Database Management Systems', category: 'programming', focus: 'Semester 3 Coursework', detail: 'Database concepts studied at DIU.', icon: 'layers' },
    { name: 'Software Requirements', category: 'programming', focus: 'Semester 3 Coursework', detail: 'Requirements engineering studied at DIU.', icon: 'pen' },
    { name: 'Java & OOP', category: 'programming', focus: 'Semester 5 Coursework', detail: 'Object-oriented programming with Java, studied in semester 5.', icon: 'code' },
    { name: 'Algorithms', category: 'programming', focus: 'Semester 5 Coursework', detail: 'Algorithm study and problem solving.', icon: 'cpu' },
    { name: 'Python', category: 'programming', focus: 'Interest & Project Use', detail: 'Interested in Python, AI and machine learning; Python is used in my small projects.', icon: 'terminal' },
    { name: 'Git & GitHub', category: 'tools', focus: 'Coursework & Projects', detail: 'Used to keep coursework and projects organised and public.', icon: 'git' }
  ],

  projects: [
    {
      id: 'snake-mania',
      title: 'Snake Mania',
      category: 'web',
      badge: 'Live',
      description:
        'A live snake encyclopedia website.',
      techStack: ['JavaScript', 'HTML5', 'CSS3', 'Supabase', 'PostgreSQL', 'Leaflet.js', 'PWA'],
      features: [
        'Species pages with atlas and quiz',
        'Unknown data is shown as unknown'
      ],
      image: {
        avif: 'assets/images/snake-menia-640.avif',
        avif2x: 'assets/images/snake-menia-960.avif',
        webp: 'assets/images/snake-menia-640.webp',
        webp2x: 'assets/images/snake-menia-960.webp',
        fallback: 'assets/images/snake-menia-640.webp',
        alt: 'Snake Mania web application hero interface homepage',
        width: 640,
        height: 360
      },
      // TODO(owner): confirm snake-menia-640 is a current real screenshot
      // of the live site; refresh it if the homepage has changed.
      imageKind: 'screenshot',
      githubUrl: 'https://github.com/mdirfanmahmud537/Snake-Mania',
      liveUrl: 'https://snake-menia.pages.dev',
      liveLabel: 'Live Site'
    },
    {
      id: 'sentinelops',
      title: 'SentinelOps',
      category: 'web',
      badge: 'Live Demo',
      description:
        'A website monitoring and incident project.',
      techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'WebSocket', 'Docker'],
      features: [
        'Website checks and incident records',
        'Free-tier backend may take ~1 min to wake'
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
      githubUrl: 'https://github.com/mdirfanmahmud537/SentinelOps',
      liveUrl: 'https://sentinelops-e4b.pages.dev',
      liveLabel: 'Live Demo'
    },
    {
      id: 'shieldposture',
      title: 'ShieldPosture',
      category: 'web',
      badge: 'Cyber Security · Live Demo',
      description:
        'A simple website security checker with an A–F grade.',
      techStack: ['Python', 'FastAPI', 'TLS', 'DNS', 'SSRF Protection', 'pytest'],
      features: [
        'Checks HTTPS, security headers, cookies and DNS',
        'Free hosting sleeps when idle; first load may be slow'
      ],
      image: {
        fallback: 'assets/images/shieldposture.svg',
        alt: 'ShieldPosture illustration: shield with an A–F security grade dial',
        width: 640,
        height: 360
      },
      imageKind: 'illustration',
      githubUrl: 'https://github.com/mdirfanmahmud537/ShieldPosture',
      liveUrl: 'https://shieldposture.onrender.com',
      liveLabel: 'Live Demo'
    },
    {
      id: 'password-strength-checker',
      title: 'Password Strength Checker',
      category: 'web',
      badge: 'Beginner · Live Demo',
      description:
        'A beginner-friendly password strength checker.',
      techStack: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'pytest'],
      features: [
        'Checks length, variety and common patterns',
        'The password never leaves your device',
        'Free hosting sleeps when idle; first load may be slow'
      ],
      image: {
        fallback: 'assets/images/password-checker.svg',
        alt: 'Password Strength Checker illustration: password field with a strength meter',
        width: 640,
        height: 360
      },
      imageKind: 'illustration',
      githubUrl: 'https://github.com/mdirfanmahmud537/Password-Strength-Checker',
      liveUrl: 'https://password-strength-checker-3m90.onrender.com',
      liveLabel: 'Live Demo'
    },
    {
      id: 'banking-system',
      title: 'Banking System (Capstone)',
      category: 'systems',
      badge: 'Semester 4 Capstone · C',
      description:
        'My semester 4 capstone project, written in C.',
      techStack: ['C Language', 'File I/O', 'Structs', 'Multi-Role Auth', 'Audit Log'],
      features: [
        'Accounts, deposits and transfers',
        'Console program with file storage'
      ],
      image: {
        webp: 'assets/images/banking-cli-640.webp',
        webp2x: 'assets/images/banking-cli-960.webp',
        fallback: 'assets/images/banking-cli-640.webp',
        alt: 'Banking System (Capstone) terminal screenshot: account created and deposit successful',
        width: 640,
        height: 360
      },
      imageKind: 'screenshot',
      githubUrl: 'https://github.com/mdirfanmahmud537/Capstone-Project',
      liveUrl: 'https://github.com/mdirfanmahmud537/Capstone-Project/blob/main/banking-transaction-management-system.c',
      liveLabel: 'Source Code'
    },
    {
      id: 'academic-work',
      title: 'Academic Work',
      category: 'academic',
      badge: 'Coursework',
      description:
        'My university coursework, organised by semester.',
      techStack: ['C Language', 'Algorithms', 'Problem Solving', 'Java (learning)'],
      features: [
        'C, data structures, Java OOP and algorithms',
        'Kept semester by semester'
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
      githubUrl: 'https://github.com/mdirfanmahmud537/Academic_Work',
      liveUrl: 'https://github.com/mdirfanmahmud537/Academic_Work/tree/main/Semester-01',
      liveLabel: 'View Coursework'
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
      period: '2025 – Present',
      degree: 'B.Sc. in Software Engineering',
      institution: 'Daffodil International University (DIU)',
      details:
        'CGPA 3.70. Fifth semester completed, entering the sixth. Coursework so far: computer fundamentals, C structured programming, data structures, database management systems, software requirements, a C capstone project, Java OOP and algorithms.'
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
