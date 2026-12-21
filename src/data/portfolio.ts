export const PROFILE = {
  name: 'Adithya K. S.',
  wordmark: 'Adithya K.S.',
  roleShort: 'IMCA Student · Developer · Builder',
  positioning: 'Software Development | Artificial Intelligence | Cybersecurity | Technology',
  degree: 'Integrated Master of Computer Applications (IMCA)',
  institution: 'De Paul Institute of Science and Technology (DiST), Angamaly',
  affiliation: 'Affiliated with Mahatma Gandhi University (MGU)',
  academicPeriod: '2024–2029',
  academicYear: 'Year 2',
  graduationYear: '2029',
  location: 'Kerala, India',
  timezoneLabel: 'Kerala, India · Asia/Kolkata',
  availability: 'Open to internships & collaborations',
  email: 'adithyaks2222@gmail.com',
  githubUrl: 'https://github.com/adithyaks2222-ops',
  linkedinUrl: 'https://www.linkedin.com/in/adithya-k-s-03a20i06/',
  photoUrl: 'https://adithyaks2222-ops.github.io/portfolio/assets/images/adithya.png',
  interests: [
    'Software Engineering',
    'Full-Stack Development',
    'Backend Development',
    'Artificial Intelligence',
    'Cybersecurity',
    'Computer Networking',
    'Digital Forensics',
    'Cloud Computing',
  ],
  marqueeItems: [
    'Software Engineering',
    'Full-Stack Development',
    'Backend Development',
    'Artificial Intelligence',
    'Cybersecurity',
    'Computer Networking',
    'Digital Forensics',
    'Cloud Computing',
  ],
  now: [
    { label: 'Studying', value: 'Integrated MCA (2024–2029) · Year 2 at DiST, Angamaly' },
    { label: 'Leadership', value: 'President, Rotaract Club of DiST (2026–2027)' },
    { label: 'Building', value: 'CAPX, PhishEye, StarkForge & practical security tools' },
    { label: 'Based in', value: 'Kerala, India' },
  ],
  certifications: [
    {
      id: 'hackerrank-csharp',
      provider: 'HackerRank — C#',
      role: 'Verified Credential · Oct 2026',
      quote:
        'Verified C# programming certification issued by HackerRank.',
      status: 'Verified',
      badge: 'C#',
      url: 'https://www.hackerrank.com/certificates/103be62753ad',
    },
    {
      id: 'cisco-networking',
      provider: 'Cisco Networking Academy — Networking Basics',
      role: 'Verified Credential · Oct 2026',
      quote:
        'Foundational networking concepts including TCP/IP, UDP, OSI Model, and IP addressing.',
      status: 'Verified',
      badge: 'CSCO',
      url: '',
    },
    {
      id: 'ibm-genai',
      provider: 'IBM — Getting Started with Generative AI',
      role: 'Verified Credential · Jun 2026',
      quote:
        'Foundational generative AI concepts and practical model usage.',
      status: 'Verified',
      badge: 'IBM',
      url: '',
    },
    {
      id: 'hackerrank-sql',
      provider: 'HackerRank — SQL',
      role: 'Verified Credential · May 2026',
      quote:
        'Verified SQL querying and relational database certification issued by HackerRank.',
      status: 'Verified',
      badge: 'SQL',
      url: 'https://www.hackerrank.com/certificates/95e561bd9211',
    },
    {
      id: 'ibm-prompts',
      provider: 'IBM — Craft Precise Prompts for AI Models',
      role: 'Verified Credential · Mar 2026',
      quote:
        'Structured prompt engineering techniques for AI models.',
      status: 'Verified',
      badge: 'IBM',
      url: '',
    },
  ],
  experienceLog: [
    {
      hash: 'a91f4c2',
      branch: 'HEAD -> main',
      period: '2024 – 2029',
      title: 'Integrated MCA (IMCA) — De Paul Institute of Science & Technology (DiST)',
      kind: 'Education · Year 2',
      summary:
        'Five-year dual undergraduate + postgraduate program affiliated with Mahatma Gandhi University (MGU), Angamaly. Coursework spans Programming, Software Development, Computer Networking, DBMS, Operating Systems, and Cybersecurity.',
      tags: ['IMCA', 'C / C++', 'Java', 'DBMS', 'OS', 'Networking'],
    },
    {
      hash: '7c3e10a',
      branch: 'leadership',
      period: '2026 – 2027',
      title: 'President — Rotaract Club of De Paul Institute of Science & Technology',
      kind: 'Leadership & Activities',
      summary:
        'Leading student initiatives, team coordination, and collegiate technology & community service activities as Club President for the 2026–2027 term.',
      tags: ['Leadership', 'Team Coordination', 'Community Initiatives'],
    },
    {
      hash: '4d82b19',
      branch: 'security-tools',
      period: 'Active Builds',
      title: 'Defensive Security & Extension Projects (CAPX, JARVX, PhishEye)',
      kind: 'Project Experience',
      summary:
        'Built Windows endpoint inspection tooling (CAPX with Python/Flask/psutil), a modular Python CLI port scanner (JARVX), and a Manifest V3 phishing analysis extension (PhishEye).',
      tags: ['Python', 'Flask', 'Chrome MV3', 'Sockets', 'psutil'],
    },
    {
      hash: '1f09e55',
      branch: 'web-ai',
      period: 'Active Builds',
      title: 'Web Platforms, Local AI & Interactive Tools',
      kind: 'Project Experience',
      summary:
        'Developed StarkForge (digital logic simulator), CodeBurner (VS Code extension with local Ollama), AR-TREASURE-HUNT (React/Node/MongoDB), TAGGER, and GridVerse.',
      tags: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Ollama'],
    },
  ],
};
export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  context: string;
  year: string;
  category: 'Security' | 'Software' | 'Tooling' | 'Experiment';
  badge: string;
  role: string;
  summary: string;
  metricBefore: string;
  metricAfter: string;
  metricLabel: string;
  tags: string[];
  featuredInDeck: boolean;
  visualVariant: 'jarvx' | 'capx' | 'starkforge' | 'phisheye' | 'geotagger' | 'codeburner' | 'glitched';
  repoUrl: string;
  demoUrl?: string;
  problem: string;
  approach: string;
  result: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'capx',
    index: '01',
    title: 'CAPX',
    context: 'Defensive Security',
    year: 'Developing',
    category: 'Security',
    badge: 'Security',
    role: 'Creator & Developer',
    summary:
      'Cyber Analysis & Protection eXplorer — Windows endpoint analysis and internal defense tool inspecting system health, processes, network activity, and startup persistence.',
    metricBefore: 'Manual',
    metricAfter: '4 CLI Modes',
    metricLabel: 'inspect · monitor · optimize · web',
    tags: ['Python', 'Flask', 'psutil', 'pytest', 'HTML5/CSS3'],
    featuredInDeck: true,
    visualVariant: 'capx',
    repoUrl: 'https://github.com/adithyaks2222-ops/CAPX',
    problem:
      'Inspecting Windows endpoint health, running processes, network connections, and startup persistence manually across separate utilities makes triage slow.',
    approach:
      'Implemented a layered Python architecture (`capx/cli.py`) with `inspect` (JSON export), `monitor` (10s interval), `optimize` (interactive confirmation with critical-process checks), and a local Flask dashboard (`127.0.0.1:5000`) backed by `psutil` and `pytest` tests.',
    result:
      'Status: Actively Developing (7 commits). CLI subcommands, Flask UI, and PyInstaller `.spec` are implemented in source; README documentation is being updated to match.',
  },
  {
    slug: 'phisheye',
    index: '02',
    title: 'PhishEye',
    context: 'Browser Security',
    year: 'Developing',
    category: 'Security',
    badge: 'Security',
    role: 'Creator & Developer',
    summary:
      'Manifest V3 Chrome extension under the JARVX ecosystem that evaluates phishing indicators using URL intelligence and webpage content analysis.',
    metricBefore: 'URL Only',
    metricAfter: 'Safe / Warn / Danger',
    metricLabel: 'Heuristic classification',
    tags: ['JavaScript', 'Chrome MV3', 'HTML5', 'CSS3'],
    featuredInDeck: true,
    visualVariant: 'phisheye',
    repoUrl: 'https://github.com/adithyaks2222-ops/PhishEye',
    problem:
      'Users visiting unfamiliar links often lack immediate, client-side visibility into suspicious URL patterns and page-level phishing indicators.',
    approach:
      'Built a Manifest V3 extension (`content.js`, `popup`, `urlAnalyzer.js`, `contentAnalyzer.js`, `scoringEngine.js`, `threatDatabase.js`) that scores URL and DOM signals locally and classifies pages as Safe, Warning, or Danger.',
    result:
      'Status: Developing (11 commits, `v0.1.0` manifest). Core URL/content analyzers and popup UI are implemented with screenshots; external threat-intel API and AI explanations remain planned.',
  },
  {
    slug: 'jarvx',
    index: '03',
    title: 'JARVX',
    context: 'CLI Networking',
    year: 'Completed v1.0',
    category: 'Security',
    badge: 'Security',
    role: 'Creator & Developer',
    summary:
      'Modular Python cybersecurity CLI tool for educational network scanning, common port inspection, risk classification, and security scoring.',
    metricBefore: 'Raw Ports',
    metricAfter: 'Scored Table',
    metricLabel: '8 common ports · socket CLI',
    tags: ['Python', 'Sockets', 'CLI', 'PyInstaller'],
    featuredInDeck: true,
    visualVariant: 'jarvx',
    repoUrl: 'https://github.com/adithyaks2222-ops/JARVX',
    problem:
      'Beginners learning network security need a transparent, readable CLI tool that explains why open ports matter rather than dumping raw flags.',
    approach:
      'Built a modular Python CLI (`jarvx.py`, `cli.py`, `validator.py`, `scanner.py`, `risk.py`, `mentor.py`, `score.py`, `results.py`) supporting `scan`, `quick`, and `deep` commands over 8 common ports (`21, 22, 23, 25, 53, 80, 110, 443`).',
    result:
      'Status: Completed v1.0 educational CLI. An experimental Tkinter `gui.py` exists in the repository but is not wired into the main CLI entry point.',
  },
  {
    slug: 'starkforge',
    index: '04',
    title: 'StarkForge',
    context: 'CS Learning Platform',
    year: 'Developing',
    category: 'Software',
    badge: 'Software',
    role: 'Creator & Developer',
    summary:
      'Interactive browser-based digital logic simulator and computer science learning platform with Boolean expression parsing and truth-table verification.',
    metricBefore: 'Static Notes',
    metricAfter: 'Live Gates',
    metricLabel: 'AND · OR · NOT · NAND · NOR · XOR · XNOR',
    tags: ['JavaScript (ES6)', 'HTML5', 'CSS3', 'C# Core (Exp.)'],
    featuredInDeck: true,
    visualVariant: 'starkforge',
    repoUrl: 'https://github.com/adithyaks2222-ops/starkforge',
    demoUrl: 'https://adithyaks2222-ops.github.io/starkforge/',
    problem:
      'Digital logic and Boolean algebra are much easier to grasp when students can wire gates and test truth tables interactively in the browser.',
    approach:
      'Engineered a modular vanilla JS app (`CircuitEngine.js`, `CircuitAnalyzer.js`, `ExpressionParser.js`, `TruthTable.js`, `LogicHUD.js`) with 4 views (`OVERVIEW`, `THE FORGE`, `THE ARCHIVES`, `PROVING GROUNDS`) plus an experimental C# core.',
    result:
      'Status: Developing (live on GitHub Pages). Interactive gate simulation and Boolean verification work today; expanded degree/semester curriculum content is on the roadmap.',
  },
  {
    slug: 'codeburner',
    index: '05',
    title: 'CodeBurner',
    context: 'VS Code Extension',
    year: 'Experimental',
    category: 'Experiment',
    badge: 'Experiment',
    role: 'Creator & Developer',
    summary:
      'Experimental AI-powered VS Code extension that critiques code with humorous roasts, technical insights, and suggestions via local Ollama (`llama3`).',
    metricBefore: 'Cloud AI',
    metricAfter: 'Local Ollama',
    metricLabel: 'v0.0.1 · WebviewPanel',
    tags: ['JavaScript', 'VS Code API', 'Ollama (llama3)'],
    featuredInDeck: true,
    visualVariant: 'codeburner',
    repoUrl: 'https://github.com/adithyaks2222-ops/codeburner',
    problem:
      'Developers experimenting with local LLMs want lightweight, entertaining code feedback inside VS Code without sending source code to external cloud APIs.',
    approach:
      'Registered `codeburner.burnCode` in `extension.js` for JS/Python/Java/C/C++, paired heuristic checks with local Ollama (`http://localhost:11434/api/generate`), and rendered results in a VS Code WebviewPanel.',
    result:
      'Status: Experimental (`v0.0.1`). Manual `Burn My Code` command and Webview report are implemented; automatic roast-on-diagnostics mentioned in the README is not implemented.',
  },
  {
    slug: 'ar-treasure-hunt',
    index: '06',
    title: 'AR-TREASURE-HUNT',
    context: 'Full-Stack & AR',
    year: 'Developing',
    category: 'Software',
    badge: 'Software',
    role: 'Developer',
    summary:
      'GPS-based multiplayer AR treasure hunt monorepo combining React 19, Three.js, MindAR, and Leaflet with an Express 5 + MongoDB + Socket.IO backend.',
    metricBefore: 'Single Player',
    metricAfter: 'Real-time',
    metricLabel: 'React 19 · Express 5 · Socket.IO',
    tags: ['React 19', 'Node.js', 'Express 5', 'MongoDB', 'Socket.IO', 'Three.js'],
    featuredInDeck: false,
    visualVariant: 'geotagger',
    repoUrl: 'https://github.com/adithyaks2222-ops/AR-TREASURE-HUNT',
    problem:
      'Coordinating location-based multiplayer treasure hunts requires real-time team state, GPS tracking, and AR clue verification.',
    approach:
      'Structured a full-stack `client/` + `server/` monorepo with JWT authentication, Mongoose models, Express 5 routes (`gpsRoutes`, `arRoutes`, `teamRoutes`, `gameplayRoutes`), and Socket.IO real-time updates.',
    result:
      'Status: Developing (4 commits). Full-stack client/server structure and routes are in place.',
  },
  {
    slug: 'tagger',
    index: '07',
    title: 'TAGGER',
    context: 'Web Utility',
    year: 'Completed',
    category: 'Tooling',
    badge: 'Tooling',
    role: 'Creator & Developer',
    summary:
      'Browser-based GPS Location Image Generator for adding location titles, coordinates, timestamps, and static map previews onto uploaded photos.',
    metricBefore: 'Manual Edit',
    metricAfter: '1-Click PNG',
    metricLabel: 'HTML2Canvas · Static Map API',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'HTML2Canvas'],
    featuredInDeck: false,
    visualVariant: 'geotagger',
    repoUrl: 'https://github.com/adithyaks2222-ops/tagger',
    demoUrl: 'https://adithyaks2222-ops.github.io/tagger/',
    problem:
      'Generating clean GPS-stamped photos with coordinate and map overlays usually requires mobile-only apps or manual image editing.',
    approach:
      'Built a client-side web utility using HTML5, CSS3, JavaScript, Static Map API previews, and HTML2Canvas export.',
    result:
      'Status: Completed (8 commits, live on GitHub Pages).',
  },
  {
    slug: 'gridverse',
    index: '08',
    title: 'GridVerse',
    context: 'Interactive Web App',
    year: 'Completed v1',
    category: 'Experiment',
    badge: 'Experiment',
    role: 'Creator & Developer',
    summary:
      'Interactive image grid puzzle web app ("Reveal. Guess. Conquer.") allowing users to upload images, cover them with 6x6–10x10 numbered tiles, and reveal progressively.',
    metricBefore: 'Static Image',
    metricAfter: '6x6–10x10 Grid',
    metricLabel: 'HTML5 · CSS3 · ES6 JS',
    tags: ['HTML5', 'CSS3', 'JavaScript (ES6)'],
    featuredInDeck: false,
    visualVariant: 'glitched',
    repoUrl: 'https://github.com/adithyaks2222-ops/GridVerse',
    problem:
      'Hosting classroom or club image-guessing games is awkward without a quick browser-based tile-reveal tool.',
    approach:
      'Implemented a client-side grid reveal engine in vanilla HTML5/CSS3/ES6 JS supporting custom image uploads, grid sizes, Reveal All, and reset controls.',
    result:
      'Status: Completed v1 (7 commits). Future enhancements listed in README (timer, sound effects, keyboard shortcuts) remain planned.',
  },
];
export interface StackKey {
  id: string;
  keyLabel: string;
  name: string;
  group: 'Used in Projects' | 'Web & Data' | 'Coursework' | 'Security & Tools';
  levelLabel: string;
  proficiencyPct: number;
  frequency: string;
  description: string;
}

