export const NAV_ITEMS = [
  { id: 'top', label: 'Top' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: "Let's Work" },
];

export const PROFILE_DATA = {
  name: 'Muhammad Mario Auliarahman',
  firstLineName: 'Muhammad Mario',
  lastLineName: 'Auliarahman',
  tagline: 'Informatics Undergraduate • Software Developer • UI/UX & QA Enthusiast',
  intro:
    'Building user-centered digital interfaces, reliable full-stack applications, and well-tested software systems from Bandung, Indonesia.',
  cvUrl: '/CV_Mario_Auliarahman.pdf',
  cvFileName: 'CV_Mario_Auliarahman.pdf',
  email: 'marioauliarahman@gmail.com',
  githubUrl: 'https://github.com/sayaio',
  linkedinUrl: 'https://www.linkedin.com/in/marioauliarahman/',
  defaultPhoto: '/profile-1.png',
  hoverPhoto: '/profile-2.png',
};

export const ABOUT_DATA = {
  label: '01 // ABOUT ME',
  heading: 'Bridging User-Centered Design, Clean Code, and Software Quality.',
  body:
    'I am an undergraduate Informatics student with a strong interest and passion in software development, UI/UX design, and Quality Assurance/Quality Control. Proficient in designing user-centered digital interfaces, implementing code, and conducting software testing through academic projects. I possess strong problem-solving and critical thinking abilities, along with a proven track record of collaborating effectively within teams and working independently to achieve project goals.',
  highlights: [
    'B.Sc. Informatics — Telkom University',
    'UI/UX Design & Prototyping',
    'Full-Stack Development',
    'Software QA / QC Testing',
  ],
};

export const HARD_SKILL_GROUPS = [
  {
    smallLabel: 'CODE',
    title: 'PROGRAMMING LANGUAGES',
    description: 'Core languages I use to build web, mobile, and system-level software.',
    badges: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'PHP', 'Golang', 'C', 'C++', 'SQL'],
  },
  {
    smallLabel: 'DEV & UI/UX',
    title: 'FRAMEWORKS & DEV TOOLS',
    description:
      'Tools and platforms for interface prototyping, API testing, databases, and deployment.',
    badges: [
      'Figma',
      'Postman',
      'Git',
      'GitHub',
      'MySQL',
      'Supabase',
      'Docker',
      'Vercel',
      'Railway',
      'React Native',
      'Laravel',
    ],
  },
  {
    smallLabel: 'CREATIVE & OFFICE',
    title: 'MULTIMEDIA & PRODUCTIVITY',
    description:
      'Software for visual design, video editing, documentation, and operational reporting.',
    badges: [
      'Adobe Photoshop',
      'Adobe Premiere Pro',
      'CorelDRAW',
      'Canva',
      'CapCut',
      'Microsoft Office',
      'Figma',
    ],
  },
];

export const SOFT_SKILLS_DATA = {
  smallLabel: 'INTERPERSONAL & LEADERSHIP',
  title: 'SOFT SKILLS',
  description:
    'Leadership, technical mentoring, and cross-functional collaboration honed through teaching labs, leading startup teams, and organizing large-scale events.',
  badges: [
    'Project Management',
    'Technical Mentoring',
    'Team Leadership',
    'Public Speaking',
    'Cross-Functional Collaboration',
    'Event & Logistics Coordination',
    'Problem Solving & Troubleshooting',
    'Stakeholder Communication',
    'Adaptability & Fast Learning',
  ],
};

