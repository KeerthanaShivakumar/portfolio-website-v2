export type ThemeMode = "light" | "dark";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface EmailConfig {
  /** Stored split so the plain address never ships as a literal in initial HTML or JS. */
  user: string;
  domain: string;
}

export interface ResumeConfig {
  pdfPath: string;
  downloadFilename: string;
  viewLabel: string;
  downloadLabel: string;
}

export interface ProfileLinks {
  github: string;
  githubLabel: string;
  linkedin: string;
  linkedinLabel: string;
  medium: string;
  mediumLabel: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  outcomePills: string[];
  visibleBullets: string[];
  extraBullets?: string[];
  extraToggleLabel?: string;
  stack: string[];
}

export interface ProjectLink {
  label: "GitHub" | "Demo" | "Write-up";
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  summary: string;
  details?: string;
  detailsLabel?: string;
  outcomePills: string[];
  stack: string[];
  scopeBadge?: string;
  links: ProjectLink[];
}

export interface PortfolioData {
  name: string;
  initials: string;
  avatarPath: string;
  avatarAlt: string;
  location: string;
  intro: string;
  firstPersonNote: string;
  domainTags: string[];
  credentialsLine: string;
  email: EmailConfig;
  resume: ResumeConfig;
  profiles: ProfileLinks;
  nav: NavItem[];
  labels: {
    skipToContent: string;
    copyEmail: string;
    emailCopied: string;
    copyFailed: string;
    revealEmail: string;
    hideEmail: string;
    switchToLight: string;
    switchToDark: string;
    experienceHeading: string;
    projectsHeading: string;
    currentlyTitle: string;
    openToTitle: string;
    footerMeta: string;
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  footer: {
    currentlyBody: string;
    openToBody: string;
  };
}