export const STACK_KEYS: StackKey[] = [
  // Group 1: Used in Projects (04)
  {
    id: 'python',
    keyLabel: 'Py',
    name: 'Python',
    group: 'Used in Projects',
    levelLabel: 'Used in CAPX & JARVX',
    proficiencyPct: 82,
    frequency: 'Project-verified',
    description:
      'Used to build CAPX (Windows endpoint inspector with psutil & Flask) and JARVX (modular socket-based CLI port scanner).',
  },
  {
    id: 'javascript',
    keyLabel: 'JS',
    name: 'JavaScript (ES6)',
    group: 'Used in Projects',
    levelLabel: 'Used in StarkForge, PhishEye & CodeBurner',
    proficiencyPct: 84,
    frequency: 'Project-verified',
    description:
      'Used across StarkForge (logic simulator), PhishEye (MV3 Chrome extension), CodeBurner (VS Code extension), TAGGER, and GridVerse.',
  },
  {
    id: 'flask',
    keyLabel: 'Flask',
    name: 'Flask',
    group: 'Used in Projects',
    levelLabel: 'Used in CAPX',
    proficiencyPct: 74,
    frequency: 'Project-verified',
    description:
      'Powers the local web dashboard (`127.0.0.1:5000`) in CAPX for inspecting system health and anomaly reports.',
  },
  {
    id: 'nodejs',
    keyLabel: 'Node',
    name: 'Node.js & Express',
    group: 'Used in Projects',
    levelLabel: 'Used in AR-TREASURE-HUNT',
    proficiencyPct: 72,
    frequency: 'Project-verified',
    description:
      'Backend runtime for AR-TREASURE-HUNT using Express 5, Mongoose, JWT authentication, and Socket.IO.',
  },

  // Group 2: Web & Data (04)
  {
    id: 'html-css',
    keyLabel: 'HTML/CSS',
    name: 'HTML5 & CSS3',
    group: 'Web & Data',
    levelLabel: 'Used in Web Projects',
    proficiencyPct: 86,
    frequency: 'Project-verified',
    description:
      'Semantic markup and responsive layouts across StarkForge, TAGGER, GridVerse, PhishEye popup UI, and portfolio builds.',
  },
  {
    id: 'mongodb',
    keyLabel: 'Mongo',
    name: 'MongoDB',
    group: 'Web & Data',
    levelLabel: 'Used in AR-TREASURE-HUNT',
    proficiencyPct: 68,
    frequency: 'Project & Learning',
    description:
      'Document database used with Mongoose schemas in AR-TREASURE-HUNT.',
  },
  {
    id: 'sql-mysql',
    keyLabel: 'SQL',
    name: 'SQL / MySQL / PL/SQL',
    group: 'Web & Data',
    levelLabel: 'HackerRank SQL Certified · Coursework',
    proficiencyPct: 78,
    frequency: 'Coursework & Certified',
    description:
      'Relational querying, schema design, and procedural SQL explored through IMCA DBMS coursework and verified via HackerRank SQL certification.',
  },
  {
    id: 'ollama',
    keyLabel: 'Ollama',
    name: 'Ollama (Local AI)',
    group: 'Web & Data',
    levelLabel: 'Used in CodeBurner',
    proficiencyPct: 70,
    frequency: 'Experimental Project',
    description:
      'Local LLM inference (`llama3` via `localhost:11434`) integrated into the CodeBurner VS Code extension.',
  },

  // Group 3: Coursework Foundations (04)
  {
    id: 'c-lang',
    keyLabel: 'C',
    name: 'C',
    group: 'Coursework',
    levelLabel: 'IMCA Coursework Foundation',
    proficiencyPct: 72,
    frequency: 'Coursework',
    description:
      'Foundational systems programming, pointers, and data structures studied in IMCA coursework.',
  },
  {
    id: 'cpp',
    keyLabel: 'C++',
    name: 'C++',
    group: 'Coursework',
    levelLabel: 'IMCA Coursework Foundation',
    proficiencyPct: 70,
    frequency: 'Coursework',
    description:
      'Object-oriented programming and algorithmic problem solving in IMCA coursework.',
  },
  {
    id: 'csharp',
    keyLabel: 'C#',
    name: 'C# & .NET Framework',
    group: 'Coursework',
    levelLabel: 'HackerRank C# Certified · Exp. Core',
    proficiencyPct: 74,
    frequency: 'Certified & Experimental',
    description:
      'Verified via HackerRank C# certification (Oct 2026) and explored in StarkForge’s experimental C# core.',
  },
  {
    id: 'java',
    keyLabel: 'Java',
    name: 'Java',
    group: 'Coursework',
    levelLabel: 'IMCA Coursework Foundation',
    proficiencyPct: 70,
    frequency: 'Coursework',
    description:
      'Core object-oriented programming concepts studied as part of IMCA curriculum.',
  },

  // Group 4: Security & Tools (04)
  {
    id: 'networking',
    keyLabel: 'TCP/IP',
    name: 'Networking (TCP/IP, UDP, OSI)',
    group: 'Security & Tools',
    levelLabel: 'Cisco Networking Basics · Coursework',
    proficiencyPct: 76,
    frequency: 'Certified & Coursework',
    description:
      'TCP/IP, UDP, OSI Model, and IP addressing backed by Cisco Networking Academy certification and Python socket programming in JARVX.',
  },
  {
    id: 'kali-linux',
    keyLabel: 'Kali',
    name: 'Linux & Kali Linux',
    group: 'Security & Tools',
    levelLabel: 'Security Labs & Learning',
    proficiencyPct: 70,
    frequency: 'Lab Practice',
    description:
      'Linux CLI workflows and Kali Linux virtual lab environments for defensive security and networking practice.',
  },
  {
    id: 'wireshark',
    keyLabel: 'Shark',
    name: 'Wireshark & Nmap',
    group: 'Security & Tools',
    levelLabel: 'Security Labs & Learning',
    proficiencyPct: 68,
    frequency: 'Lab Practice',
    description:
      'Packet inspection and network discovery practiced in controlled lab environments.',
  },
  {
    id: 'git-tools',
    keyLabel: 'Git',
    name: 'Git, GitHub, VS Code & VMware',
    group: 'Security & Tools',
    levelLabel: 'Daily Developer Tooling',
    proficiencyPct: 82,
    frequency: 'Daily',
    description:
      'Version control across 12 public GitHub repositories, VS Code extension authoring, VMware virtualization, Postman, and Figma.',
  },
];

