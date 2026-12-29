import { siGithub, siHackerone, siTryhackme, siWhatsapp } from 'simple-icons'

export const email = 'engomarmostafa1@gmail.com'
export const phone = '+20 109 337 4341'
export const whatsapp = 'https://wa.me/' + phone.replace(/\D/g, '')
export const resumePath = '/Omar-Mostafa-CV.pdf'

const linkedinPath =
  'M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm1.5 9V20.5h3.55V9H3.5Zm1.77-5.75a2.07 2.07 0 1 0 0 4.14 2.07 2.07 0 0 0 0-4.14ZM9.28 9v11.5h3.56v-5.7c0-1.52.29-3.01 2.16-3.01 1.85 0 1.87 1.76 1.87 3.1v5.61h3.57v-6.32c0-3.11-.67-5.48-4.3-5.48a3.76 3.76 0 0 0-3.4 1.86h-.05V9Z'

export const profiles = [
  { title: 'GitHub', href: 'https://github.com/Omar4341', path: siGithub.path },
  { title: 'LinkedIn', href: 'https://www.linkedin.com/in/omar-mostafa-61975b35a/', path: linkedinPath },
  { title: 'HackerOne', href: 'https://hackerone.com/lanos', path: siHackerone.path },
  { title: 'TryHackMe', href: 'https://tryhackme.com/p/engomarmostafa1', path: siTryhackme.path },
  { title: 'WhatsApp', href: whatsapp, path: siWhatsapp.path },
]

export const focusAreas = [
  {
    index: '01',
    icon: 'shield' as const,
    name: 'Web & Offensive Security',
    subtitle: 'Penetration testing, recon & traffic analysis',
    highlight: '3 documented vulnerability findings in Level 3 lab testing',
    copy: 'I dissect HTTP requests, session handling and access controls using Burp Suite across TryHackMe machines and CTF labs. My practice spans reconnaissance, vulnerability assessment and reverse engineering fundamentals.',
    tools: ['Penetration Testing', 'Burp Suite', 'Vulnerability Assessment', 'Reconnaissance', 'CTFs', 'Reverse Engineering'],
  },
  {
    index: '02',
    icon: 'terminal' as const,
    name: 'Linux & Network Architecture',
    subtitle: 'Virtualized labs, routing & protocol behavior',
    highlight: 'Virtualized multi-node lab environments & packet simulation',
    copy: 'I work daily inside Linux virtual machines to understand privilege models, services and system internals, paired with Cisco Packet Tracer to model network topologies and trace how TCP/IP packets move.',
    tools: ['Linux', 'TCP/IP', 'Computer Networking', 'Virtual Machines', 'Cisco Packet Tracer'],
  },
  {
    index: '03',
    icon: 'code' as const,
    name: 'Frontend & Web Engineering',
    subtitle: 'Fast interfaces & modern application architecture',
    highlight: 'Production apps across React, Electron & Cloudflare Workers',
    copy: 'Knowing how web apps are built makes securing them sharper. I craft responsive interfaces with React.js, JavaScript and Tailwind CSS—including IEEE Aswan’s Brand & Build site—while expanding into the MEAN stack.',
    tools: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5 & CSS3', 'MEAN Stack', 'Git & GitHub'],
  },
  {
    index: '04',
    icon: 'nodes' as const,
    name: 'Data, AI & Core Languages',
    subtitle: 'Python data workflows, NLP & compiled foundations',
    highlight: '80+ hours of NTI & Huawei ICT Academy AI coursework',
    copy: 'Through structured AI tracks with NTI and Huawei, I use Python, NumPy and pandas to clean and analyze datasets and explore NLP fundamentals, supported by core programming training in Java and C++.',
    tools: ['Python', 'NumPy', 'pandas', 'NLP Fundamentals', 'Java', 'C++'],
  },
]

