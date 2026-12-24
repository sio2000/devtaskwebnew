import { contentRoutes } from './data/pages';
import { loadContent } from './data/pages/load';
import type { Language } from './utils/lang';
import { lazyPage } from './utils/lazyPage';

// Every page below the home hero is its own chunk. App.tsx renders them, main.tsx preloads the
// one the visitor landed on.
export const Services = lazyPage(() => import('./components/Services'));
export const Portfolio = lazyPage(() => import('./components/Portfolio'));
export const Contact = lazyPage(() => import('./components/Contact'));
export const ContentPage = lazyPage(() => import('./components/content/ContentPage'));
export const TermsAndConditions = lazyPage(() => import('./components/TermsAndConditions'));

// Service routes: slug, key into the copy's meta, schema.org serviceType, page component.
// Keep in sync with scripts/prerender-meta.mjs (it writes the static page and the sitemap).
export const serviceRoutes = [
  { slug: 'web-development', meta: 'webDevelopment', serviceType: 'Web Development', Page: lazyPage(() => import('./components/WebDevelopmentPage')) },
  { slug: 'mobile-app-development', meta: 'mobileAppDevelopment', serviceType: 'Mobile App Development', Page: lazyPage(() => import('./components/MobileAppDevelopmentPage')) },
  { slug: 'chatbots-ai-agents', meta: 'chatbotsAIAgents', serviceType: 'AI Chatbots', Page: lazyPage(() => import('./components/ChatbotsAIAgentsPage')) },
  { slug: 'social-media-management', meta: 'socialMediaManagement', serviceType: 'Social Media Management', Page: lazyPage(() => import('./components/SocialMediaManagementPage')) },
  { slug: 'video-animation-production', meta: 'videoAnimationProduction', serviceType: 'Video Production', Page: lazyPage(() => import('./components/VideoAnimationProductionPage')) },
  { slug: 'seo-website-optimization', meta: 'seoWebsiteOptimization', serviceType: 'SEO Services', Page: lazyPage(() => import('./components/SEOWebsiteOptimizationPage')) },
  { slug: 'ux-ui-design', meta: 'uxUIDesign', serviceType: 'UX/UI Design', Page: lazyPage(() => import('./components/UXUIDesignPage')) },
  { slug: 'database-cloud-infrastructure', meta: 'databaseCloudInfrastructure', serviceType: 'Cloud Infrastructure', Page: lazyPage(() => import('./components/DatabaseCloudInfrastructurePage')) },
  { slug: 'ai-integration-applications', meta: 'aiIntegrationApplications', serviceType: 'AI Integration', Page: lazyPage(() => import('./components/AIIntegrationApplicationsPage')) },
  { slug: 'ecommerce-development', meta: 'ecommerceDevelopment', serviceType: 'E-commerce Development', Page: lazyPage(() => import('./components/EcommerceDevelopmentPage')) },
  { slug: 'game-development', meta: 'gameDevelopment', serviceType: 'Game Development', Page: lazyPage(() => import('./components/GameDevelopmentPage')) },
] as const;

const pages: Record<string, { preload: () => Promise<unknown> }> = {
  '/services': Services,
  '/portfolio': Portfolio,
  '/contact': Contact,
  '/terms': TermsAndConditions,
  ...Object.fromEntries(serviceRoutes.map(({ slug, Page }) => [`/services/${slug}`, Page])),
};

/** Downloads what the given route needs, so it can render in one go. `path` is without the language prefix. */
export async function preloadRoute(path: string, language: Language) {
  const content = contentRoutes.find((r) => r.path === path && (language === 'el' || r.tr));
  if (content) await Promise.all([ContentPage.preload(), loadContent(content.file, language)]);
  else await pages[path]?.preload();
}