export const FULL_STACK_GROUPS = [
  {
    title: 'Used in Completed & Developing Projects',
    items: [
      'Python (CAPX, JARVX)',
      'JavaScript ES6 (StarkForge, PhishEye, CodeBurner, TAGGER, GridVerse)',
      'HTML5 & CSS3',
      'Flask (CAPX)',
      'Node.js & Express 5 (AR-TREASURE-HUNT)',
      'React 19 (AR-TREASURE-HUNT)',
      'MongoDB (AR-TREASURE-HUNT)',
      'Chrome Extension MV3 API (PhishEye)',
      'VS Code Extension API (CodeBurner)',
      'Ollama Local AI (CodeBurner)',
      'Socket.IO (AR-TREASURE-HUNT)',
    ],
  },
  {
    title: 'Explored Through IMCA Coursework',
    items: [
      'C',
      'C++',
      'C# (.NET Framework)',
      'Java',
      'SQL / MySQL / PL/SQL',
      'NoSQL concepts',
      'Networking Fundamentals (TCP/IP, UDP, OSI Model)',
      'Operating Systems',
    ],
  },
  {
    title: 'Currently Learning & Security Labs',
    items: [
      'Linux',
      'Kali Linux',
      'Wireshark',
      'Nmap',
      'Digital Forensics',
      'Cloud Computing',
      'Ruby',
      'Basic 3D Modelling & 2D Animation',
    ],
  },
  {
    title: 'Tools & Environments',
    items: [
      'Git',
      'GitHub',
      'Visual Studio Code',
      'VMware',
      'Antigravity',
      'Ollama',
      'Figma',
      'Postman',
    ],
  },
];
export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  summary: string;
  includes: string[];
  scopeLabel: string;
  timelineLabel: string;
  details: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'software-development',
    index: '01',
    title: 'Software development',
    summary:
      'Building focused applications, CLI utilities, and system tools in Python, JavaScript, and C# that solve concrete problems.',
    includes: [
      'Modular Python CLI tools & system monitors (JARVX, CAPX)',
      'Browser & editor extensions (Chrome MV3, VS Code)',
      'Clean, Git-tracked source repositories',
      'Honest documentation of implemented vs planned scope',
    ],
    scopeLabel: 'Internships & Builds',
    timelineLabel: 'Project-based',
    details:
      'Focused on turning ideas into working, verifiable prototypes—from Python socket scanners and psutil inspectors to VS Code and Chrome extensions.',
  },
  {
    slug: 'security-exploration',
    index: '02',
    title: 'Defensive security exploration',
    summary:
      'Learning networking and defensive security through hands-on labs, endpoint inspectors, phishing analyzers, and packet inspection.',
    includes: [
      'Endpoint & process inspection tooling (CAPX)',
      'Client-side phishing heuristic analysis (PhishEye)',
      'TCP/IP, UDP & OSI networking fundamentals',
      'Isolated lab testing with Kali Linux, VMware & Wireshark',
    ],
    scopeLabel: 'Security Labs & Tooling',
    timelineLabel: 'Continuous learning',
    details:
      'Grounded in Cisco Networking Basics certification, IMCA coursework, and practical defensive security experiments.',
  },
  {
    slug: 'web-experiences',
    index: '03',
    title: 'Full-stack & web applications',
    summary:
      'Creating responsive web interfaces and backend services with HTML5, CSS3, JavaScript, Flask, Node.js, React, MySQL, and MongoDB.',
    includes: [
      'Interactive browser apps (StarkForge, TAGGER, GridVerse)',
      'Flask & Express REST backends',
      'MySQL & MongoDB data modeling',
      'Responsive desktop, tablet & mobile layouts',
    ],
    scopeLabel: 'Web & Backend',
    timelineLabel: 'Project-based',
    details:
      'Structured frontend and backend engineering with attention to clarity, responsiveness, and maintainable modules.',
  },
  {
    slug: 'ai-and-automation',
    index: '04',
    title: 'AI & workflow prototyping',
    summary:
      'Exploring local AI model integration (Ollama) and prompt engineering to build practical developer utilities.',
    includes: [
      'Local LLM integration via Ollama APIs (CodeBurner)',
      'Structured prompt design (IBM AI credentials)',
      'Automated file, metadata & diagnostic workflows',
      'Rapid prototype-to-test iteration',
    ],
    scopeLabel: 'AI & Prototypes',
    timelineLabel: 'Iterative',
    details:
      'Backed by IBM Generative AI and Prompt Engineering coursework, applied to local-first developer experiments.',
  },
];
export interface LabItem {
  slug: string;
  title: string;
  kind: 'Experimental' | 'Developing' | 'Completed';
  tag: string;
  meta: string;
  summary: string;
  visualVariant: 'codeburner' | 'glitched' | 'phisheye' | 'geotagger' | 'jarvx' | 'capx' | 'starkforge';
  repoUrl: string;
  demoUrl?: string;
  notes: string;
}

