export interface NavLinkItem {
  href: string;
  section: string;
  i18nKey: string;
  label: string;
}

export interface TimelineEntry {
  step: number;
  dotId: string;
  isLatest?: boolean;
  isAccentChip?: boolean;
  isAccentBadge?: boolean;
  categoryKey: string;
  categoryDefault: string;
  roleKey: string;
  roleDefault: string;
  organization: string;
  periodKey: string;
  periodDefault: string;
  bullets: { key: string; text: string }[];
  tags: string[];
  icon: "school" | "trophy" | "university";
}

export interface SkillTabMeta {
  index: number;
  num: string;
  ariaLabel: string;
}

export const PROFILE = {
  fullName: "M. Fairuz Firerza Aliushami",
  nickname: "RaiZhu",
  brandTitle: "RaiZhu | M. Fairuz Firerza Aliushami — Portfolio",
  metaDescription:
    "M. Fairuz Firerza Aliushami (RaiZhu) — Information Systems Student at Universitas Mulawarman, Web Developer & Software Engineer.",
  email: "fairuzerza@gmail.com",
  instagramHandle: "@frerrza",
  instagramUrl: "https://www.instagram.com/frerrza/",
  linkedinUrl: "https://www.linkedin.com/in/fairuzerza/",
  cvPath: "/assets/cv.pdf",
  cvDownloadName: "CV_M_Fairuz_Firerza_Aliushami.pdf",
  portraitPath: "/assets/gueee.webp",
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { href: "#bio", section: "bio", i18nKey: "nav_about", label: "About" },
  { href: "#experience", section: "experience", i18nKey: "nav_experience", label: "Experience" },
  { href: "#skills", section: "skills", i18nKey: "nav_skills", label: "Skills" },
  { href: "#projects", section: "projects", i18nKey: "nav_projects", label: "Projects" },
  { href: "#contact", section: "contact", i18nKey: "nav_contact", label: "Contact" },
];

export const TIMELINE_ITEMS: TimelineEntry[] = [
  {
    step: 1,
    dotId: "timelineDot1",
    categoryKey: "exp_1_category",
    categoryDefault: "High School · Early Foundation",
    roleKey: "exp_1_role",
    roleDefault: "High School Student",
    organization: "SMAN 3 PPU (SMA Negeri 3 Penajam Paser Utara)",
    periodKey: "exp_1_period",
    periodDefault: "High School",
    icon: "school",
    bullets: [
      {
        key: "exp_1_bullet_1",
        text: "Built an early interest in information technology, programming logic, and modern web development during high school.",
      },
      {
        key: "exp_1_bullet_2",
        text: "Actively practiced frontend and web fundamentals independently to prepare for national-level tech competitions.",
      },
      {
        key: "exp_1_bullet_3",
        text: "Developed strong analytical thinking, discipline, and collaborative problem-solving habits.",
      },
    ],
    tags: ["SMAN 3 PPU", "Web Fundamentals", "Self-Taught Coding", "Problem Solving"],
  },
  {
    step: 2,
    dotId: "timelineDot2",
    isAccentChip: true,
    isAccentBadge: true,
    categoryKey: "exp_2_category",
    categoryDefault: "National Achievement · Web Development · Highlight",
    roleKey: "exp_2_role",
    roleDefault: "1st Place — Web Development",
    organization: "Liga Digital Nasional",
    periodKey: "exp_2_period",
    periodDefault: "1st Place National",
    icon: "trophy",
    bullets: [
      {
        key: "exp_2_bullet_1",
        text: "Won 1st Place in Web Development at Liga Digital Nasional by designing and shipping a complete, functional web application under tight deadlines.",
      },
      {
        key: "exp_2_bullet_2",
        text: "Engineered responsive user interfaces and clean component architecture focused on usability, aesthetics, and performance.",
      },
      {
        key: "exp_2_bullet_3",
        text: "Solved real-world competition challenges through structured system workflows and reliable web implementation.",
      },
      {
        key: "exp_2_bullet_4",
        text: "Presented technical architecture, product value, and live demonstration effectively to the national judging panel.",
      },
    ],
    tags: ["1st Place Winner", "Liga Digital Nasional", "Web Development", "Responsive UI/UX", "Clean Architecture"],
  },
  {
    step: 3,
    dotId: "timelineDot3",
    isLatest: true,
    isAccentChip: true,
    isAccentBadge: true,
    categoryKey: "exp_3_category",
    categoryDefault: "Higher Education · Current",
    roleKey: "exp_3_role",
    roleDefault: "Information Systems Student",
    organization: "Universitas Mulawarman (Unmul)",
    periodKey: "exp_3_period",
    periodDefault: "Present",
    icon: "university",
    bullets: [
      {
        key: "exp_3_bullet_1",
        text: "Pursuing a degree in Information Systems with a focus on modern web development, software engineering, and structured system design.",
      },
      {
        key: "exp_3_bullet_2",
        text: "Applying modern engineering practices across frontend frameworks, backend APIs, and relational database modeling.",
      },
      {
        key: "exp_3_bullet_3",
        text: "Actively exploring current-era IT ecosystems, cloud deployment, and AI-assisted development workflows.",
      },
      {
        key: "exp_3_bullet_4",
        text: "Translating real-world business and user requirements into reliable, maintainable digital solutions.",
      },
    ],
    tags: ["Universitas Mulawarman", "Information Systems", "Software Engineering", "System Analysis"],
  },
];

export const SKILL_TABS: SkillTabMeta[] = [
  { index: 0, num: "01", ariaLabel: "Skill 01: Modern Web Development" },
  { index: 1, num: "02", ariaLabel: "Skill 02: Backend & Software Engineering" },
  { index: 2, num: "03", ariaLabel: "Skill 03: Information Systems & UI/UX" },
  { index: 3, num: "04", ariaLabel: "Skill 04: DevOps, Cloud & AI Workflows" },
];