export const PROJECTS_DATA = [
  {
    id: 'nachoan-ar',
    title: 'NACHOAN-AR',
    subtitle: 'WebAR · Interactive 3D Food Menu',
    category: 'WebAR · 2026',
    year: '2026',
    description:
      'Interactive WebAR food menu application for NACHOAN featuring 3D hologram food models and real-time nutrition information.',
    techStack: ['WebAR', 'MindAR.js', 'A-Frame', 'Three.js', 'Vercel'],
    thumbnail: '/NACHOANARTUMBNAIL.jpeg',
    thumbnailAlt:
      'NACHOAN-AR WebAR interactive 3D pizza cone hologram menu with real-time nutrition facts overlay on smartphone',
    liveDemoUrl: 'https://nachoan-ar.vercel.app',
    codeTag: 'PRJ // 01',
    featured: true,
  },
  {
    id: 'diffatech',
    title: 'DiffaTech',
    subtitle: 'Inclusive IT Career & Accessibility Web Platform',
    category: 'Full-Stack Web App',
    year: '2026',
    description:
      'An accessible professional networking and IT job-matching platform designed with WCAG compliance in mind to empower talents with disabilities.',
    techStack: ['Web Stack', 'Supabase', 'Accessibility (WCAG)', 'UI/UX'],
    thumbnail: '/DiffaTechTumbnail.jpeg',
    thumbnailAlt:
      'DiffaTech inclusive IT career and WCAG 2.1 accessibility web platform preview on desktop and mobile screens',
    liveDemoUrl: 'https://diffatech.vercel.app/',
    codeTag: 'PRJ // 02',
  },
  {
    id: 'humana-app',
    title: 'HUMANA APP',
    subtitle: 'Tutor Marketplace & Learning Companion',
    category: 'Mobile App & UI/UX Design',
    year: '2026',
    description:
      'A mobile marketplace connecting learners with verified tutors, complete with end-to-end user flows, UML system architecture, and usability testing.',
    techStack: ['Figma', 'React Native', 'UI/UX Design', 'System Architecture'],
    thumbnail: '/HumanaTumbnail.jpeg',
    thumbnailAlt:
      'HUMANA APP mobile tutor marketplace and learning companion screens showcasing lesson booking and subjects',
    figmaUrl:
      'https://www.figma.com/design/f08UxB3USbm14i1bAp9Z1p/HUMANA-APP?node-id=355-1140&t=Eyi4KJufBXMNMoDL-1',
    figmaEmbedUrl:
      'https://embed.figma.com/design/f08UxB3USbm14i1bAp9Z1p/HUMANA-APP?node-id=355-1140&embed-host=share',
    statusBadge: 'App Link Coming Soon',
    codeTag: 'PRJ // 03',
  },
  {
    id: 'mediviz-app',
    title: 'MEDIVIZ APP',
    subtitle: 'Medical Visualization & Health Companion Prototype',
    category: 'UI/UX Prototype',
    year: '2026',
    description:
      'A user-centered healthcare mobile application prototype focused on clear medical data visualization, intuitive patient navigation, and clean visual hierarchy.',
    techStack: ['Figma', 'UI/UX Prototyping', 'Design System'],
    thumbnail: '/MedivizAppTumbnail.jpeg',
    thumbnailAlt:
      'MEDIVIZ APP healthcare mobile prototype showing interactive body map and family health status overview',
    figmaUrl:
      'https://www.figma.com/design/RiQ7EoQUjnDXOxfOfLEsJm/MEDIVIZ-APP?node-id=0-1&t=AwDjvuPfxLp1cKRL-1',
    figmaEmbedUrl:
      'https://embed.figma.com/design/RiQ7EoQUjnDXOxfOfLEsJm/MEDIVIZ-APP?node-id=0-1&embed-host=share',
    codeTag: 'PRJ // 04',
  },
  {
    id: 'kangsayur',
    title: 'KangSayur',
    subtitle: 'Real-Time Mobile Vegetable Vendor Tracker',
    category: 'UI/UX Case Study (In Progress)',
    year: '2026',
    description:
      'A mobile application concept designed from field user research to help households track nearby mobile vegetable vendors in real time and pre-order daily produce.',
    techStack: ['Figma', 'User Research', 'Wireframing'],
    thumbnail: '/KangSayurTumbnail.jpeg',
    thumbnailAlt:
      'KangSayur web and mobile platform tracking local vegetable vendors with live map and pre-order produce list',
    statusBadge: 'Figma Prototype Coming Soon',
    codeTag: 'PRJ // 05',
  },
];

// Sorted strictly newest -> oldest from top to bottom
export const WORK_EXPERIENCE = [
  {
    id: 'practicum-assistant',
    role: 'Practicum Assistant — Operating Systems',
    organization: 'Informatics Laboratory, Telkom University',
    period: 'Sep 2026 – Present',
    description:
      'Guided undergraduate students through hands-on Linux CLI and Xinu OS lab sessions, performed real-time technical troubleshooting, and evaluated weekly practicum assignments.',
    images: [],
  },
  {
    id: 'match-official',
    role: 'Match Official (Referee & Judge)',
    organization: 'Perisai Diri Bandung Championship 2026',
    period: 'Jun 2026',
    description:
      'Officiated competitive Pencak Silat matches as a certified branch-level referee and judge, ensuring strict adherence to tournament rules, fair scoring, and athlete safety.',
    images: [
      {
        src: '/WASJUR-1.jpg',
        alt: 'Match officials greeting judges table before Pencak Silat bouts at Perisai Diri Bandung Championship 2026',
        caption: 'Perisai Diri Bandung Championship 2026 — Officials Briefing & Arena Protocol',
        objectPosition: '50% 42%',
        width: 5184,
        height: 3456,
      },
      {
        src: '/WASJUR-2.jpg',
        alt: 'Judges scoring ringside during Perisai Diri Bandung Championship 2026',
        caption: 'Perisai Diri Bandung Championship 2026 — Ringside Match Judging',
        objectPosition: '50% 45%',
        width: 3456,
        height: 5184,
      },
      {
        src: '/WASJUR-3.jpg',
        alt: 'Referee officiating youth Pencak Silat match on competition mat',
        caption: 'Perisai Diri Bandung Championship 2026 — Center Mat Officiating',
        objectPosition: '50% 35%',
        width: 5184,
        height: 3456,
      },
    ],
  },
];

