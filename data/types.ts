/**
 * Content types. Every piece of copy on the site is described by these
 * interfaces and lives in the JSON files under `content/`, so the site can be
 * updated without touching component code.
 */

/** A run of text with optional inline styling. */
export interface TextSegment {
  text: string;
  /** Renders in the page's foreground color (stronger than body copy). */
  emphasis?: boolean;
  /** Renders as the serif-italic accent used for highlighted words. */
  highlight?: boolean;
}

/** Known social/contact link icons (SVG provided by the SocialIcon component). */
export type SocialIconKey = "github" | "linkedin" | "leetcode" | "email";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIconKey;
  /** Set false to show the link only in the contact section, not the hero. */
  inHero?: boolean;
}

export interface Profile {
  firstName: string;
  lastName: string;
  /** Line above the name, e.g. "Software Engineer at Eka Care". */
  status: string;
  /** Shown next to the live clock, e.g. "Bangalore, IN". */
  location: string;
  /** IANA time zone for the live clock. */
  timeZone: string;
  /** Hero line under the name. */
  heroSub: TextSegment[];
  resumeUrl: string;
  email: string;
  socials: SocialLink[];
}

/** A number-and-label pair. `count` makes the number animate up on scroll. */
export interface Metric {
  value: string;
  label: string;
  count?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Small muted text after the number, e.g. "/10". */
  unit?: string;
}

export interface About {
  heading: TextSegment[];
  paragraphs: TextSegment[][];
  facts: Metric[];
}

export interface ExperienceRole {
  /** Omit for single-role entries, where the entry title is the role. */
  title?: string;
  period?: string;
  /** Small label shown above this role, e.g. "Joined full-time · Jun 2025". */
  transition?: string;
  /** Bullet points; an `emphasis` segment at the start reads as a lead-in. */
  points: TextSegment[][];
  impact?: Metric[];
  tags?: string[];
}

export interface ExperienceEntry {
  /** Short initials shown in the badge, e.g. "EC". */
  monogram: string;
  title: string;
  subtitle: string;
  period: string;
  current?: boolean;
  roles: ExperienceRole[];
}

export interface EducationItem {
  degree: string;
  period: string;
  school: string;
  gpa?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Which part of the image stays visible in the fixed 16:9 frame (CSS object-position). Default "center top". */
  position?: string;
  /** Optional enlargement from `position`, e.g. 1.15 to crop out a corner. */
  zoom?: number;
}

export interface ProjectLinks {
  live?: string;
  source?: string;
}

export interface ProjectItem {
  name: string;
  /** Small label above the name, e.g. "Real-time · AI". */
  kind: string;
  tagline: string;
  description: string;
  highlights: TextSegment[][];
  stats: Metric[];
  tags: string[];
  /** Filter categories, e.g. ["Real-time", "Full-stack"]. */
  categories: string[];
  links: ProjectLinks;
  image?: ProjectImage;
}

export interface SkillGroup {
  title: string;
  badge: string;
  note: string;
  tags: string[];
}

export interface Skills {
  heading: TextSegment[];
  /** Words in the scrolling strip. */
  marquee: string[];
  groups: SkillGroup[];
}

export interface Contact {
  heading: TextSegment[];
  body: string;
}
