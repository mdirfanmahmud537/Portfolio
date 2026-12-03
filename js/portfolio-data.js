/**
 * Centralized Portfolio Data Configuration
 * ---------------------------------------------------------------------------
 * Update your personal info, projects, skills, experience, education,
 * credentials, and contact form service settings here without editing index.html.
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
    email: 'mdirfanmahmud537@gmail.com',
    whatsappDisplay: '+880 1671-754565',
    whatsappUrl: 'https://wa.me/8801671754565',
    openToWork: true,
    resumePath: 'cv.png',
    resumeDownloadName: 'Md_Irfan_Mahmud_CV.png',
    languages: ['English', 'Bangla'],
    socials: [
      { label: 'GitHub', url: 'https://github.com/mdirfanmahmud537', icon: 'github' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/', icon: 'linkedin' },
      { label: 'X (Twitter)', url: 'https://x.com/MdIrfanMah9035', icon: 'x' },
      { label: 'Facebook', url: 'https://www.facebook.com/md.irfan.mahmud.302607/', icon: 'facebook' },
      { label: 'Instagram', url: 'https://www.instagram.com/irfan.begeistert/', icon: 'instagram' },
      { label: 'WhatsApp', url: 'https://wa.me/8801671754565', icon: 'whatsapp' },
      { label: 'Email', url: 'mailto:mdirfanmahmud537@gmail.com', icon: 'mail' }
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
   * and provide direct email / copy-email actions without faking submission success.
   */
  contactService: {
    provider: 'web3forms',
    endpoint: '',
    accessKey: ''
  },

  stats: [
    { value: '3.50', label: 'DIU CGPA (5th Sem)' },
    { value: '5.00', label: 'HSC & SSC GPA (All)' },
    { value: '5', label: 'Public GitHub Repos' },
    { value: '326', label: 'Snake Menia Species' }
  ],

  skills: [
    {
      name: 'C Programming',
      category: 'programming',
      focus: 'Pointers, Structs, Memory & File I/O',
      detail: 'Built 1,500+ line persistent CLI systems and core algorithmic exercises.',
      icon: 'code'
    },
    {
      name: 'Java',
      category: 'programming',
      focus: 'Object-Oriented Programming',
      detail: 'Classes, encapsulation, inheritance, and modular console applications.',
      icon: 'terminal'
    },
    {
      name: 'Data Structures & Algorithms',
      category: 'programming',
      focus: 'Arrays, Linked Lists, Stacks & Queues',
      detail: 'Algorithmic complexity, recursion, number theory, and structured problem solving.',
      icon: 'layers'
    },
    {
      name: 'HTML5, CSS3 & JavaScript',
      category: 'programming',
      focus: 'Responsive Web & PWA Engineering',
      detail: 'Semantic markup, performance optimization, interactive UIs, and offline web apps.',
      icon: 'globe'
    },
    {
      name: 'Git & GitHub',
      category: 'tools',
      focus: 'Version Control & GitHub Pages',
      detail: 'Repository organization, branching, static deployments, and documentation.',
      icon: 'git'
    },
    {
      name: 'MS Word & PowerPoint',
      category: 'tools',
      focus: 'SRS Documentation & Slide Decks',
      detail: 'Structured technical reports, academic documentation, and instructional slides.',
      icon: 'file'
    },
    {
      name: 'Problem Solving',
      category: 'softskills',
      focus: 'Debugging & Analytical Breakdown',
      detail: 'Decomposing complex requirements into testable, maintainable modules.',
      icon: 'cpu'
    },
    {
      name: 'Content Development',
      category: 'softskills',
      focus: 'Educational & Technical Materials',
      detail: 'Creating clear learning decks and structured subject matter guides.',
      icon: 'pen'
    },
    {
      name: 'Critical Thinking & Communication',
      category: 'softskills',
      focus: 'Negotiation, Teaching & Networking',
      detail: 'Translating technical concepts clearly in tutoring and team collaboration.',
      icon: 'users'
    }
  ],

  projects: [
    {
      id: 'snake-menia',
      title: 'Snake Menia — Interactive Snake Encyclopedia',
      category: 'web',
      badge: 'Featured Web App',
      description:
        'An interactive, offline-ready 326-species snake encyclopedia spanning 18 families and 107 genera across every continent except Antarctica, engineered with native localization in 22 languages.',
      techStack: ['HTML5', 'CSS3', 'Vanilla JS', 'Leaflet.js', 'PWA', 'Supabase'],
      features: [
        '326-species searchable database with taxonomy tree and habitat explorer',
        'Self-hosted offline Leaflet + Natural Earth world atlas and country directory',
        'Interactive quiz with badges, species comparison tool, and 22-language i18n'
      ],
      image: {
        avif: 'assets/images/snake-menia-640.avif',
        avif2x: 'assets/images/snake-menia-960.avif',
        webp: 'assets/images/snake-menia-640.webp',
        webp2x: 'assets/images/snake-menia-960.webp',
        fallback: 'assets/images/snake-menia-640.webp',
        alt: 'Snake Menia Premium web application hero interface showing 326 species archive',
        width: 640,
        height: 360
      },
      githubUrl: 'https://github.com/mdirfanmahmud537/Snake-Menia',
      liveUrl: 'https://mdirfanmahmud537.github.io/Snake-Menia/',
      liveLabel: 'Live Demo'
    },
    {
      id: 'banking-system',
      title: 'Banking Transaction Management System',
      category: 'systems',
      badge: 'SE 133 Capstone',
      description:
        'Software Development Capstone Project at Daffodil International University. A 1,538-line modular C console application implementing SRS requirements FR1–FR24 and NFR1–NFR6.',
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
      githubUrl: 'https://github.com/mdirfanmahmud537/Capstone-Project',
      liveUrl: 'https://github.com/mdirfanmahmud537/Capstone-Project/blob/main/Banking%20Transaction%20Management%20System',
      liveLabel: 'Source Code'
    },
    {
      id: 'academic-work',
      title: 'Academic Coursework & Algorithmic Problem Solving',
      category: 'academic',
      badge: 'DIU Repository',
      description:
        'Semester-organized undergraduate Software Engineering repository at DIU documenting foundational C programming labs, number theory algorithms, and ongoing OOP coursework.',
      techStack: ['C Language', 'Java (OOP)', 'Algorithms', 'Problem Solving'],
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
        'CGPA: 3.50. Core coursework in Software Engineering, Data Structures & Algorithms, Object-Oriented Programming (C & Java), and Database Systems.'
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
      badge: 'Web Engineering',
      title: 'Snake Menia Premium (326 Species)',
      issuer: 'Live on GitHub Pages',
      description:
        'Built an offline-capable encyclopedia web app with Leaflet world atlas, 22-language localization, quiz engine, and comparison tools.',
      meta: 'HTML · CSS · JS · PWA',
      url: 'https://mdirfanmahmud537.github.io/Snake-Menia/',
      linkLabel: 'Open Live App'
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
        'Engineered a 1,538-line console banking system with multi-role auth, persistent file storage, audit trails, and backup/restore.',
      meta: '1,538 Lines · C',
      url: 'https://github.com/mdirfanmahmud537/Capstone-Project',
      linkLabel: 'View Repository'
    },
    {
      badge: 'CGPA 3.50',
      title: 'Undergraduate SE Standing',
      issuer: 'Daffodil International University (5th Semester)',
      description:
        'Maintaining a 3.50 CGPA in Software Engineering while actively building practical systems and web applications.',
      meta: 'B.Sc. Software Engineering',
      url: 'https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/',
      linkLabel: 'LinkedIn Profile'
    }
  ]
};
