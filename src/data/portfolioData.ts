export interface SkillItem {
  name: string;
  detail?: string;
  category: 'programming' | 'web-db' | 'tools' | 'areas';
}

export interface SkillCategory {
  id: 'programming' | 'web-db' | 'tools' | 'areas';
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  classification: string;
  isConcept: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
  imageUrl: string;
  imageAlt: string;
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuerOrProgram: string;
  category: string;
  yearOrEdition?: string;
  completionDate?: string;
  skillsLearned?: string[];
  imageUrl?: string;
  imageAlt?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  grade?: string;
  responsibilities: string[];
  technologies: string[];
  documentUrl?: string;
  documentLabel?: string;
  certificateImageUrl?: string;
  certificateImageAlt?: string;
}

export interface ResearchPublication {
  title: string;
  journal: string;
  year: string;
  author: string;
  note: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  detail: string;
  imageUrl?: string;
  imageAlt?: string;
}

/**
 * Centralized editable portfolio data.
 * Replace optional asset fields (logoUrl, imageUrl) or append entries
 * below whenever you upload new logos, certificates, or experience details.
 */
export const PROFILE = {
  name: 'Mythili Kumar',
  heroHeading: "HELLO, I'M MYTHILI KUMAR",
  role: 'Computer Science & Engineering Student | Aspiring Software Developer',
  introduction:
    "I'm a Computer Science and Engineering student passionate about software development, web technologies, data visualization and AI-powered solutions. I enjoy transforming ideas into practical digital applications.",
  photoUrl: '/assets/aistudio/MR_cff03e90.jpeg',
  photoAlt: 'Portrait photograph of Mythili Kumar in black formal attire',
  email: 'mythilikumar273@gmail.com',
  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'V.S.B. College of Engineering Technical Campus',
    institutionLocation: 'Coimbatore, Tamil Nadu',
    institutionUrl: 'https://vsbcetc.edu.in/about-us/',
    institutionLogoUrl: '', // Upload college logo and add path here
    period: '2024–2028',
    status: 'Currently Pursuing (2nd Year)',
    cgpa: '8.89',
    cgpaNote: 'up to 4th semester',
    school: {
      name: 'Subbiah Vidyalayam',
      url: 'https://www.instagram.com/subbiahvidyalayaminsta/',
      logoUrl: '', // Upload school logo and add path here
      qualification: 'Higher Secondary / Schooling', // Update with exact board/stream
      period: 'Year to be updated',
      location: 'Location to be updated',
      status: 'Completed',
    },
  },
  aboutHighlights: {
    careerGoal:
      'Build practical, user-focused software and AI-enabled web applications while strengthening core engineering and problem-solving foundations.',
    interests: [
      'Software Development',
      'Web Technologies',
      'Data Visualization',
      'AI-Powered Solutions',
    ],
    strengths: [
      'Problem Solving',
      'Structured Learning',
      'Project Building',
      'Data-Driven Thinking',
    ],
    currentlyLearning:
      'Deepening proficiency across Python, Java, modern web development, SQL databases, and data visualization workflows.',
  },
  heroFloatingTags: [
    'Computer Science Student',
    'Web Developer',
    'Python & Java',
    'Project Builder',
    'Data Visualization',
  ],
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Mythili273',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      href: 'https://leetcode.com',
    },
  ],
} as const;

