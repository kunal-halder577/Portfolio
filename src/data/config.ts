// ============================================================
// src/data/config.ts
// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to update skills, projects, and experience.
// The UI automatically reflects every change — no component
// editing needed.
// ============================================================

// ─── PERSONAL INFO ────────────────────────────────────────────
export const personal = {
  name:        'Kunal',
  fullName:    'Kunal Halder',
  title:       'Full-Stack Developer',
  tagline:     'I craft fast, scalable digital systems — from pixel-perfect UIs to battle-hardened backends.',
  email:       'kunalhalder177@gmail.com',
  github:      'https://github.com/kunal-halder577',
  linkedin:    'https://www.linkedin.com/in/kunal-halder-338b32281/',
  resumeUrl:   '/resume.pdf',
  avatarUrl:   '/avatar.jpg', // optional
  location:    'Kolkata, India',
  availability: 'Open to full-time & freelance opportunities',
};

// ─── SKILLS ───────────────────────────────────────────────────
// Add or remove skills freely. Categories: "Frontend" | "Backend" | "DevOps" | "Language" | "Tools"
export type SkillCategory = 'Frontend' | 'Backend' | 'DevOps' | 'Language' | 'Tools';

export interface Skill {
  name:     string;
  category: SkillCategory;
  color:    string; // tailwind bg color token for the badge glow
  // SVG path data (the inner <path> d="..." of a 24x24 viewBox icon)
  icon:     string;
}

