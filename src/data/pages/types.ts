// Content pages (about, guides, case studies, landing pages) and the extra sections of the
// service pages. Each page is plain data: the React renderer (components/content) and the
// static HTML for crawlers (scripts/prerender-meta.mjs, via ./html.ts) read the same objects,
// so what a crawler sees is exactly what a visitor sees.
//
// Inline links in any text: [link text](/path) or [text](https://...).

export type Block =
  | { p: string }
  | { h3: string }
  | { list: Array<string | { t: string; d: string }>; ordered?: boolean }
  | { table: { caption?: string; head: string[]; rows: string[][] } }
  | { note: string };

export interface Section {
  id?: string;
  h2: string;
  blocks: Block[];
}

export interface Faq {
  q: string;
  a: string;
}

export interface LinkCard {
  href: string;
  label: string;
  desc?: string;
}

export type PageKind = 'about' | 'landing' | 'guide' | 'case' | 'service' | 'hub';

export interface ContentPage {
  path: string;
  kind: PageKind;
  /** <title> and meta description */
  title: string;
  description: string;
  /** short name in breadcrumbs and cards */
  crumb: string;
  /** parent crumbs between Home and this page */
  parents?: Array<{ name: string; path: string }>;
  eyebrow: string;
  h1: string;
  lead: string;
  /** ISO dates (YYYY-MM-DD) */
  published: string;
  updated: string;
  /** screenshot in public/og (1200x630): social preview, and shown on case studies. The site cover when missing. */
  image?: string;
  /** read time in minutes, for guides */
  minutes?: number;
  /** key facts shown in a side panel (case studies, about) */
  facts?: Array<{ k: string; v: string }>;
  /** external links shown as buttons (live site, stores) */
  links?: Array<{ href: string; label: string }>;
  sections: Section[];
  faq?: Faq[];
  related?: LinkCard[];
  cta?: { title: string; text: string; button: string };
  /** extra schema.org nodes for this page (built in ./schema.ts) */
  schema?: Record<string, unknown>[];
}

/** Extra content under an existing service page component */
export interface ServiceGuide {
  slug: string;
  eyebrow: string;
  title: string;
  lead: string;
  sections: Section[];
  faq: Faq[];
  related: LinkCard[];
}