/**
 * Confirmed skills from your resume.
 * Add more skills (e.g., C, C++, React, MongoDB, VS Code, soft skills) here once confirmed.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core languages & problem solving',
    items: [
      {name: 'Python', detail: 'Basics'},
      {name: 'Java', detail: 'Basics'},
      {name: 'JavaScript'},
    ],
  },
  {
    id: 'web-db',
    title: 'Web & Database',
    subtitle: 'Frontend structure & relational data',
    items: [
      {name: 'HTML'},
      {name: 'CSS'},
      {name: 'SQL'},
      {name: 'MySQL'},
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    subtitle: 'Analytics & version control',
    items: [
      {name: 'Power BI'},
      {name: 'Git'},
      {name: 'GitHub'},
    ],
  },
  {
    id: 'areas',
    title: 'Focus Areas',
    subtitle: 'Core engineering interests',
    items: [
      {name: 'Web Development'},
      {name: 'Data Visualization'},
    ],
  },
];

export const ALL_SKILLS: SkillItem[] = SKILL_CATEGORIES.flatMap((cat) =>
  cat.items.map((item) => ({
    name: item.name,
    detail: item.detail,
    category: cat.id,
  })),
);

export const PROJECTS: ProjectItem[] = [
  {
    id: 'chemical-fleet-manager',
    title: 'Chemical Fleet Manager',
    classification: 'Deployed Web Application · GitHub',
    isConcept: false,
    summary:
      'A chemical fleet manager web application hosted live on Render with source code maintained on GitHub under Mythili273.',
    highlights: [
      'Project: Chemical Fleet Manager',
      'Live deployment hosted on Render',
      'Source repository maintained on GitHub (Mythili273/chemical-fleet-manager)',
    ],
    technologies: ['Web Application', 'Render Deployment', 'GitHub Repository'],
    imageUrl: '/src/assets/images/chemical_fleet_lorry_1797428735130.jpg',
    imageAlt: 'Stainless steel chemical tanker lorry and commercial fleet trucks at a logistics hub',
    liveDemoUrl: 'https://chemical-fleet-manager.onrender.com/',
    githubUrl: 'https://github.com/Mythili273/chemical-fleet-manager',
  },
  {
    id: 'medisetu',
    title: 'MediSetu – AI Health Triage',
    classification: 'Deployed Web Application',
    isConcept: false,
    summary:
      'An offline-first AI Health Triage Web Application featuring Patient and ASHA Worker modes, symptom assessment, optional vital-sign entry, a rule-engine triage flow, and English, Hindi, and Tamil support.',
    highlights: [
      'Offline-first AI Health Triage Web Application',
      'Patient and ASHA Worker modes',
      'Symptom assessment and optional vital-sign entry',
      'Rule-engine triage flow',
      'English, Hindi, and Tamil interface support',
    ],
    technologies: [
      'Offline-First Web App',
      'Rule-Engine Triage',
      'Patient & ASHA Modes',
      'English · Hindi · Tamil',
    ],
    imageUrl: '/src/assets/images/project_medisetu_triage_1797428326735.jpg',
    imageAlt: 'MediSetu AI Health Triage dark-mode healthcare interface preview',
    liveDemoUrl: 'https://darling-babka-6681ac.netlify.app',
  },
  {
    id: 'shadow-vision',
    title: 'Shadow Vision',
    subtitle: 'Lunar Permanently Shadowed Region Image Enhancement',
    classification: 'Proposed Concept · SIH 2026',
    isConcept: true,
    summary:
      'A proposed SIH 2026 concept focused on AI-assisted lunar crater image enhancement in permanently shadowed regions with terrain detail preservation, sensor calibration, physics-based validation, and hazard mapping.',
    highlights: [
      'Proposed SIH 2026 concept — not a deployed product',
      'AI-assisted lunar crater image enhancement',
      'Terrain detail preservation in permanently shadowed regions',
      'Sensor calibration and physics-based validation concept',
      'Crater hazard mapping concept',
    ],
    technologies: [
      'SIH 2026 Concept',
      'AI Image Enhancement',
      'Sensor Calibration',
      'Physics-Based Validation',
      'Hazard Mapping Concept',
    ],
    imageUrl: '/src/assets/images/project_shadow_vision_1797428330220.jpg',
    imageAlt: 'Shadow Vision lunar permanently shadowed crater topographic visualization',
  },
  {
    id: 'chatbot',
    title: 'Chatbot',
    classification: 'Software Project',
    isConcept: false,
    summary:
      'A conversational chatbot application developed using Python, Java, Dialogflow, Flask, HTML, and CSS.',
    highlights: [
      'Conversational flows powered by Dialogflow',
      'Backend integration with Python and Flask',
      'Java component support',
      'Frontend interface built with HTML and CSS',
    ],
    technologies: ['Python', 'Java', 'Dialogflow', 'Flask', 'HTML', 'CSS'],
    imageUrl: '/src/assets/images/project_chatbot_interface_1797428328140.jpg',
    imageAlt: 'Conversational chatbot system architecture visualization',
  },
];

/**
 * Work experience & internships.
 * Initially empty — add real entries here when available.
 */
