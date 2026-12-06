import type { KnowledgeDomain, ProjectItem, SkillItem, TimelineEntry } from '../types/portfolio';

export const PERSONAL_IDENTITY = {
  name: 'Prathamesh Sutar',
  shortMark: 'PS',
  headline: 'Computer Engineering Student | Creative Developer | AI Enthusiast',
  heroKicker: 'Solapur, Maharashtra, India · Diploma in Computer Engineering',
  heroTitleLine1: 'Creative Developer',
  heroTitleLine2: 'Building the Future with Code.',
  heroSubheading:
    'I build interactive websites, intelligent applications, and creative digital experiences.',
  tagline: 'Turning ideas into interactive digital experiences.',
  location: 'Solapur, Maharashtra, India',
  education: {
    institution: 'S.E.S. Polytechnic, Solapur',
    program: 'Diploma in Computer Engineering (Computer Technology)',
    curriculum: 'MSBTE K-Scheme',
  },
  githubUsername: 'prathameshsutar140',
  githubUrl: 'https://github.com/prathameshsutar140',
  linkedinUrl: 'https://www.linkedin.com/in/prathamesh-sutar-/',
  publicEmail: 'prathameshsutar140@gmail.com',
  avatarUrl: 'https://avatars.githubusercontent.com/u/265543498?v=4',
  animatedRoles: [
    'Developer',
    'Problem Solver',
    'AI Explorer',
    'Creative Builder',
  ],
  availabilityText: 'Open to creative collaborations, student builds & developer opportunities',
  aboutParagraphs: [
    'I am a Computer Engineering student at S.E.S. Polytechnic, Solapur, passionate about programming, web development, artificial intelligence, creative problem-solving, and building useful digital products.',
    'I enjoy transforming ideas into functional applications, experimenting with modern technologies, creating interactive user experiences, and continuously improving my development skills—from low-level C and C++ data structures to interactive 3D WebGL scenes and full-stack AI tools.',
    'My goal is to build meaningful technology that solves real-world problems while deepening my understanding of software engineering fundamentals.',
  ],
  interests: [
    'Web Development',
    'Artificial Intelligence',
    'Interactive 3D & WebGL',
    'Data Structures & Algorithms',
    'Automation & Bots',
    'Software Engineering',
  ],
  learningGoals: [
    'Strengthening Data Structures, Algorithms, and OOP foundations',
    'Building cleaner full-stack TypeScript, Node.js, and relational database architectures',
    'Designing responsive, accessible interfaces with purposeful motion',
  ],
};

