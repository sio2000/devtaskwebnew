import React, { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import type { Translation } from './data/i18n/el';
import { langBase, pageUrl, type Language } from './utils/lang';
import { Services, Portfolio, Contact, ContentPage, TermsAndConditions, serviceRoutes } from './routes';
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
import { applyTheme } from './utils/theme';

// Everything below the hero is its own chunk: the first paint only needs the header and the
// hero, and each section mounts in its own task instead of one long main-thread block.
const HomeShowcaseSection = lazy(() => import('./components/HomeShowcaseSection'));
const About = lazy(() => import('./components/About'));
const FAQ = lazy(() => import('./components/FAQ'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingChat = lazy(() => import('./components/FloatingChat'));

const ServiceGuideSection = lazy(() => import('./components/content/ServiceGuideSection'));
const AdminPanel = lazy(() => import('./components/AdminPanel'));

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

/** Switches between the light and the dark theme before the new page paints. */
const PageTheme = () => {
  const { pathname } = useLocation();
  useLayoutEffect(() => applyTheme(pathname), [pathname]);
  return null;
};

function AppContent() {
  const { language, t } = useLanguage();
  return (
    <Router basename={langBase(language) || '/'}>
      <ChromeOnly><ScrollProgress /></ChromeOnly>
      <ChromeOnly><Grain /></ChromeOnly>
      <PageTheme />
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
                  <ServiceSchema url={pageUrl(language, `/services/${slug}`)} name={t.footer.services[meta]} description={t.meta[meta].description} serviceType={serviceType} lang={language} />
                  <Page />
                  {language === 'el' && <LazyMount><ServiceGuideSection slug={slug} /></LazyMount>}
                </Suspense>
              } />
            ))}
            {contentRoutes.filter((r) => language === 'el' || r.tr).map(({ path, file }) => (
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

function App({ language, t }: { language: Language; t: Translation }) {
  return (
    <LanguageProvider language={language} t={t}>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