export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'emax-data-analytics',
    organization: 'E-MAX EDUCATION (Marthandam, Kanya Kumari, Tamil Nadu)',
    role: 'Data Analytics Intern (Industrial Training)',
    duration: '15 Days · Issued 12 January 2026',
    grade: '90% Marks · A+ Grade',
    responsibilities: [
      'Completed a 15-day Industrial Training internship in Data Analytics under E-Max Council for Vocational Training and Education (Center Code: EMAX/EK91159).',
      'Gained practical experience in Data Analytics.',
      'Awarded 90% marks with A+ Grade (Roll No.: EMCE993119 · Enrollment No.: 04-EC-366947).',
    ],
    technologies: ['Data Analytics'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'emax-data-analytics-cert',
    title: 'Industrial Training — Internship in Data Analytics',
    issuerOrProgram: 'E-Max India · E-MAX EDUCATION (Marthandam)',
    category: 'Internship Certificate',
    yearOrEdition: '15 Days · A+ Grade (90%)',
    completionDate: '12 January 2026',
    skillsLearned: ['Data Analytics'],
  },
  {
    id: 'case-consilium',
    title: 'Case Consilium – 2026',
    issuerOrProgram: 'Case Consilium',
    category: 'Case Competition',
    yearOrEdition: '2026',
  },
  {
    id: 'tvs-analytics',
    title: 'Analytics Challenge',
    issuerOrProgram: 'TVS Credit E.P.I.C 8.0',
    category: 'Analytics Challenge',
    yearOrEdition: 'Edition 8.0',
  },
  {
    id: 'tvs-it',
    title: 'IT Challenge',
    issuerOrProgram: 'TVS Credit E.P.I.C 8.0',
    category: 'IT Challenge',
    yearOrEdition: 'Edition 8.0',
  },
  {
    id: 'forage-sa',
    title: 'Solutions Architecture Job Simulation',
    issuerOrProgram: 'Forage',
    category: 'Job Simulation',
  },
];

export const RESEARCH_PUBLICATION: ResearchPublication = {
  title:
    'Humanity Lifeline: A Resilient Communication and Sensor Network Framework for Disaster Response',
  journal: 'International Journal of Drug Delivery Technology (IJDDT)',
  year: '2026',
  author: 'Mythili Kumar',
  note: 'Peer-reviewed research publication focusing on resilient communication and sensor network architecture for disaster response.',
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cgpa',
    title: 'Academic Standing — 8.89 CGPA',
    context: 'B.E. Computer Science and Engineering',
    detail: 'Maintained a CGPA of 8.89 (up to 4th semester) at V.S.B. College of Engineering Technical Campus.',
  },
  {
    id: 'research',
    title: 'Published Research Paper (IJDDT, 2026)',
    context: 'International Journal of Drug Delivery Technology',
    detail: 'Published "Humanity Lifeline: A Resilient Communication and Sensor Network Framework for Disaster Response".',
  },
  {
    id: 'sih-2026',
    title: 'SIH 2026 Concept — Shadow Vision',
    context: 'Lunar PSR Image Enhancement',
    detail: 'Developed the Shadow Vision proposed concept for AI-assisted lunar crater image enhancement and hazard mapping.',
  },
  {
    id: 'challenges',
    title: 'National Challenges & Simulations',
    context: 'Industry & Case Competitions',
    detail: 'Completed Case Consilium – 2026, TVS Credit E.P.I.C 8.0 (Analytics & IT Challenges), and Forage Solutions Architecture Job Simulation.',
  },
];
