export type ThemeMode = 'dark' | 'light';

export type ProjectCategory =
  | 'All'
  | 'Flagship'
  | 'AI & Full-Stack'
  | '3D & Games'
  | 'Academic & Systems';

export interface ProjectItem {
  slug: string;
  name: string;
  repoName: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  thumbnail: string | null;
  accentLabel: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  year: string;
  verifiedNote: string;
}

export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Frontend'
  | 'Backend & Databases'
  | 'Tools & Platforms';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  stage: 'familiar' | 'learning';
  summary: string;
  appliedIn: string[];
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  type: 'Education' | 'Competition' | 'Milestone' | 'Certification & Workshop';
  verified: boolean;
  verificationNote?: string;
  description: string;
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  updated_at: string;
  pushed_at: string;
  created_at: string;
  fork: boolean;
}

export interface GitHubEvent {
  id: string;
  type: string;
  repo: string;
  created_at: string;
}

export interface ActivityDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubOverviewResponse {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  events: GitHubEvent[];
  activity: {
    source: 'public_events_and_repos' | 'github_graphql';
    days: ActivityDay[];
    totalRecordedSignals: number;
  };
  graphqlTotalContributions: number | null;
  stale?: boolean;
  rateLimited?: boolean;
  meta: {
    fetchedAt: string;
    rateLimitRemaining: string | null;
    rateLimitReset: string | null;
  };
}

export interface KnowledgeDomain {
  id: string;
  title: string;
  curriculumTag: string;
  summary: string;
  topics: string[];
  proofRepos: Array<{ label: string; url: string }>;
}

export interface RepoFileEntry {
  name: string;
  path: string;
  type: 'file' | 'dir';
  size: number;
  html_url: string;
}

export interface RepoDetailsResponse {
  repo: string;
  readme: string | null;
  files: RepoFileEntry[];
}