export const milestones = [
  {
    icon: 'briefcase' as const,
    role: 'Web Developer',
    org: 'IEEE Aswan Student Branch',
    period: 'Volunteer',
    detail: 'Engineered interactive React.js sections and responsive layouts for the Brand & Build event website.',
    link: { label: 'ieeeasw.dev/brand-and-build', href: 'https://ieeeasw.dev/brand-and-build' },
  },
  {
    icon: 'graduation' as const,
    role: 'B.Sc. in Information Technology',
    org: 'Egyptian E-Learning University (EELU)',
    period: 'Class of 2028',
    detail: 'Faculty of Computers & Information Technology, Aswan — focusing on cybersecurity, networks and software systems.',
  },
]

// Ordered for visual hierarchy: Flagship wide case study first (Dawai), followed by balanced pair (Etqan & Coffee POS)
export const projects = [
  {
    slug: 'dawai',
    featured: true,
    name: 'Dawai',
    url: 'https://dawai-ivory.vercel.app/',
    category: 'HealthTech · Web & Android',
    team: 'Team AO Nexus',
    stack: ['React', 'AI Prescription OCR', 'Safety Guardrails', 'Android'],
    summary: 'An Arabic medicine reference and AI prescription assistant built for patients and pharmacists in Egypt.',
    detail: 'Built collaboratively with Team AO Nexus. Dawai compares local Egyptian medicines and verified alternatives side by side by active ingredient, strength, dosage form and official price—paired with AI prescription reading that enforces strict guardrails against guessing.',
    images: [
      { id: 'dawai', alt: 'Dawai web and Android platform showcase' },
      { id: 'dawai-home', alt: 'Dawai Arabic medicine search and comparison homepage' },
    ],
  },
  {
    slug: 'etqan',
    featured: false,
    name: 'Etqan',
    url: 'https://etqan.etqan-ao.workers.dev/',
    category: 'Education · Web Platform',
    team: 'Team AO Nexus',
    stack: ['React', 'Cloudflare Workers', 'Offline Autosave'],
    summary: 'A structured university exam portal uniting past papers, timed practice quizzes and answer breakdowns.',
    detail: 'Built with Team AO Nexus. Students select their academic year and course, practice real exam sets and inspect the reasoning behind every solution, with automatic state persistence if their connection drops.',
    images: [
      { id: 'etqan', alt: 'Etqan’s Arabic exam portal' },
      { id: 'etqan-home', alt: 'Study materials grouped by academic year' },
    ],
  },
  {
    slug: 'coffee',
    featured: false,
    name: 'Coffee POS',
    url: 'https://github.com/Omar4341/coffee-pos',
    category: 'Retail · Desktop System',
    team: 'Electron & SQLite',
    stack: ['Electron', 'React', 'SQLite'],
    summary: 'An offline-first desktop point-of-sale and inventory system tailored for specialty coffee roasteries.',
    detail: 'Engineered for Ben Al Araishy using Electron, React and SQLite. It handles blends sold by custom gram weight or sealed bag, deducts live stock automatically, and tracks returns, delivery fees and local backups.',
    images: [
      { id: 'coffee', alt: 'Inventory management screen with product analytics' },
    ],
  },
]

export const credentials = [
  { id: 'security-3', title: 'Cybersecurity · Level 3', issuer: 'Skills Area · Microsoft for Startups', date: '2026-09' },
  { id: 'nti-ai', title: 'Artificial Intelligence (AI)', issuer: 'NTI / Huawei Egyptian Talent Academy', date: '2026-09' },
  { id: 'huawei-ai', title: 'HCIA-AI V4.0 Course', issuer: 'Huawei ICT Academy', date: '2026-09' },
  { id: 'security-2', title: 'Cybersecurity · Level 2', issuer: 'Skills Area · Microsoft for Startups', date: '2025-09' },
  { id: 'build-ai', title: 'Build with AI', issuer: 'ITIDA / TIEC · Creativa', date: '2026-09' },
  { id: 'udacity', title: 'Techup Explorer', issuer: 'Udacity · Al Ghurair Foundation', date: '2026-10' },
  { id: 'security-1', title: 'Cybersecurity · Level 1', issuer: 'Skills Area · Microsoft for Startups', date: '2025-07' },
  { id: 'java', title: 'Java Programming (25 hrs)', issuer: 'IEEE Aswan Student Branch · Creativa', date: '2026-02' },
]
