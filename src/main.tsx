import { StrictMode, startTransition } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
// Self-hosted fonts (no request to Google): only the unicode subsets a page uses are downloaded
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import App from './App.tsx';
import './index.css';
import { loadTranslation } from './contexts/LanguageContext';
import { langBase, langFromPath } from './utils/lang';
import { preloadRoute } from './routes';
import { applyTheme } from './utils/theme';

// In the built site the app stylesheet arrives as a preload (scripts/prerender-meta.mjs), so the
// pre-JS page paints without waiting for it. Apply it here and mount React only once it is in.
const appCss = document.getElementById('app-css') as HTMLLinkElement | null;
const cssReady = new Promise<void>((resolve) => {
  if (!appCss || appCss.rel === 'stylesheet') return resolve();
  appCss.addEventListener('load', () => resolve(), { once: true });
  appCss.addEventListener('error', () => resolve(), { once: true });
  appCss.rel = 'stylesheet';
});

const language = langFromPath(window.location.pathname);
const path = window.location.pathname.slice(langBase(language).length).replace(/\/+$/, '') || '/';
applyTheme(path);

Promise.all([
  loadTranslation(language),
  // if this fails the page's own lazy import tries again
  preloadRoute(path, language).catch(() => undefined),
  cssReady,
]).then(([t]) => {
  const root = createRoot(document.getElementById('root')!);
  // as a transition the first render is split into short tasks, so the page stays responsive
  startTransition(() => root.render(
    <StrictMode>
      <HelmetProvider>
        <App language={language} t={t} />
      </HelmetProvider>
    </StrictMode>
  ));
});