export const LAB_ITEMS: LabItem[] = [
  {
    slug: 'codeburner',
    title: 'CodeBurner',
    kind: 'Experimental',
    tag: 'VS Code + Ollama',
    meta: 'v0.0.1 · Experimental',
    summary: 'AI-powered VS Code extension that critiques code with insights and suggestions using local Ollama (llama3).',
    visualVariant: 'codeburner',
    repoUrl: 'https://github.com/adithyaks2222-ops/codeburner',
    notes: 'Implements `codeburner.burnCode` for JS/Python/Java/C/C++ and renders a WebviewPanel report via local Ollama (`localhost:11434`). Auto-roast on diagnostics is planned, not yet implemented.',
  },
  {
    slug: 'phisheye',
    title: 'PhishEye',
    kind: 'Developing',
    tag: 'Chrome MV3',
    meta: '11 commits · Developing',
    summary: 'Manifest V3 Chrome extension analyzing URLs and DOM content for phishing indicators (Safe / Warning / Danger).',
    visualVariant: 'phisheye',
    repoUrl: 'https://github.com/adithyaks2222-ops/PhishEye',
    notes: 'Implements `content.js`, popup UI, `urlAnalyzer.js`, `contentAnalyzer.js`, `scoringEngine.js`, and local `threatDatabase.js`. External threat-intel APIs remain planned.',
  },
  {
    slug: 'starkforge',
    title: 'StarkForge',
    kind: 'Developing',
    tag: 'Logic Simulator',
    meta: 'Live Demo · Developing',
    summary: 'Browser-based digital logic simulator with Boolean expression parsing and truth-table verification.',
    visualVariant: 'starkforge',
    repoUrl: 'https://github.com/adithyaks2222-ops/starkforge',
    demoUrl: 'https://adithyaks2222-ops.github.io/starkforge/',
    notes: 'Implemented in vanilla HTML5/CSS3/ES6 JS with 4 views (`OVERVIEW`, `THE FORGE`, `THE ARCHIVES`, `PROVING GROUNDS`) plus an experimental C# core.',
  },
  {
    slug: 'tagger',
    title: 'TAGGER',
    kind: 'Completed',
    tag: 'Web Utility',
    meta: 'Live Demo · Completed',
    summary: 'Browser-based GPS Location Image Generator using HTML2Canvas and Static Map API.',
    visualVariant: 'geotagger',
    repoUrl: 'https://github.com/adithyaks2222-ops/tagger',
    demoUrl: 'https://adithyaks2222-ops.github.io/tagger/',
    notes: 'Upload an image, enter location title, coordinates, and timestamp, preview a GPS-style overlay, and export as PNG.',
  },
  {
    slug: 'gridverse',
    title: 'GridVerse',
    kind: 'Completed',
    tag: 'Interactive App',
    meta: 'v1 · Completed',
    summary: 'Interactive image grid puzzle web app (6x6 to 10x10 reveal tiles) built with HTML5, CSS3, and ES6 JS.',
    visualVariant: 'glitched',
    repoUrl: 'https://github.com/adithyaks2222-ops/GridVerse',
    notes: 'Core tile-reveal puzzle is completed; planned enhancements include timer, sound effects, and keyboard shortcuts.',
  },
  {
    slug: 'jarvx',
    title: 'JARVX',
    kind: 'Completed',
    tag: 'Python CLI',
    meta: 'v1.0 · Completed CLI',
    summary: 'Modular Python CLI tool for scanning 8 common ports, mapping risk levels, and scoring results.',
    visualVariant: 'jarvx',
    repoUrl: 'https://github.com/adithyaks2222-ops/JARVX',
    notes: 'CLI pipeline (`scan`, `quick`, `deep`) is completed for educational use; `gui.py` (Tkinter) is an unused experimental file.',
  },
];
export interface WritingPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  body: string[];
}