// Sorted strictly newest -> oldest from top to bottom
export const ORGANIZATION_EXPERIENCE = [
  {
    id: 'talent-manager-rhythmics',
    role: 'Talent Manager',
    organization: 'Rhythmics — Informatics Music Community, Telkom University',
    period: 'Mar 2026 – Present',
    description:
      'Managed performer scheduling, artist coordination, and stage readiness for student musicians across campus events and community showcases.',
    images: [
      {
        src: '/Talent-Managers.jpg',
        alt: 'Rhythmics Talent Managers feature poster showing Muhammad Mario Auliarahman and co-manager',
        caption: 'Rhythmics — Informatics Music Community Talent Management Team',
        objectPosition: '50% 42%',
        width: 1184,
        height: 1600,
      },
    ],
  },
  {
    id: 'pr-staff-pdbc',
    role: 'Public Relations Staff',
    organization: 'Perisai Diri Bandung Championship 2026',
    period: 'Apr 2026 – Jun 2026',
    description:
      'Managed external communications, institutional partnerships, and official event licensing coordination with regional sports bodies and stakeholders.',
    images: [
      {
        src: '/PanitiaPDBC-2026.jpg',
        alt: 'Committee and Public Relations team at Perisai Diri Bandung Championship 2026',
        caption: 'Perisai Diri Bandung Championship 2026 — Committee & PR Coordination Team',
        objectPosition: '50% 42%',
        width: 5184,
        height: 3456,
      },
    ],
  },
  {
    id: 'pkkmb-lo',
    role: 'Liaison Officer (LO)',
    organization: 'PKKMB Telkom University 2025',
    period: 'May 2025 – Sep 2025',
    description:
      'Coordinated and mentored incoming freshmen cohorts throughout university orientation, ensuring smooth schedule execution, clear communication, and participant engagement.',
    images: [
      {
        src: '/PKKMB-1.jpg',
        alt: 'Liaison Officers seated with freshmen cohort 501006 on Telkom University steps',
        caption: 'PKKMB Telkom University 2025 — Cohort 501006 Mentorship Group',
        objectPosition: '50% 56%',
        width: 3213,
        height: 5712,
      },
      {
        src: '/PKKMB-2.jpg',
        alt: 'PKKMB Telkom University 2025 orientation committee and freshmen large group photo',
        caption: 'PKKMB Telkom University 2025 — Freshmen Orientation Cohort',
        objectPosition: '50% 48%',
        width: 4160,
        height: 2340,
      },
      {
        src: '/PKKMB-3.jpg',
        alt: 'PKKMB Telkom University 2025 Liaison Officer division team photo at dusk',
        caption: 'PKKMB Telkom University 2025 — Liaison Officer Division Team',
        objectPosition: '50% 46%',
        width: 4032,
        height: 3024,
      },
    ],
  },
];

// Defined after data arrays so counters stay 100% dynamically synced
export const HERO_TELEMETRY = {
  currently: {
    label: 'CURRENTLY',
    title: 'Informatics Undergraduate',
    subtitle: 'Telkom University • OS Practicum Asst.',
  },
  latestProject: {
    label: 'LATEST PROJECT',
    title: PROJECTS_DATA[0]?.title || 'NACHOAN-AR',
    subtitle: (PROJECTS_DATA[0]?.category || 'WEBAR · 2026').toUpperCase(),
  },
  atAGlance: {
    label: 'AT A GLANCE',
    stats: [
      { label: 'PROJECTS', value: String(PROJECTS_DATA.length) },
      { label: 'EXPERIENCES', value: String(WORK_EXPERIENCE.length) },
      { label: 'ORGS', value: String(ORGANIZATION_EXPERIENCE.length) },
    ],
  },
};
