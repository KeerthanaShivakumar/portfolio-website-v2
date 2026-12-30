export type RoleTrackId = "swe" | "ai" | "platform";

export type FilterTrackId = "all" | RoleTrackId;

export type ThemeMode = "light" | "dark";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface RoleTrackMeta {
  id: RoleTrackId;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  focusAreas: string[];
  proofMetric: string;
}

export interface SocialLinks {
  email: string;
  github: string;
  githubHandle: string;
  linkedin: string;
  linkedinHandle: string;
  medium: string;
  resumePdfPath: string;
  resumeWebPath: string;
}

export interface ExperienceBullet {
  id: string;
  text: string;
  highlight?: string;
  tracks: RoleTrackId[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: ExperienceBullet[];
}

export interface ProjectLink {
  label: "GitHub" | "Live Demo" | "Write-up";
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  summary: string;
  stack: string[];
  highlights: string[];
  tracks: RoleTrackId[];
  scopeBadge?: string;
  links: ProjectLink[];
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  kind: "Technical Article" | "Conference Paper";
  href: string;
  tracks: RoleTrackId[];
}

export interface SkillItem {
  name: string;
  tracks: RoleTrackId[];
}

export interface SkillCategory {
  id: string;
  label: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  detail?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description?: string;
}

export interface PortfolioData {
  name: string;
  initials: string;
  location: string;
  currentContext: string;
  positioningLine: string;
  summary: string;
  links: SocialLinks;
  nav: NavItem[];
  labels: {
    allRoles: string;
    filterLabel: string;
    filterHint: string;
    resumeCta: string;
    resumePrintView: string;
    copyEmail: string;
    copiedEmail: string;
    backToPortfolio: string;
    printResume: string;
    resumeBannerNote: string;
    moreOnMedium: string;
    showAllProjects: string;
    clearFilter: string;
    certificationsTitle: string;
    footerNote: string;
  };
  sections: {
    pillars: SectionCopy;
    experience: SectionCopy;
    projects: SectionCopy;
    skills: SectionCopy;
    writing: SectionCopy;
    education: SectionCopy;
  };
  tracks: RoleTrackMeta[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  writing: PublicationItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}
