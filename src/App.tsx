import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ScrollToTop from './components/ScrollToTop';
import Breadcrumbs from './components/Breadcrumbs';
import Analytics from './components/Analytics';
import ScrollProgress from './components/ScrollProgress';
import Grain from './components/ui/Grain';
import LazyMount from './components/ui/LazyMount';
import Seo from './components/Seo';
import NotFound from './components/NotFound';
import { ServiceSchema, FAQSchema } from './components/SchemaMarkup';
import { contentRoutes } from './data/pages';
import { scrollToId } from './utils/scrollToId';

// Everything below the hero is its own chunk: the first paint only needs the header and the
// hero, and each section mounts in its own task instead of one long main-thread block.
const HomeShowcaseSection = lazy(() => import('./components/HomeShowcaseSection'));
const Services = lazy(() => import('./components/Services'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const About = lazy(() => import('./components/About'));
const FAQ = lazy(() => import('./components/FAQ'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingChat = lazy(() => import('./components/FloatingChat'));

const WebDevelopmentPage = lazy(() => import('./components/WebDevelopmentPage'));
const MobileAppDevelopmentPage = lazy(() => import('./components/MobileAppDevelopmentPage'));
const ChatbotsAIAgentsPage = lazy(() => import('./components/ChatbotsAIAgentsPage'));
const SocialMediaManagementPage = lazy(() => import('./components/SocialMediaManagementPage'));
const SEOWebsiteOptimizationPage = lazy(() => import('./components/SEOWebsiteOptimizationPage'));
const UXUIDesignPage = lazy(() => import('./components/UXUIDesignPage'));
const AIIntegrationApplicationsPage = lazy(() => import('./components/AIIntegrationApplicationsPage'));
const EcommerceDevelopmentPage = lazy(() => import('./components/EcommerceDevelopmentPage'));
const GameDevelopmentPage = lazy(() => import('./components/GameDevelopmentPage'));
const VideoAnimationProductionPage = lazy(() => import('./components/VideoAnimationProductionPage'));
const DatabaseCloudInfrastructurePage = lazy(() => import('./components/DatabaseCloudInfrastructurePage'));
const ServiceGuideSection = lazy(() => import('./components/content/ServiceGuideSection'));
const ContentPage = lazy(() => import('./components/content/ContentPage'));
const TermsAndConditions = lazy(() => import('./components/TermsAndConditions'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));

// Service routes: slug, key into the copy's meta, schema.org serviceType, page component.
// Keep in sync with scripts/prerender-meta.mjs (it writes the static page and the sitemap).
const serviceRoutes = [
  { slug: 'web-development', meta: 'webDevelopment', serviceType: 'Web Development', Page: WebDevelopmentPage },
  { slug: 'mobile-app-development', meta: 'mobileAppDevelopment', serviceType: 'Mobile App Development', Page: MobileAppDevelopmentPage },
  { slug: 'chatbots-ai-agents', meta: 'chatbotsAIAgents', serviceType: 'AI Chatbots', Page: ChatbotsAIAgentsPage },
  { slug: 'social-media-management', meta: 'socialMediaManagement', serviceType: 'Social Media Management', Page: SocialMediaManagementPage },
  { slug: 'video-animation-production', meta: 'videoAnimationProduction', serviceType: 'Video Production', Page: VideoAnimationProductionPage },
  { slug: 'seo-website-optimization', meta: 'seoWebsiteOptimization', serviceType: 'SEO Services', Page: SEOWebsiteOptimizationPage },
  { slug: 'ux-ui-design', meta: 'uxUIDesign', serviceType: 'UX/UI Design', Page: UXUIDesignPage },
  { slug: 'database-cloud-infrastructure', meta: 'databaseCloudInfrastructure', serviceType: 'Cloud Infrastructure', Page: DatabaseCloudInfrastructurePage },
  { slug: 'ai-integration-applications', meta: 'aiIntegrationApplications', serviceType: 'AI Integration', Page: AIIntegrationApplicationsPage },
  { slug: 'ecommerce-development', meta: 'ecommerceDevelopment', serviceType: 'E-commerce Development', Page: EcommerceDevelopmentPage },
  { slug: 'game-development', meta: 'gameDevelopment', serviceType: 'Game Development', Page: GameDevelopmentPage },
] as const;

const PageLoader = () => <div className="min-h-screen bg-ink" aria-busy="true" />;
/** Holds the space of a home section until its chunk arrives (below the fold, so no visible shift) */
const SectionSlot = () => <div className="min-h-[70vh] bg-ink" aria-hidden="true" />;

// Hides marketing chrome (header/footer/chat) on the standalone /admin area
const ChromeOnly: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  return pathname.startsWith('/admin') ? null : <>{children}</>;
};

/** Scrolls to #section after navigation (the section may still be loading). */
const HashScroll = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash.length > 1) scrollToId(decodeURIComponent(hash.slice(1)));
  }, [pathname, hash]);
  return null;
};

