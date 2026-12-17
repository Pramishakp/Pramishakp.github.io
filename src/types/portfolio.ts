export type PageRoute =
  | 'home'
  | 'case-study'
  | 'experience'
  | 'credentials'
  | 'resume'
  | 'contact';

export type CaseStudyId = 'ourbasket' | 'fambloom';

export type StackTechId = 'php' | 'laravel' | 'codeigniter' | 'js' | 'python' | 'django';

export type CareerKey = 'signtech' | 'minnitz' | 'python' | 'independent';

export type ExperienceFilter = 'all' | 'php' | 'python' | 'fullstack';

export type CertificateFilter = 'all' | 'python-ml' | 'bi';

export interface StackTechItem {
  id: StackTechId;
  label: string;
  description: string;
  positionClass: string;
}

export interface CareerMilestone {
  key: CareerKey;
  period: string;
  shortTitle: string;
  subtitle: string;
  kind: string;
  title: string;
  description: string;
  tags: string[];
  highlights: string[];
}

export interface ExperienceCardData {
  id: string;
  category: Exclude<ExperienceFilter, 'all'>;
  kind: string;
  kindAccent: 'primary' | 'secondary';
  period: string;
  title: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface SkillMatrixCardData {
  title: string;
  context: string;
  contextAccent: 'primary' | 'secondary';
  description: string;
  items: string[];
}

export interface CertificateData {
  id: string;
  category: Exclude<CertificateFilter, 'all'>;
  categoryLabel: string;
  homeCategoryLabel: string;
  title: string;
  issuer: string;
  issued: string;
  homeIssued: string;
  credentialId: string;
  description: string;
}

export interface CaseStudyData {
  id: CaseStudyId;
  tabLabel: string;
  statusBadge: string;
  statusMeta: string;
  homeCategoryLabel: string;
  title: string;
  summary: string;
  homeSummary: string;
  homeTags: string[];
  homeFeatureTitle: string;
  homeFeatures: {
    label: string;
    detail: string;
  }[];
  homeArchitectureTitle: string;
  homeArchitectureSummary: string;
  githubShowcaseUrl: string;
  githubShowcaseLabel: string;
  imageSrc: string;
  imageAlt: string;
  problemAndSolution: {
    heading: string;
    body: string;
  };
  coreFlows: {
    title: string;
    description: string;
  }[];
  challenges: {
    title: string;
    description: string;
  }[];
  evolutionTitle: string;
  evolutionBody: string;
  architecture: {
    label: string;
    value: string;
  }[];
}

