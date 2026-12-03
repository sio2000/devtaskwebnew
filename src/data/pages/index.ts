// Registry of the data-driven pages. Kept tiny (paths and breadcrumb names only) because the
// header, breadcrumbs and router import it; the page text itself is loaded on demand from
// ./content/<file>.ts. scripts/prerender-meta.mjs reads every entry to write the static HTML,
// the JSON-LD and the sitemap.

export interface ContentRoute {
  path: string;
  /** file name in ./content (without .ts) */
  file: string;
  crumb: string;
}

export const contentRoutes: ContentRoute[] = [
  { path: '/about', file: 'about', crumb: 'Ποιοι είμαστε' },
  { path: '/kataskevi-istoselidon-thessaloniki', file: 'thessaloniki', crumb: 'Κατασκευή ιστοσελίδων Θεσσαλονίκη' },
  { path: '/services/saas-development', file: 'saas', crumb: 'Ανάπτυξη SaaS' },
  { path: '/odigoi', file: 'guides', crumb: 'Οδηγοί' },
  { path: '/odigoi/kostos-istoselidas', file: 'guide-cost', crumb: 'Τι επηρεάζει το κόστος μιας ιστοσελίδας' },
  { path: '/odigoi/eshop-i-marketplace', file: 'guide-eshop', crumb: 'E-shop ή marketplace' },
  { path: '/odigoi/efarmogi-app-store-google-play', file: 'guide-stores', crumb: 'Εφαρμογή σε App Store και Google Play' },
  { path: '/odigoi/pos-ftiaxnoume-mia-istoselida', file: 'guide-process', crumb: 'Πώς φτιάχνουμε μια ιστοσελίδα' },
  { path: '/portfolio/hournook', file: 'case-hournook', crumb: 'Hournook' },
  { path: '/portfolio/lifemuseum', file: 'case-lifemuseum', crumb: 'LifeMuseum' },
  { path: '/portfolio/t-parking', file: 'case-tparking', crumb: 'T-Parking' },
  { path: '/portfolio/getfit-skg', file: 'case-getfit', crumb: 'GetFit SKG' },
  { path: '/portfolio/leonidion-houses', file: 'case-leonidion', crumb: 'Leonidion Houses' },
  { path: '/portfolio/lumora', file: 'case-lumora', crumb: 'Lumora Predictions' },
];

export const crumbFor = (path: string) => contentRoutes.find((r) => r.path === path)?.crumb;

/** Service slugs that have an extra guide section (./services/<slug>.ts) */
export const serviceGuideSlugs = [
  'web-development',
  'mobile-app-development',
  'ecommerce-development',
  'chatbots-ai-agents',
  'ai-integration-applications',
  'seo-website-optimization',
  'social-media-management',
  'video-animation-production',
  'ux-ui-design',
  'database-cloud-infrastructure',
  'game-development',
] as const;