export const skills: Skill[] = [
  // ── Languages ──
  {
    name: 'Java',
    category: 'Language',
    color: '#ED8B00',
    icon: 'M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0 0-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.772-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.774-.892 3.774-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.542 1.644-2.469 6.197-3.665 5.19-7.624M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639',
  },
  {
    name: 'JavaScript',
    category: 'Language',
    color: '#F7DF1E',
    icon: 'M3 3h18v18H3V3zm4.73 15.04c.4.85 1.19 1.55 2.54 1.55 1.5 0 2.53-.8 2.53-2.55v-5.78h-1.7V17c0 .86-.35 1.08-.9 1.08-.58 0-.82-.4-1.09-.87l-1.38.83zm6.44-.16c.5.98 1.51 1.71 3.09 1.71 1.6 0 2.8-.83 2.8-2.36 0-1.41-.81-2.04-2.25-2.66l-.42-.18c-.73-.31-1.04-.52-1.04-1.02 0-.41.31-.73.81-.73.48 0 .8.21 1.09.73l1.31-.87c-.55-.96-1.33-1.33-2.4-1.33-1.51 0-2.48.96-2.48 2.23 0 1.38.81 2.03 2.03 2.55l.42.18c.78.34 1.24.55 1.24 1.13 0 .48-.45.83-1.15.83-.83 0-1.31-.43-1.67-1.03l-1.38.82z',
  },
  {
    name: 'HTML/CSS',
    category: 'Language',
    color: '#E44D26',
    icon: 'M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4zm13.1 4H8.9l.2 2h7.8l-.6 6.5L12 17l-4.3-1.5-.3-3.5h2l.1 1.8L12 15l2.5-.7.3-2.8H7.7L7.1 7h9.8l-.8 7.5z',
  },
  {
    name: 'TypeScript',
    category: 'Language',
    color: '#3178C6',
    icon: 'M3 3h18v18H3V3zm10.5 13.5v-1.5h-3v-1.5h3v-3h-4.5V12h4.5v1.5h-3v1.5h4.5V16.5H13.5z',
  },
  // ── Frontend ──
  {
    name: 'React',
    category: 'Frontend',
    color: '#61DAFB',
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H7l5-8v4h4l-5 8z',
  },
  {
    name: 'Astro',
    category: 'Frontend',
    color: '#FF5D01',
    icon: 'M12.001 2L4.5 19.5h3.5l1.5-4h5l1.5 4h3.5L12.001 2zm-1.25 10.5l1.25-3.5 1.25 3.5h-2.5z',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    color: '#38BDF8',
    icon: 'M12 6C9.33 6 7.67 7.33 7 10c1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.27 10.8 14.73 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.73 7.2 14.27 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.27 16.8 9.73 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.73 13.2 9.27 12 7 12z',
  },
  // ── Backend ──
  {
    name: 'Node.js',
    category: 'Backend',
    color: '#68A063',
    icon: 'M12 1.85L3 6.5v9.32l9 5.33 9-5.33V6.5L12 1.85zM12 4l6.5 3.5L12 11 5.5 7.5 12 4zM5 9.18L11 12.5v6.32l-6-3.5V9.18zM13 18.82V12.5l6-3.32v6.14l-6 3.5z',
  },
  {
    name: 'Express',
    category: 'Backend',
    color: '#c7c7c7',
    icon: 'M3 5h18v2H3V5zm0 6h18v2H3v-2zm0 6h18v2H3v-2z',
  },
  {
    name: 'MongoDB',
    category: 'Backend',
    color: '#47A248',
    icon: 'M12 2C9 2 6.5 7 6.5 12.5c0 2.8 1 5.3 2.5 7L12 22l3-2.5c1.5-1.7 2.5-4.2 2.5-7C17.5 7 15 2 12 2zm0 2.5c1.5 0 3.5 3.5 3.5 8 0 2-.6 3.8-1.5 5L12 19l-2-1.5c-.9-1.2-1.5-3-1.5-5 0-4.5 2-8 3.5-8z',
  },
  {
    name: 'Redis',
    category: 'Backend',
    color: '#DC382D',
    icon: 'M2 14l10 4 10-4-10-4-10 4zm0-4l10 4 10-4-10-4-10 4zm10-8L2 6l10 4 10-4-10-4z',
  },
  // ── DevOps & Tools ──
  {
    name: 'Git',
    category: 'Tools',
    color: '#F05032',
    icon: 'M21.007 11.292L12.708 3a1 1 0 0 0-1.414 0l-1.768 1.768 2.122 2.122a1.25 1.25 0 0 1 1.58 1.59l2.04 2.04a1.25 1.25 0 1 1-.748.748l-1.903-1.902v5a1.25 1.25 0 1 1-1 0V9.28a1.25 1.25 0 0 1-.662-1.642L8.837 5.533 3 11.37a1 1 0 0 0 0 1.414l8.3 8.3a1 1 0 0 0 1.414 0l8.3-8.3a1 1 0 0 0-.007-1.492z',
  },
  {
    name: 'Docker',
    category: 'DevOps',
    color: '#2496ED',
    icon: 'M13.5 9H12V7.5h1.5V9zm0 2.5H12V10h1.5v1.5zM11 9H9.5V7.5H11V9zm0 2.5H9.5V10H11v1.5zM8.5 9H7V7.5h1.5V9zm0 2.5H7V10h1.5v1.5zm8 0h-1.5V10H16.5v1.5zm0-2.5H15V7.5h1.5V9zm2.17 3.77A3.15 3.15 0 0 1 18 13a3.37 3.37 0 0 1-2.5-1H3.86A4.07 4.07 0 0 0 8 16h9c2.77 0 4.76-2.46 3.67-5.73z',
  },
  {
    name: 'Vercel',
    category: 'Tools',
    color: '#ffffff',
    icon: 'M12 2L2 19.5h20L12 2z',
  },
  {
    name: 'Postman',
    category: 'Tools',
    color: '#FF6C37',
    icon: 'M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643c4.389-4.376 5.18-4.418 5.996-3.753zm-4.863 4.861l4.44-4.44a.62.62 0 1 1 .847.903l-4.699 4.4-.588-.863zm-1.651.618l.793.793-.952 1.172-.156-.156a.293.293 0 0 0-.413.413l.179.18-1.235 1.219-.336-.336c.306-1.055 1.195-2.587 2.12-3.285zm-2.956 4.057l.432.432a.293.293 0 0 0 .413-.413l-.432-.432 1.185-1.169.329.329-.162 1.698-2.372 2.219a.74.74 0 0 1-.218-.437l.825-2.227zm-1.667 3.14c-.067-.024-.126-.067-.176-.123l1.802-1.805-.213 1.996-1.413-.068zm4.248.517l-2.44-.118.195-1.808 2.245 2.245-.0-.319zm.95.17l-.952-.952.164-1.699.788 1.651zm4.745-4.698c-.343.343-4.735-2.775-4.388-3.123l.312-.334 4.519 2.944c.313.313.027.953-.443.513z',
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────
export interface Project {
  id:           string;
  name:         string;
  description:  string;
  longDesc:     string;
  tags:         string[];
  liveUrl:      string;
  githubUrl:    string;
  featured:     boolean;
  status:       'live' | 'wip' | 'archived';
  gradient:     string; // CSS gradient string for card accent
}

export const projects: Project[] = [
  {
    id:          'nexus',
    name:        'Nexus',
    description: 'A scalable social media application',
    longDesc:    'Nexus is a full-stack social platform built with the MERN stack. It features real-time feeds, end-to-end encrypted messaging, a distributed media pipeline, and a containerised architecture using Docker.',
    tags:        ['React', 'Node.js', 'Express', 'MongoDB', 'Docker'],
    liveUrl:     'https://nexus.kunalhalder.site',
    githubUrl:   'https://github.com/kunal-halder577/Nexus',
    featured:    true,
    status:      'live',
    gradient:    'from-blue-600/20 via-indigo-600/10 to-violet-600/20',
  },
  // ── Add more projects below ──
  // {
  //   id:          'my-project',
  //   name:        'My Project',
  //   description: 'Short one-liner description',
  //   longDesc:    'Longer description shown on hover / expanded.',
  //   tags:        ['React', 'GraphQL'],
  //   liveUrl:     'https://...',
  //   githubUrl:   'https://...',
  //   featured:    false,
  //   status:      'wip',
  //   gradient:    'from-emerald-600/20 via-teal-600/10 to-cyan-600/20',
  // },
];

// ─── EXPERIENCE ───────────────────────────────────────────────
export interface ExperienceItem {
  id:          string;
  title:       string;
  org:         string;
  period:      string;
  description: string;
  bullets:     string[];
  type:        'work' | 'education' | 'project' | 'focus';
  icon:        'code' | 'graduation' | 'rocket' | 'star';
}

export const experience: ExperienceItem[] = [
  {
    id:          'focus',
    title:       'Actively Building & Exploring Opportunities',
    org:         'Current Focus',
    period:      '2024 – Present',
    description: 'Channelling every hour into shipping products, deepening system-design skills, and connecting with great teams.',
    bullets:     [
      'Building production-grade full-stack applications end-to-end',
      'Studying distributed systems and scalable backend architecture',
      'Contributing to open-source projects',
      'Actively interviewing for full-time roles and select freelance projects',
    ],
    type: 'focus',
    icon: 'star',
  },
  {
    id:          'independent',
    title:       'Independent Full-Stack Development',
    org:         'Self-Directed',
    period:      '2022 – Present',
    description: 'Designed, built, and shipped multiple production applications, owning every layer of the stack from database design to deployment.',
    bullets:     [
      'Built Nexus, a real-time social platform with a MERN stack backend and Docker-based containerised deployment',
      'Developed the Meeting Automation Agent — cut per-meeting overhead by 80% with an LLM transcription pipeline',
      'Architected and deployed containerised applications using Docker and Vercel',
      'Implemented monitoring, alerting, and zero-downtime deployment strategies',
    ],
    type: 'work',
    icon: 'code',
  }
];

// ─── NAVIGATION ───────────────────────────────────────────────
export const navLinks = [
  { label: 'Skills',     href: '#skills'     },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Experience', href: '#experience' },
  { label: 'Resume',     href: '#resume'     },
  { label: 'Contact',    href: '#contact'    },
];

// ─── SEO / META ───────────────────────────────────────────────
export const seo = {
  title:       'Kunal Halder — Full-Stack Developer',
  description: 'Personal portfolio of Kunal Halder. I build fast, scalable web systems — from React frontends to Node.js backends and MongoDB databases.',
  keywords:    'full-stack developer, react developer, nodejs, mongodb, mern stack, portfolio, kunal halder',
  ogImage:     '/og-image.png',
  twitterHandle: '@iamKunal_26',
  siteUrl:     'https://kunalhalder.site',
};