export const WRITING_POSTS: WritingPost[] = [
  {
    slug: 'building-capx-windows-endpoint-inspector',
    title: 'Structuring CAPX: separating collectors, risk scoring, and Flask UI',
    category: 'Defensive Security',
    date: 'Build Note 01',
    readTime: 'Project note',
    summary:
      'Lessons from organizing CAPX into separate collector, detection, risk, and CLI/Flask layers using Python and psutil.',
    body: [
      'When building CAPX (Cyber Analysis & Protection eXplorer), keeping data collection separate from risk scoring made it much easier to expose the same engine through both CLI commands (`inspect`, `monitor`, `optimize`) and a local Flask web dashboard.',
      'Using `psutil` alongside explicit critical-process safety checks ensures interactive optimization never touches essential Windows processes without confirmation.',
    ],
  },
  {
    slug: 'client-side-phishing-heuristics-with-mv3',
    title: 'Evaluating URL & DOM phishing signals in a Manifest V3 extension',
    category: 'Browser Security',
    date: 'Build Note 02',
    readTime: 'Project note',
    summary:
      'How PhishEye splits URL analysis, content inspection, and local scoring across MV3 extension modules.',
    body: [
      'PhishEye separates URL heuristics (`urlAnalyzer.js`), webpage content checks (`contentAnalyzer.js`), and scoring (`scoringEngine.js`) so each signal can be tuned independently.',
      'Keeping the initial classification (`Safe`, `Warning`, `Danger`) client-side avoids external latency while laying groundwork for future threat-intelligence integrations.',
    ],
  },
  {
    slug: 'running-local-llms-in-vscode-with-ollama',
    title: 'Connecting a VS Code WebviewPanel to local Ollama (llama3)',
    category: 'AI & Tooling',
    date: 'Build Note 03',
    readTime: 'Project note',
    summary:
      'Notes from building CodeBurner v0.0.1 to send active editor snippets to `localhost:11434` without cloud APIs.',
    body: [
      'CodeBurner demonstrates that a lightweight VS Code extension can query a local Ollama instance (`llama3`) over HTTP and render structured feedback inside a WebviewPanel.',
      'Pairing basic local heuristics with local LLM output keeps source code on the developer machine.',
    ],
  },
  {
    slug: 'boolean-algebra-and-truth-tables-in-vanilla-js',
    title: 'Parsing Boolean expressions and truth tables in StarkForge',
    category: 'Computer Science',
    date: 'Build Note 04',
    readTime: 'Project note',
    summary:
      'How StarkForge evaluates AND, OR, NOT, NAND, NOR, XOR, and XNOR gates directly in the browser.',
    body: [
      'StarkForge pairs an interactive gate canvas (`CircuitEngine.js`) with an expression parser (`ExpressionParser.js`) and truth table generator (`TruthTable.js`) so students can verify logic circuits visually.',
    ],
  },
];
export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    index: '01',
    question: 'What are you currently studying and when do you graduate?',
    answer:
      'I am in Year 2 of the five-year Integrated Master of Computer Applications (IMCA, 2024–2029) at De Paul Institute of Science and Technology (DiST), Angamaly, Kerala (affiliated with Mahatma Gandhi University).',
  },
  {
    index: '02',
    question: 'Are you open to internships or collaborative projects?',
    answer:
      'Yes. I am actively seeking software engineering internships, co-op opportunities, and collaborative technical builds across system utilities, web platforms, AI prototypes, and defensive security tooling—both in India and remotely.',
  },
  {
    index: '03',
    question: 'Which technologies have you used in actual projects vs coursework?',
    answer:
      'In shipped or developing projects I have used Python, JavaScript (ES6), HTML5, CSS3, Flask, Node.js, Express 5, React 19, MongoDB, Chrome MV3 APIs, VS Code APIs, and Ollama. Through IMCA coursework I have studied C, C++, C#, Java, SQL/MySQL/PL-SQL, Operating Systems, and Networking Fundamentals.',
  },
  {
    index: '04',
    question: 'What is your leadership role at DiST?',
    answer:
      'I serve as President of the Rotaract Club of De Paul Institute of Science and Technology (DiST) for the 2026–2027 term, leading student initiatives, team coordination, and collegiate workshops (listed under Leadership & Activities).',
  },
  {
    index: '05',
    question: 'Where can I inspect your source code and certifications?',
    answer:
      'All 12 public repositories—including CAPX, JARVX, PhishEye, StarkForge, CodeBurner, AR-TREASURE-HUNT, TAGGER, and GridVerse—are available on GitHub at github.com/adithyaks2222-ops. HackerRank C# and SQL certificates include direct verification links in the Credentials section.',
  },
  {
    index: '06',
    question: 'How can I reach you directly?',
    answer:
      'You can email me at adithyaks2222@gmail.com or use the Contact page to draft a message.',
  },
];
