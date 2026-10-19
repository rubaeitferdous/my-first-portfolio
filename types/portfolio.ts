export interface ProfileData {
  name: string;
  nickname: string;
  handle: string;
  role: string;
  tagline: string;
  valueProposition: string;
  bio: string;
  avatar: string;
  location: string;
  status: string;
  statusType: string;
  email: string;
  github: string;
  twitter: string;
  linkedin: string;
  yearsCoding: string;
  stats: {
    label: string;
    value: string;
    subtext: string;
  }[];
}

export interface SkillItem {
  name: string;
  level: string;
  category: string;
  highlight: string;
}

export interface MasteringItem {
  name: string;
  description: string;
}

export interface ProjectRecruiterFormula {
  realProblem: string;
  realUsersData: string;
  authAndRoles: string;
  surprisingFeature: string;
  whatIWouldImprove: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  category: "Full Stack" | "Frontend & TS" | "Auth & Systems" | string;
  featured: boolean;
  badge: string;
  thumbnail: string;
  liveUrl: string;
  githubUrl: string;
  techStack: string[];
  recruiterFormula: ProjectRecruiterFormula;
  keyFeatures: string[];
}

export interface RecruiterChecklistItem {
  title: string;
  status: string;
  desc: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface PortfolioData {
  profile: ProfileData;
  skills: {
    frontend: SkillItem[];
    backend: SkillItem[];
    tools: SkillItem[];
    currentlyMastering: MasteringItem[];
  };
  projects: ProjectItem[];
  recruiterChecklist: RecruiterChecklistItem[];
  experienceEducation: {
    education: EducationItem[];
  };
}
