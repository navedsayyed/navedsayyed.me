export interface DeveloperConfig {
  name: string;
  initials: string;
  designation: string;
  portfolio: string;
  email: string;
  phone?: string;
  bio: string;
  avatar: string;
  resume: string;
  socialLinks: {
    name: string;
    url: string;
    icon: string;
    hasDarkIcon: boolean;
    handle: string;
  }[];

  location: {
    city: string;
    country: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage?: string;
  };

  education: Array<{
    degree: string;
    institution: string;
    startDate: string;
    logo: string;
    endDate: string;
    location: string;
    /** Shown beside the degree when present, e.g. "CGPA 8.64 · First Class with Distinction". */
    grade?: string;
  }>;
}
/**
 * Governs how prominently a project is shown.
 * "product" — platforms I build and run. "client" — delivered for someone who paid for it.
 * "earlier" — college and learning work, kept because the progression is worth seeing.
 */
export type ProjectCategory = "product" | "client" | "earlier";

export interface Projects {
  category: ProjectCategory;
  icon: string;
  title: string;
  tagline: string;
  slug?: string;
  date?: string;
  description: Array<string>;
  liveLink?: string;
  repo?: string;
  apkLink?: string;
  docsLink?: string;
  techStack: Array<TechStack>;
  screenshots?: string[];
}

export interface TechStack {
  name: string;
  icon: string;
  hasDarkIcon?: boolean;
  link?: string;
}
export interface Experience {
  company: string;
  logo: string;
  designation: string;
  type: "Full-time" | "Part-time" | "Internship" | "Freelance" | "Contract";
  startDate: string;
  endDate: string;
  description: string[];
  skills: Array<TechStack>;
  isCurrent: boolean;
}

/** A stack entry. `icon` is optional — not every tool has a logo in /public/tech-icon. */
export interface StackItem {
  name: string;
  icon?: string;
  hasDarkIcon?: boolean;
}

export interface StackGroup {
  label: string;
  items: Array<StackItem>;
}

export interface SeoMetric {
  label: string;
  value: string;
  /** Optional "from X" comparison shown under the value. */
  note?: string;
}

export interface SeoCase {
  slug: string;
  site: string;
  url: string;
  period?: string;
  headline: string;
  summary: string;
  metrics: Array<SeoMetric>;
  work: Array<string>;
  /** Paths under /public/seo. Crop out anything private before adding one. */
  screenshots?: Array<string>;
  screenshotNote?: string;
}
