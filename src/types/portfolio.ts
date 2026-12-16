export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  /** The one result to remember, shown large. */
  highlight?: { value: string; label: string };
  /** Case study of this work, linked by the logo of the client it was made for. */
  project?: { id: string; logo: string; client: string };
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  description: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ContentBlock {
  title: string;
  content: string;
  imageUrl?: string;
}

/** A client logo shown in the "trusted by" strip on the home page. */
export interface Client {
  /** Display name, also used as the accessible name of the logo link. */
  name: string;
  /** Public path of the logo file (transparent PNG / WebP / SVG). */
  logo: string;
  /** Live website built for the client. Without it the logo is not a link. */
  url?: string;
}

/** A single headline number shown right after the challenge. */
export interface ProjectMetric {
  value: string;
  label: string;
}

/** An image shown in the case-study gallery / lightbox. */
export interface ProjectMedia {
  src: string;
  alt: string;
}

/** One step of "What I did": a short title and two or three sentences with a real detail. */
export interface ProjectStep {
  title: string;
  body: string;
}

/** One technical decision, shown under "Under the hood". */
export interface ProjectDeepDive {
  title: string;
  /** What was decided and why, in three or four short sentences. */
  body: string;
}

/**
 * One before/after pair for the comparison slider on a redesign case study.
 * Both shots should share the same aspect ratio so the slider lines them up.
 */
export interface ProjectComparison {
  /** Short tab label, e.g. "Home page". */
  label: string;
  before: ProjectMedia;
  after: ProjectMedia;
}

/**
 * Case-study contract.
 *
 * Each idea is said once. The page reads top to bottom as a story: `goal` and
 * `brief` (how it started), `challenge`, `metrics` (the numbers), `approach`
 * (what I did), then `outcome` (results). `deepDive` is the technical layer for developers.
 */
export interface Project {
  id: string;
  title: string;
  /** One sentence used on cards and in SEO descriptions (80–155 chars). */
  shortDescription: string;
  /** Search and link-preview texts, when the ones on the page only make sense there. */
  seo?: { title: string; description: string };
  year: string;
  /** Short type shown on cards: Work, Freelance, Personal, Study. */
  category: string;
  /** Discipline or industry, shown in the at-a-glance column. */
  sector: string;
  client?: string;
  location?: string;
  timeline?: string;
  platform?: string;
  role?: string;
  /** How it started: who needed what. Two or three short sentences. */
  goal: string;
  /** One-sentence standfirst shown under the goal. */
  brief: string;
  challenge: string;
  /** Three or four steps; screenshots are assigned in projectLooks.ts. */
  approach: ProjectStep[];
  outcome: string;
  /** Extra layer for developers and the curious. Three notes fill the row. */
  deepDive: ProjectDeepDive[];
  /** Exactly three metrics, the strongest first. */
  metrics: ProjectMetric[];
  gallery?: ProjectMedia[];
  /** Before/after pairs for redesigns, shown as a comparison slider. */
  comparison?: ProjectComparison[];
  techStack: string[];
  imageUrl: string;
  thumbnailImageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  /** The live site is temporarily offline: a badge replaces the live-site links. */
  underDevelopment?: boolean;
  featured?: boolean;
}