export const THUMBNAILS = {
  githubCity3d: '/src/assets/images/thumb_github_city_3d_1795142376351.jpg',
  algovizPro: '/src/assets/images/thumb_algoviz_pro_1795142376635.jpg',
  codebuddyAi: '/src/assets/images/thumb_codebuddy_ai_1795142377424.jpg',
  flowvault: '/src/assets/images/thumb_flowvault_1795142376583.jpg',
  arcadeGames: '/src/assets/images/thumb_arcade_games_1795142379002.jpg',
  telegramCli: '/src/assets/images/thumb_telegram_cli_1795142378633.jpg',
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'github-city-3d',
    name: 'GitHub City 3D',
    repoName: 'GitHub-city-3D',
    tagline: 'Interactive 3D WebGL metropolis driven by GitHub activity',
    shortDescription:
      'An interactive 3D city experience inspired by GitHub contribution activity, transforming repositories into navigable architectural skylines.',
    fullDescription:
      'GitHub City 3D transforms a developer’s GitHub profile, repositories, and activity signals into an interactive 3D virtual city. Instead of viewing flat contribution squares, users can explore buildings scaled by repository characteristics, toggle lighting perspectives, and orbit smoothly across a WebGL environment.',
    category: '3D & Games',
    featured: true,
    thumbnail: THUMBNAILS.githubCity3d,
    accentLabel: '3D Visualization · WebGL',
    technologies: ['React 19', 'TypeScript', 'Three.js', 'WebGL', 'Tailwind CSS', 'Express'],
    features: [
      'Interactive 3D city generation from GitHub profile and repository data',
      'Day and night atmospheric lighting modes',
      'Smooth camera perspectives and orbital exploration',
      'Building height and structure mapped to repository activity',
      'Animated 3D environment built with Three.js',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/GitHub-city-3D',
    liveDemoUrl: 'https://github-city-3d.ai.studio/',
    year: '2026',
    verifiedNote: 'Verified from public GitHub repository & homepage metadata',
  },
  {
    slug: 'algoviz-pro',
    name: 'AlgoViz Pro',
    repoName: 'AlgoVizPro',
    tagline: '10-algorithm sorting visualizer, 5-language studio & MSBTE lab companion',
    shortDescription:
      'An interactive sorting algorithm learning platform with real-time visualization, step scrubbing, benchmarking, and MSBTE practical support.',
    fullDescription:
      'AlgoViz Pro is an educational algorithm visualization and benchmarking platform built for Computer Engineering students. It visualizes ten sorting algorithms step-by-step, pairs animations with multi-language code implementations (C, C++, Java, Python, TypeScript), benchmarks comparisons and swaps, and aligns with MSBTE lab practical workflows.',
    category: 'AI & Full-Stack',
    featured: true,
    thumbnail: THUMBNAILS.algovizPro,
    accentLabel: 'EdTech · Algorithms',
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Google Gemini API',
    ],
    features: [
      'Ten sorting algorithms with real-time animated visualization',
      'Step-by-step scrubbing and speed controls',
      'Code explanations and 5-language playground (C, C++, Java, Python, TypeScript)',
      'Performance benchmarking lab comparing execution metrics',
      'AI-powered educational assistant & MSBTE 313301 / 22317 practical support',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/AlgoVizPro',
    liveDemoUrl: 'https://algo-viz-pro-blue.vercel.app',
    year: '2026',
    verifiedNote: 'Verified from public repository package.json, README, and Vercel link',
  },
  {
    slug: 'codebuddy-ai',
    name: 'CodeBuddy AI',
    repoName: 'Codebuddy-AI',
    tagline: 'AI programming mentor with Monaco editor, debugger & adaptive quizzes',
    shortDescription:
      'An AI-powered programming learning platform with conversational code explanations, an interactive Monaco editor, and skill quizzes.',
    fullDescription:
      'CodeBuddy AI is a full-stack programming learning platform designed to help students understand complex code, debug errors, and practice algorithmic problem solving. It combines the Gemini API with an embedded Monaco Editor, multi-level explanations (Beginner, Intermediate, Advanced), and interactive progress charts.',
    category: 'AI & Full-Stack',
    featured: true,
    thumbnail: THUMBNAILS.codebuddyAi,
    accentLabel: 'AI Developer Tool',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Monaco Editor',
      'Express',
      'Firebase',
      'Recharts',
      'Google Gemini API',
    ],
    features: [
      'Conversational AI coding assistant with syntax-highlighted Markdown',
      'Context-aware explanations across Beginner, Intermediate, and Advanced levels',
      'Interactive Monaco Editor workspace for writing and inspecting code',
      'Debugging workflows and AI-generated practice quizzes',
      'Analytics charts built with Recharts and validation with Zod',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/Codebuddy-AI',
    liveDemoUrl: 'https://codebuddy-app-murex.vercel.app/',
    year: '2026',
    verifiedNote: 'Verified from public repository package.json, README, and Vercel link',
  },
  {
    slug: 'flowvault',
    name: 'FlowVault',
    repoName: 'personal-finance-dashboard',
    tagline: 'Single-page personal finance ledger with multi-account analytics',
    shortDescription:
      'Personal finance dashboard for multi-account balance tracking, transaction logging, cash-flow visualization, and JSON/CSV export.',
    fullDescription:
      'FlowVault is a clean, responsive single-page personal finance dashboard designed to track Checking, Savings, Credit Card, Investment, and Cash Wallet balances in one place. It calculates real-time net worth, automates balance adjustments on transfers, renders monthly cash-flow analytics, and includes built-in data import and export.',
    category: 'Flagship',
    featured: true,
    thumbnail: THUMBNAILS.flowvault,
    accentLabel: 'Finance · Data Visualization',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: [
      'Multi-account tracking (Checking, Savings, Credit Card, Investment, Cash)',
      'Income, expense, and account-to-account transfer logging',
      'Monthly cash-flow visualization and category breakdown',
      'Built-in data export and import for local portability',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/personal-finance-dashboard',
    year: '2026',
    verifiedNote: 'Verified from public repository README; no hosted demo published yet',
  },
  {
    slug: 'brain-matcher',
    name: 'Brain Matcher',
    repoName: 'Brain-Marcher-',
    tagline: '60FPS 3D-flip memory matching game with Solo, 2P & AI modes',
    shortDescription:
      'Interactive memory matching game featuring 60FPS 3D card flips, solo campaign, local multiplayer, VS AI opponent, and Web Audio synthesis.',
    fullDescription:
      'Brain Matcher (Brain-Marcher-) delivers smooth 60FPS 3D-perspective card flips and multi-mode gameplay in pure browser standards. Players can progress through solo rounds, challenge a friend locally, or compete against a computer opponent with unlockable avatars, power-ups, and synthesized sound effects.',
    category: '3D & Games',
    featured: true,
    thumbnail: THUMBNAILS.arcadeGames,
    accentLabel: 'Interactive Game · Web Audio',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Web Audio API'],
    features: [
      'Solo campaign progression with difficulty scaling',
      'Local 2-player multiplayer and VS AI computer opponent',
      '60FPS CSS 3D card flip animations and power-up mechanics',
      'Procedural sound synthesis via Web Audio API and unlockable avatar shop',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/Brain-Marcher-',
    year: '2026',
    verifiedNote: 'Verified from public repository Brain-Marcher-',
  },
  {
    slug: 'flappy-bird-balanced',
    name: 'Flappy Bird — Balanced Edition',
    repoName: 'fllapy-bird',
    tagline: 'Canvas arcade game with difficulty modes & procedural Web Audio',
    shortDescription:
      'Browser-based arcade game built on HTML5 Canvas featuring Easy/Medium/Hard modes, collision detection, parallax skies, and synthesized audio.',
    fullDescription:
      'Flappy Bird — Balanced Edition refines the classic side-scrolling arcade loop using vanilla JavaScript and HTML5 Canvas. It introduces tunable difficulty presets (adjusting gravity, pipe gaps, and scroll speed), layered parallax backgrounds, crisp collision detection, and zero-asset Web Audio API sound synthesis.',
    category: '3D & Games',
    featured: true,
    thumbnail: THUMBNAILS.arcadeGames,
    accentLabel: 'HTML5 Canvas · Arcade',
    technologies: ['HTML5 Canvas', 'CSS3', 'JavaScript', 'Web Audio API'],
    features: [
      'Easy, Medium, and Hard difficulty presets with tuned physics',
      'Real-time collision detection and persistent high-score tracking',
      'Dynamic parallax scrolling background layers',
      'On-the-fly sound synthesis via Web Audio API without external audio files',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/fllapy-bird',
    year: '2026',
    verifiedNote: 'Verified from public repository fllapy-bird',
  },
  {
    slug: 'student-id-generator',
    name: 'Student ID Card Generator',
    repoName: 'student-id-generator',
    tagline: 'Instant printable student ID builder with live photo upload & PNG export',
    shortDescription:
      'Responsive web application for generating customizable, printable student identity cards with live preview and high-resolution PNG export.',
    fullDescription:
      'Built as a practical student utility, the Student ID Card Generator lets users enter academic details—name, ID number, department, date of birth, and blood group—upload a portrait photo, inspect a live card preview, and export a high-resolution PNG card via html2canvas.',
    category: 'Flagship',
    featured: true,
    thumbnail: THUMBNAILS.flowvault,
    accentLabel: 'Student Utility · Web App',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'html2canvas'],
    features: [
      'Real-time live ID card preview as fields update',
      'Custom student photo upload and framing',
      'One-click high-resolution PNG export using html2canvas',
      'Responsive layout for mobile and desktop browsers',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/student-id-generator',
    year: '2026',
    verifiedNote: 'Verified from public repository student-id-generator',
  },
  {
    slug: 'taskbuddy-prathamesh-os-bot',
    name: 'TaskBuddy / Prathamesh OS Bot',
    repoName: 'prathamesh-os-bot',
    tagline: 'Python + SQLite Telegram productivity & task automation bot',
    shortDescription:
      'Telegram task reminder and productivity bot with command workflows (/tasks, /done, /today) and persistent SQLite storage.',
    fullDescription:
      'Developed across my Telegram automation repositories (prathamesh-os-bot, telegram-bot, and prathamesh-os), this assistant turns Telegram messages into structured tasks, handles reminder/command menus (/tasks, /done, /today, /help), and stores persistent user state inside a local SQLite database (prathamesh_os.db).',
    category: 'AI & Full-Stack',
    featured: true,
    thumbnail: THUMBNAILS.telegramCli,
    accentLabel: 'Automation · Python & SQLite',
    technologies: ['Python', 'python-telegram-bot', 'SQLite'],
    features: [
      'Automated task capture from incoming Telegram messages',
      'Pre-configured Telegram command workflows (/tasks, /done, /today, /help)',
      'Persistent local SQLite storage (prathamesh_os.db)',
      'Lightweight rule-based & automation-ready bot architecture',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/prathamesh-os-bot',
    year: '2026',
    verifiedNote: 'Verified from public repositories prathamesh-os-bot & telegram-bot',
  },
  {
    slug: 'turbocode-ide',
    name: 'TurboCode IDE',
    repoName: 'TurboCode',
    tagline: 'Retro-modern C/C++ IDE bridging classic Turbo C++ with Monaco & GCC',
    shortDescription:
      'A retro-modern C/C++ IDE blending classic Borland Turbo C++ nostalgia with Monaco Editor, GCC/G++ compilation, and clickable diagnostics.',
    fullDescription:
      'TurboCode IDE pairs the nostalgic spirit of Borland Turbo C++ 3.0—familiar to Indian diploma engineering labs—with modern developer ergonomics: Monaco code editing, real GCC/G++ compilation pipelines, clickable compiler error diagnostics, and sandboxed execution.',
    category: 'AI & Full-Stack',
    featured: false,
    thumbnail: THUMBNAILS.codebuddyAi,
    accentLabel: 'Developer Tool · C/C++',
    technologies: ['React', 'TypeScript', 'Vite', 'Monaco Editor', 'Express', 'Tailwind CSS'],
    features: [
      'Monaco Editor with C and C++ syntax awareness',
      'GCC / G++ compilation diagnostics and sandboxed runner architecture',
      'Retro-modern workspace inspired by classic Borland Turbo C++',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/TurboCode',
    liveDemoUrl: 'https://turbo-code-omega.vercel.app',
    year: '2026',
    verifiedNote: 'Verified from public repository TurboCode & Vercel deployment',
  },
  {
    slug: 'campusmate-ai',
    name: 'CampusMate AI',
    repoName: 'Campmate-Ai',
    tagline: 'Smart college assistant tailored for S.E.S. Polytechnic & MSBTE study',
    shortDescription:
      'Academic management and AI study assistant tailored for S.E.S. Polytechnic, Solapur and the MSBTE Diploma in Computer Technology curriculum.',
    fullDescription:
      'CampusMate AI is an academic companion built around the MSBTE Computer Technology curriculum at S.E.S. Polytechnic, Solapur—offering structured study support for C, C++, Java, Python, DBMS normalization, and Data Structures alongside PDF export utilities.',
    category: 'AI & Full-Stack',
    featured: false,
    thumbnail: THUMBNAILS.telegramCli,
    accentLabel: 'Academic Platform · AI',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Firebase', 'jsPDF', 'Gemini API'],
    features: [
      'Subject assistance for C, C++, Java, Python, Data Structures & DBMS',
      'Step-by-step SQL and 1NF/2NF/3NF normalization study guides',
      'PDF export capabilities with jsPDF',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/Campmate-Ai',
    liveDemoUrl: 'https://campusmate-app-eight.vercel.app/',
    year: '2026',
    verifiedNote: 'Verified from public repository Campmate-Ai & Vercel deployment',
  },
  // Academic & Systems Archive (verified repositories)
  {
    slug: 'hospital-management-system',
    name: 'Hospital Management System',
    repoName: 'Hospital-management-system',
    tagline: 'Console-based healthcare & patient record management in C',
    shortDescription:
      'A C console application for managing patient records, unique tracking IDs, doctor directories, and discharge workflows.',
    fullDescription:
      'Developed in C to practice structured file/record handling and menu-driven CLI design, streamlining patient registration, record updates, doctor allocation, and discharge operations.',
    category: 'Academic & Systems',
    featured: false,
    thumbnail: null,
    accentLabel: 'C Programming · Academic',
    technologies: ['C', 'CLI', 'Structures'],
    features: [
      'Add, update, view, and discharge patients with tracking IDs',
      'Doctor directory and ward/record lookups',
      'Menu-driven console navigation',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/Hospital-management-system',
    year: '2026',
    verifiedNote: 'Verified from public repository Hospital-management-system',
  },
  {
    slug: 'restaurant-billing-system',
    name: 'Restaurant Menu & Billing System',
    repoName: 'Restaurant-Menu-Billing-System',
    tagline: 'Terminal menu ordering & itemized tax billing utility in C',
    shortDescription:
      'A C console application allowing users to browse a menu, adjust item quantities, and generate itemized bills with tax calculation.',
    fullDescription:
      'An academic C project implementing structured menu display, interactive order quantity selection, subtotal calculation, and formatted itemized receipt output in the terminal.',
    category: 'Academic & Systems',
    featured: false,
    thumbnail: null,
    accentLabel: 'C Programming · Academic',
    technologies: ['C', 'Terminal UI'],
    features: [
      'Interactive menu selection and quantity adjustments',
      'Automated itemized receipt and tax calculation',
      'Clean console-based ordering loop',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/Restaurant-Menu-Billing-System',
    year: '2026',
    verifiedNote: 'Verified from public repository Restaurant-Menu-Billing-System',
  },
  {
    slug: 'student-grade-management',
    name: 'Student Grade Management System',
    repoName: 'student-grade-management-cpp',
    tagline: 'Object-oriented academic grade tracker built in C++',
    shortDescription:
      'C++ OOP application for recording student marks, computing averages, and managing grade reports.',
    fullDescription:
      'Academic C++ project applying Object-Oriented Programming concepts—classes, encapsulation, and structured record processing—to evaluate and manage student academic performance.',
    category: 'Academic & Systems',
    featured: false,
    thumbnail: null,
    accentLabel: 'C++ OOP · Academic',
    technologies: ['C++', 'OOP'],
    features: [
      'Class-based student record encapsulation',
      'Automated total, percentage, and grade evaluation',
      'Console report generation',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/student-grade-management-cpp',
    year: '2026',
    verifiedNote: 'Verified from public repository student-grade-management-cpp',
  },
  {
    slug: 'amazon-clone-website',
    name: 'Amazon Clone Website',
    repoName: 'Amazon-Clone-website-',
    tagline: 'E-commerce storefront UI layout crafted with semantic HTML & CSS',
    shortDescription:
      'Frontend layout exercise recreating an e-commerce navigation header, product showcase grid, and footer architecture.',
    fullDescription:
      'A foundational HTML and CSS layout study practicing multi-column product grids, responsive header search bars, and clean visual hierarchy.',
    category: 'Academic & Systems',
    featured: false,
    thumbnail: null,
    accentLabel: 'Frontend Layout · Practice',
    technologies: ['HTML5', 'CSS3'],
    features: [
      'Multi-section storefront grid layout',
      'Navigation bar and search header styling',
      'Pure HTML5 and CSS3 implementation',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/Amazon-Clone-website-',
    year: '2026',
    verifiedNote: 'Verified from public repository Amazon-Clone-website-',
  },
  {
    slug: 'browser-pong-webrtc',
    name: 'Browser Pong WebRTC',
    repoName: 'browser-pong-webrtc',
    tagline: 'Zero-dependency Pong with AI, local 2P, and P2P WebRTC multiplayer',
    shortDescription:
      'Single-file HTML game supporting single-player vs AI, local 2-player, and peer-to-peer online multiplayer via WebRTC.',
    fullDescription:
      'An experimental browser game exploring real-time peer-to-peer WebRTC data channels alongside local 2-player and AI gameplay—packed into a zero-dependency single HTML build.',
    category: 'Academic & Systems',
    featured: false,
    thumbnail: null,
    accentLabel: 'WebRTC · Multiplayer',
    technologies: ['HTML5', 'JavaScript', 'WebRTC'],
    features: [
      'Single-player vs AI & local 2-player modes',
      'Peer-to-peer WebRTC multiplayer support',
      'Zero external build dependencies',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/browser-pong-webrtc',
    year: '2026',
    verifiedNote: 'Verified from public repository browser-pong-webrtc',
  },
  {
    slug: 'rulebook-p2p',
    name: 'Rulebook P2P',
    repoName: 'Rulebook-',
    tagline: 'Deployed peer-to-peer web application hosted on Vercel',
    shortDescription:
      'Interactive web project deployed on Vercel exploring clean web interfaces and peer-to-peer workflows.',
    fullDescription:
      'A web application project maintained in my public GitHub portfolio and deployed live on Vercel.',
    category: 'Academic & Systems',
    featured: false,
    thumbnail: null,
    accentLabel: 'Web App · Deployed',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
    features: [
      'Clean responsive web interface',
      'Live Vercel deployment',
    ],
    githubUrl: 'https://github.com/prathameshsutar140/Rulebook-',
    liveDemoUrl: 'https://rulebookp2p.vercel.app/',
    year: '2026',
    verifiedNote: 'Verified from public repository Rulebook- & Vercel link',
  },
];

export const SKILLS: SkillItem[] = [
  // Programming
  {
    name: 'C',
    category: 'Programming',
    stage: 'familiar',
    summary: 'Data structures (stacks, queues, linked lists), sorting, recursion & console apps.',
    appliedIn: ['Hospital Management System', 'Restaurant Billing System', 'Singly Linked List & Sorting'],
  },
  {
    name: 'C++',
    category: 'Programming',
    stage: 'familiar',
    summary: 'Object-Oriented Programming, inheritance, constructors & file-handling systems.',
    appliedIn: ['Student Grade Management', 'Employee Management System', 'OOP Lab Programs'],
  },
  {
    name: 'JavaScript',
    category: 'Programming',
    stage: 'familiar',
    summary: 'DOM manipulation, HTML5 Canvas game loops, Web Audio API & WebRTC experiments.',
    appliedIn: ['FlowVault', 'Brain Matcher', 'Flappy Bird', 'Student ID Generator'],
  },
  {
    name: 'Python',
    category: 'Programming',
    stage: 'familiar',
    summary: 'Telegram automation bots, command routing & SQLite data persistence.',
    appliedIn: ['Prathamesh OS Bot', 'Telegram Productivity Bot'],
  },

  // Frontend
  {
    name: 'HTML5',
    category: 'Frontend',
    stage: 'familiar',
    summary: 'Semantic document structure, Canvas rendering & accessible markup.',
    appliedIn: ['FlowVault', 'Flappy Bird', 'Amazon Clone', 'Student ID Generator'],
  },
  {
    name: 'CSS3 & Tailwind CSS',
    category: 'Frontend',
    stage: 'familiar',
    summary: 'Responsive grids, 3D transforms & modern utility-first styling.',
    appliedIn: ['AlgoViz Pro', 'CodeBuddy AI', 'Brain Matcher', 'GitHub City 3D'],
  },
  {
    name: 'React',
    category: 'Frontend',
    stage: 'familiar',
    summary: 'Component architecture, hooks & interactive multi-view SPAs (React 19).',
    appliedIn: ['AlgoViz Pro', 'CodeBuddy AI', 'GitHub City 3D', 'TurboCode IDE'],
  },
  {
    name: 'TypeScript',
    category: 'Frontend',
    stage: 'familiar',
    summary: 'Typed application state, API contracts & modular Vite/React codebases.',
    appliedIn: ['GitHub City 3D', 'AlgoViz Pro', 'CodeBuddy AI', 'CampusMate AI'],
  },
  {
    name: 'Three.js / WebGL',
    category: 'Frontend',
    stage: 'learning',
    summary: 'Exploring 3D scenes, lighting rigs, camera controls & interactive spatial UIs.',
    appliedIn: ['GitHub City 3D'],
  },

  // Backend & Databases
  {
    name: 'Node.js & Express.js',
    category: 'Backend & Databases',
    stage: 'learning',
    summary: 'Building API routes, server-side Gemini integration & full-stack Vite apps.',
    appliedIn: ['AlgoViz Pro', 'CodeBuddy AI', 'GitHub City 3D', 'TurboCode IDE'],
  },
  {
    name: 'SQLite',
    category: 'Backend & Databases',
    stage: 'familiar',
    summary: 'Lightweight local persistence for Telegram bot tasks and state.',
    appliedIn: ['Prathamesh OS Bot (prathamesh_os.db)'],
  },
  {
    name: 'MySQL & DBMS',
    category: 'Backend & Databases',
    stage: 'learning',
    summary: 'Studying relational schemas, SQL querying & 1NF/2NF/3NF normalization (MSBTE).',
    appliedIn: ['CampusMate AI study modules', 'Academic coursework'],
  },

  // Tools & Platforms
  {
    name: 'Git & GitHub',
    category: 'Tools & Platforms',
    stage: 'familiar',
    summary: 'Daily version control, repository documentation & open-source project hosting.',
    appliedIn: ['53+ public repositories on GitHub'],
  },
  {
    name: 'VS Code',
    category: 'Tools & Platforms',
    stage: 'familiar',
    summary: 'Primary code editor for C, C++, Python, TypeScript, and web workflows.',
    appliedIn: ['All development projects'],
  },
  {
    name: 'Vercel',
    category: 'Tools & Platforms',
    stage: 'familiar',
    summary: 'Deploying live web previews and production React/Vite builds.',
    appliedIn: ['AlgoViz Pro', 'CodeBuddy AI', 'TurboCode IDE', 'CampusMate AI', 'Rulebook P2P'],
  },
  {
    name: 'Google AI Studio & Gemini API',
    category: 'Tools & Platforms',
    stage: 'learning',
    summary: 'Integrating generative AI explanations, quizzes & study workflows into web apps.',
    appliedIn: ['AlgoViz Pro', 'CodeBuddy AI', 'CampusMate AI', 'GitHub City 3D'],
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'edu-ses',
    period: 'Ongoing · MSBTE K-Scheme',
    title: 'Diploma in Computer Engineering (Computer Technology)',
    organization: 'S.E.S. Polytechnic, Solapur',
    type: 'Education',
    verified: true,
    description:
      'Pursuing a Diploma in Computer Engineering with hands-on coursework in C, C++, Data Structures, Algorithms, Database Management Systems, and Computer Graphics.',
  },
  {
    id: 'comp-techmaster',
    period: '2026 · District-Level Competition',
    title: 'Tech-Master 2K26 — C Programming Competition',
    organization: 'Participation Highlight (Subject to Event Certificate Confirmation)',
    type: 'Competition',
    verified: false,
    verificationNote: 'Editable placeholder — add final event date, venue & certificate reference once verified.',
    description:
      'Participated in the district-level Tech-Master 2K26 C Programming competition, applying core C problem-solving and algorithmic logic under timed conditions.',
  },
  {
    id: 'milestone-github',
    period: '2026 · Open Source & Builds',
    title: '50+ Public Repositories Shipped Across C, C++, Python & Web',
    organization: 'GitHub (@prathameshsutar140)',
    type: 'Milestone',
    verified: true,
    description:
      'Consistent public building streak spanning foundational C/C++ data structures, browser games, Telegram automation bots, 3D WebGL experiments, and deployed AI learning apps.',
  },
  {
    id: 'cert-placeholder',
    period: 'Editable Slot',
    title: 'Workshops & Technical Certifications',
    organization: 'Add Verified Certificate / Workshop Provider',
    type: 'Certification & Workshop',
    verified: false,
    verificationNote: 'Placeholder slot kept intentionally unfabricated until verified certificates are attached.',
    description:
      'Reserved space to attach verified technical workshops, hackathon certificates, and academic merit records as they are completed.',
  },
];

export const LINKEDIN_CURATED = {
  profileUrl: 'https://www.linkedin.com/in/prathamesh-sutar-/',
  handle: 'in/prathamesh-sutar-',
  headline: 'Computer Engineering Student at S.E.S. Polytechnic, Solapur · Creative Developer & AI Enthusiast',
  intro:
    'Sharing project builds, MSBTE computer engineering learnings, C/C++ foundations, and experiments in interactive web & AI development.',
  selectedPosts: [
    {
      title: 'Built TurboCode IDE — Retro-Modern C/C++ Environment',
      summary:
        'Combined classic Borland Turbo C++ 3.0 inspiration with Monaco Editor, GCC/G++ compilation diagnostics, and clean web tooling.',
      link: 'https://github.com/prathameshsutar140/TurboCode',
    },
    {
      title: 'Launched AlgoViz Pro for MSBTE Sorting Practicals',
      summary:
        'Visualized 10 sorting algorithms with step-by-step scrubbing, 5-language code views, and benchmarking for fellow engineering students.',
      link: 'https://github.com/prathameshsutar140/AlgoVizPro',
    },
    {
      title: 'Exploring 3D Code Visualization with GitHub City 3D',
      summary:
        'Experimented with Three.js and WebGL to turn repository metadata and activity into an interactive 3D skyline.',
      link: 'https://github.com/prathameshsutar140/GitHub-city-3D',
    },
  ],
};

export const RECRUITER_BRIEF = {
  targetRoles: [
    'Software Engineering Intern',
    'Frontend / Full-Stack Junior Developer',
    'Web & AI Application Intern',
  ],
  availability: 'Available for Internships, Collaborative Projects & Entry-Level Engineering Roles',
  locationPreference: 'Solapur / Pune / Remote (India)',
  strengths: [
    {
      title: 'Ships End-to-End Applications',
      detail:
        'Built and deployed live full-stack web apps (AlgoViz Pro, CodeBuddy AI, TurboCode IDE, CampusMate AI, GitHub City 3D) with real URLs and public source code.',
    },
    {
      title: 'Strong Core CS Foundations',
      detail:
        'Hands-on C and C++ implementations of linked lists, stacks, circular queues, recursion, sorting, and object-oriented inheritance.',
    },
    {
      title: 'Practical AI & Automation Builder',
      detail:
        'Integrated Google Gemini APIs into interactive study/coding tools and built SQLite-backed Python Telegram automation bots.',
    },
    {
      title: 'Consistent Public Learner',
      detail:
        '53+ public GitHub repositories with transparent commit history, clear READMEs, and continuous progression from C fundamentals to TypeScript & WebGL.',
    },
  ],
};

export const KNOWLEDGE_DOMAINS: KnowledgeDomain[] = [
  {
    id: 'dsa-c',
    title: 'Data Structures & Algorithms (C)',
    curriculumTag: 'MSBTE 313301 · Core CS',
    summary:
      'Practical command over pointers, dynamic memory allocation (malloc), linear/binary search, sorting algorithms, and linear data structures.',
    topics: [
      'Singly Linked Lists & Polynomial Ops',
      'Stacks (Array & Linked List)',
      'Queues & Circular Queues',
      'Bubble, Selection & 10 Sorting Methods',
      'Recursion & String Search',
    ],
    proofRepos: [
      {
        label: 'singly-linked-list-operations-c',
        url: 'https://github.com/prathameshsutar140/singly-linked-list-operations-c',
      },
      {
        label: 'stack-implementation-c',
        url: 'https://github.com/prathameshsutar140/stack-implementation-c',
      },
      {
        label: 'circular-queue-array-implementation',
        url: 'https://github.com/prathameshsutar140/circular-queue-array-implementation',
      },
      {
        label: 'AlgoVizPro',
        url: 'https://github.com/prathameshsutar140/AlgoVizPro',
      },
    ],
  },
  {
    id: 'oop-cpp',
    title: 'Object-Oriented Programming (C++)',
    curriculumTag: 'OOP · System Modeling',
    summary:
      'Designing modular console software using classes, constructors, scope resolution, single/multilevel/multiple inheritance, and file handling.',
    topics: [
      'Classes, Objects & Constructors',
      'Single, Multilevel & Multiple Inheritance',
      'Payroll & Deduction Modeling',
      'File Handling & Student Records',
    ],
    proofRepos: [
      {
        label: 'employee-management-system-cpp',
        url: 'https://github.com/prathameshsutar140/employee-management-system-cpp',
      },
      {
        label: 'student-grade-management-cpp',
        url: 'https://github.com/prathameshsutar140/student-grade-management-cpp',
      },
      {
        label: 'cpp-multiple-inheritance-programs',
        url: 'https://github.com/prathameshsutar140/cpp-multiple-inheritance-programs',
      },
    ],
  },
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web & TypeScript',
    curriculumTag: 'React 19 · Express · Vite',
    summary:
      'Building responsive single-page applications, Monaco-embedded coding tools, REST APIs, and production deployments on Vercel.',
    topics: [
      'React 19 & Modular Hooks',
      'TypeScript Strict Modeling',
      'Tailwind CSS v4 & Responsive UI',
      'Node.js & Express API Routes',
    ],
    proofRepos: [
      {
        label: 'Codebuddy-AI',
        url: 'https://github.com/prathameshsutar140/Codebuddy-AI',
      },
      {
        label: 'TurboCode',
        url: 'https://github.com/prathameshsutar140/TurboCode',
      },
      {
        label: 'Campmate-Ai',
        url: 'https://github.com/prathameshsutar140/Campmate-Ai',
      },
    ],
  },
  {
    id: 'graphics-3d',
    title: 'Interactive 3D, Canvas & Graphics',
    curriculumTag: 'WebGL · Three.js · C Graphics',
    summary:
      'Bridging classic computer graphics line-drawing algorithms (DDA, Bresenham) with modern HTML5 Canvas game physics and Three.js WebGL scenes.',
    topics: [
      'DDA & Bresenham Line Algorithms',
      'Three.js Scenes, Lighting & OrbitControls',
      '60FPS Game Loops & Collision Detection',
      'Web Audio API Synthesis & WebRTC P2P',
    ],
    proofRepos: [
      {
        label: 'GitHub-city-3D',
        url: 'https://github.com/prathameshsutar140/GitHub-city-3D',
      },
      {
        label: 'dda-line-algorithm-c',
        url: 'https://github.com/prathameshsutar140/dda-line-algorithm-c',
      },
      {
        label: 'bresenham-line-algorithm-c',
        url: 'https://github.com/prathameshsutar140/bresenham-line-algorithm-c',
      },
      {
        label: 'Brain-Marcher-',
        url: 'https://github.com/prathameshsutar140/Brain-Marcher-',
      },
    ],
  },
  {
    id: 'databases-ai',
    title: 'Databases, Python Bots & Gemini AI',
    curriculumTag: 'SQLite · DBMS · Gemini API',
    summary:
      'Persisting task automation state in SQLite, applying DBMS normalization (1NF–3NF), and integrating Gemini models cleanly via server endpoints.',
    topics: [
      'SQLite Persistence (prathamesh_os.db)',
      'SQL Queries & 1NF / 2NF / 3NF Normalization',
      'Python Telegram Bot Workflows',
      'Google Gemini API Integration',
    ],
    proofRepos: [
      {
        label: 'prathamesh-os-bot',
        url: 'https://github.com/prathameshsutar140/prathamesh-os-bot',
      },
      {
        label: 'telegram-bot',
        url: 'https://github.com/prathameshsutar140/telegram-bot',
      },
      {
        label: 'prathamesh-os',
        url: 'https://github.com/prathameshsutar140/prathamesh-os',
      },
    ],
  },
];