function AppContent() {
  const { t } = useLanguage();
  return (
    <Router>
      <ChromeOnly><ScrollProgress /></ChromeOnly>
      <ChromeOnly><Grain /></ChromeOnly>
      <ScrollToTop />
      <HashScroll />
      <Analytics />
      <div className="min-h-screen bg-ink">
        <ChromeOnly><Header /></ChromeOnly>
        <ChromeOnly><Breadcrumbs /></ChromeOnly>
        <main>
          <Routes>
            <Route path="/" element={
              <>
                <Seo title={t.meta.home.title} description={t.meta.home.description} path="/" />
                <FAQSchema items={t.faq.items} />
                <Hero />
                <Suspense fallback={<SectionSlot />}><HomeShowcaseSection /></Suspense>
                <Suspense fallback={<SectionSlot />}><Services /></Suspense>
                <Suspense fallback={<SectionSlot />}><Portfolio /></Suspense>
                <Suspense fallback={<SectionSlot />}><About /></Suspense>
                <Suspense fallback={<SectionSlot />}><FAQ /></Suspense>
                <Suspense fallback={<SectionSlot />}><Contact /></Suspense>
              </>
            } />
            <Route path="/services" element={
              <Suspense fallback={<PageLoader />}>
                <Seo title={t.meta.services.title} description={t.meta.services.description} path="/services" />
                <Services standalone />
              </Suspense>
            } />
            <Route path="/portfolio" element={
              <Suspense fallback={<PageLoader />}>
                <Seo title={t.meta.portfolio.title} description={t.meta.portfolio.description} path="/portfolio" />
                <Portfolio standalone />
              </Suspense>
            } />
            {serviceRoutes.map(({ slug, meta, serviceType, Page }) => (
              <Route key={slug} path={`/services/${slug}`} element={
                <Suspense fallback={<PageLoader />}>
                  <Seo title={t.meta[meta].title} description={t.meta[meta].description} path={`/services/${slug}`} />
                  <ServiceSchema path={`/services/${slug}`} name={t.footer.services[meta]} description={t.meta[meta].description} serviceType={serviceType} />
                  <Page />
                  <LazyMount><ServiceGuideSection slug={slug} /></LazyMount>
                </Suspense>
              } />
            ))}
            {contentRoutes.map(({ path, file }) => (
              <Route key={path} path={path} element={
                <Suspense fallback={<PageLoader />}>
                  <ContentPage file={file} />
                </Suspense>
              } />
            ))}
            {['/contact', '/contactme'].map((path) => (
              <Route key={path} path={path} element={
                <Suspense fallback={<PageLoader />}>
                  <Seo title={t.meta.contact.title} description={t.meta.contact.description} path="/contact" />
                  <Contact standalone />
                </Suspense>
              } />
            ))}
            <Route path="/admin" element={
              <Suspense fallback={<PageLoader />}>
                <Seo title="Admin · DevTaskHub" noindex />
                <AdminPanel />
              </Suspense>
            } />
            <Route path="/terms" element={
              <Suspense fallback={<PageLoader />}>
                <Seo title={t.meta.terms.title} description={t.meta.terms.description} path="/terms" />
                <TermsAndConditions />
              </Suspense>
            } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <ChromeOnly><LazyMount minHeight="30rem"><Suspense fallback={null}><Footer /></Suspense></LazyMount></ChromeOnly>
        <ChromeOnly><Suspense fallback={null}><FloatingChat /></Suspense></ChromeOnly>
      </div>
    </Router>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
