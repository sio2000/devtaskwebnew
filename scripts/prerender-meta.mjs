// Post-build step: writes one static HTML file per route into the build folder, each with its
// own <title>, description, canonical, Open Graph tags, JSON-LD and the route's real text.
//
// Why: the site is a client-rendered SPA. Crawlers that do not run JavaScript (AI crawlers,
// social previews, Bing at times) would otherwise see an empty page with the homepage head.
// The text goes inside <div id="root">; React's createRoot clears it on mount, so users see
// it only before the app loads. It is built from the SAME strings the app renders
// (i18n/el.ts, work.ts, servicesData.ts), so it always matches the visible page.
//
// Usage: node scripts/prerender-meta.mjs [outDir]   (default: dist, used by the Netlify build)
// Routes must match src/App.tsx and public/sitemap.xml; the checks at the end enforce the sitemap.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, process.argv[2] ?? 'dist');

// Vite's build manifest: hashed file names of chunks, images and fonts
const manifest = JSON.parse(readFileSync(resolve(dist, '.vite/manifest.json'), 'utf8'));
const builtAssets = [...new Set(Object.values(manifest).flatMap((m) => [m.file, ...(m.assets ?? [])]))];
/** "../assets/work/hournook.webp" -> "/assets/hournook-CbCJr74w.webp" (Vite adds "-" and an 8 character hash) */
function builtUrl(source) {
  const name = basename(source);
  const dot = name.lastIndexOf('.');
  const stem = name.slice(0, dot);
  const ext = name.slice(dot);
  const hits = builtAssets.filter((f) => {
    const b = basename(f);
    return b.startsWith(`${stem}-`) && b.endsWith(ext) && b.length === name.length + 9;
  });
  return hits.length === 1 ? `/${hits[0]}` : '';
}

// Bundles a source module and imports it from memory. npm packages (react, icons, helmet) become
// empty stubs; an imported image becomes its built URL (or '' if Vite did not emit it).
async function load(file) {
  const { outputFiles } = await build({
    entryPoints: [resolve(root, file)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'neutral',
    logLevel: 'error',
    plugins: [{
      name: 'stub-packages',
      setup(b) {
        b.onResolve({ filter: /^[^./]/ }, (a) => (a.kind === 'entry-point' ? undefined : { path: a.path, namespace: 'stub' }));
        b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'module.exports = {}', loader: 'js' }));
        b.onLoad({ filter: /\.(png|webp|jpe?g|svg)$/ }, (a) => ({ contents: `export default ${JSON.stringify(builtUrl(a.path))}`, loader: 'js' }));
      },
    }],
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`);
}

const [{ el }, { en }, { fr }, lang, { siteProjects, appProjects, GRID_SIZES }, { servicesData }, { legal }, schema, pagesIndex, pagesHtml, pagesSchema, theme] = await Promise.all([
  load('src/data/i18n/el.ts'),
  load('src/data/i18n/en.ts'),
  load('src/data/i18n/fr.ts'),
  load('src/utils/lang.ts'),
  load('src/data/work.ts'),
  load('src/services/servicesData.ts'),
  load('src/data/legal.ts'),
  load('src/components/SchemaMarkup.tsx'),
  load('src/data/pages/index.ts'),
  load('src/data/pages/html.ts'),
  load('src/data/pages/schema.ts'),
  load('src/utils/theme.ts'),
]);
// Data-driven pages (about, guides, case studies, landing pages) and the service guide sections
const { SITE_URL: SITE, LANGUAGES, OG_LOCALE, langBase, localPath, pageUrl } = lang;
const contentFile = (file, L) => `src/data/pages/content/${file}${L === 'el' ? '' : `.${L}`}.ts`;
const contentPages = Object.fromEntries(await Promise.all(LANGUAGES.map(async (L) => [L, await Promise.all(
  pagesIndex.contentRoutes.filter((cr) => L === 'el' || cr.tr).map(async (cr) => {
    const file = contentFile(cr.file, L);
    const page = (await load(file)).default;
    if (page.path !== cr.path) throw new Error(`prerender-meta: ${file} has path ${page.path}, index.ts says ${cr.path}`);
    if (page.crumb !== pagesIndex.crumbFor(cr.path, L)) throw new Error(`prerender-meta: ${file} crumb differs from index.ts`);
    return page;
  }),
)])));
const serviceGuides = Object.fromEntries(
  await Promise.all(pagesIndex.serviceGuideSlugs.map(async (slug) => [slug, (await load(`src/data/pages/services/${slug}.ts`)).default])),
);
// Pages that are not data-driven: the date their content last changed (sitemap lastmod)
const PAGES_UPDATED = '2026-12-24';

// Words the components write themselves instead of reading them from the copy files
const ui = {
  el: {
    menu: 'Μενού', company: 'Εταιρεία', hours: 'Δευτέρα έως Κυριακή, 09:00 έως 21:00', reviews: 'Κριτικές πελατών στη Google',
    services: 'για την επιχείρησή σας', portfolio: 'σε web και κινητά', contact: 'και δωρεάν προσφορά', allProjects: 'Δείτε όλα τα έργα', cases: 'Έργα αναλυτικά',
  },
  en: {
    menu: 'Menu', company: 'Company', hours: 'Monday to Sunday, 09:00 to 21:00', reviews: 'Client reviews on Google',
    services: 'for your business', portfolio: 'on web and mobile', contact: 'and a free quote', allProjects: 'See all projects',
  },
  fr: {
    menu: 'Menu', company: 'Entreprise', hours: 'Du lundi au dimanche, 9h à 21h', reviews: 'Avis clients sur Google',
    services: 'pour votre entreprise', portfolio: 'web et mobile', contact: 'et devis gratuit', allProjects: 'Voir tous les projets',
  },
};
const languageNames = { el: 'Ελληνικά', en: 'English', fr: 'Français' };

// slug, translations key, schema.org serviceType (as in App.tsx), page component
const services = [
  ['web-development', 'webDevelopment', 'Web Development', 'WebDevelopmentPage'],
  ['mobile-app-development', 'mobileAppDevelopment', 'Mobile App Development', 'MobileAppDevelopmentPage'],
  ['ecommerce-development', 'ecommerceDevelopment', 'E-commerce Development', 'EcommerceDevelopmentPage'],
  ['chatbots-ai-agents', 'chatbotsAIAgents', 'AI Chatbots', 'ChatbotsAIAgentsPage'],
  ['ai-integration-applications', 'aiIntegrationApplications', 'AI Integration', 'AIIntegrationApplicationsPage'],
  ['seo-website-optimization', 'seoWebsiteOptimization', 'SEO Services', 'SEOWebsiteOptimizationPage'],
  ['social-media-management', 'socialMediaManagement', 'Social Media Management', 'SocialMediaManagementPage'],
  ['video-animation-production', 'videoAnimationProduction', 'Video Production', 'VideoAnimationProductionPage'],
  ['ux-ui-design', 'uxUIDesign', 'UX/UI Design', 'UXUIDesignPage'],
  ['database-cloud-infrastructure', 'databaseCloudInfrastructure', 'Cloud Infrastructure', 'DatabaseCloudInfrastructurePage'],
  ['game-development', 'gameDevelopment', 'Game Development', 'GameDevelopmentPage'],
];

// ---------- HTML helpers ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const a = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;
const ul = (items) => (items.length ? `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>` : '');
const p = (text) => (text ? `<p>${esc(text)}</p>` : '');
const withKicker = (title, kicker) => esc(title) + (kicker ? ` ${esc(kicker)}` : '');

// Lazy route chunks: modulepreload them from the static page, so they download together with the
// main bundle instead of after it (the page would otherwise wait for two network round trips).
// Body text font (Greek and Latin subsets of Inter): preloaded so it is ready when the app first
// renders. Otherwise the swap from the fallback font re-wraps text and moves the content below it.
const fontFiles = builtAssets.filter((f) => /\/inter-(greek|latin)-wght-normal-[\w-]+\.woff2$/.test(f));
if (fontFiles.length !== 2) throw new Error(`prerender-meta: expected 2 Inter font files, found ${fontFiles.length}`);
const fontPreloads = fontFiles.map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${f}">`).join('\n    ');

function chunksFor(...sources) {
  const out = new Set();
  const visit = (key) => {
    const m = manifest[key];
    if (!m || m.isEntry || out.has(m.file)) return;
    out.add(m.file);
    for (const k of m.imports ?? []) visit(k);
  };
  for (const src of sources) {
    if (!manifest[src]) throw new Error(`prerender-meta: ${src} is not in the Vite manifest`);
    visit(src);
  }
  return [...out];
}

const breadcrumbNav = (crumbs) => `<nav aria-label="Breadcrumb"><ol>${crumbs
  .map((c, i) => `<li>${i === crumbs.length - 1 ? `<span aria-current="page">${esc(c.name)}</span>` : a(c.url.replace(SITE, ''), c.name)}</li>`)
  .join('')}</ol></nav>`;

// Every page of one language: header, footer and page bodies, from that language's copy
function routesFor(L, t) {
  const u = ui[L];
  const contactList = ul([
    `${esc(t.contact.form.phone)}: <a href="tel:+306971982563">${esc(t.contact.info.phone)}</a>`,
    `${esc(t.contact.form.email)}: <a href="mailto:${esc(t.contact.info.email)}">${esc(t.contact.info.email)}</a>`,
    esc(t.footer.location),
    esc(u.hours),
    a('https://www.google.com/maps?cid=11768498020634389953', u.reviews),
  ]);

  // inside <noscript>: crawlers and visitors without JavaScript get the screenshots, while everyone else
  // downloads them once, from the app, and never ahead of the code that draws the page
  const projectImage = (pr) => (pr.image
    ? `<noscript><img src="${pr.image}" srcset="${pr.imageSmall} 800w, ${pr.image} 1200w" sizes="${GRID_SIZES}" alt="${esc(`${pr.title[L]}: ${pr.kind[L]}`)}" width="1200" height="750" loading="lazy"></noscript>`
    : '');
  const projectItem = (pr) => `${projectImage(pr)}<strong>${pr.url ? a(pr.url, pr.title[L]) : esc(pr.title[L])}</strong>: ${esc(pr.kind[L])}. ${esc(pr.description[L])}`;
  const appItem = (app) => {
    const stores = [
      app.ios && a(app.ios, 'App Store'),
      app.android && a(app.android, 'Google Play'),
      app.web && a(app.web, app.web.replace(/^https?:\/\/(www\.)?|\/$/g, '')),
    ].filter(Boolean).join(', ');
    return `<strong>${esc(app.name)}</strong>: ${esc(app.tagline[L])} ${esc(app.description[L])} ${stores}`;
  };
  const appsSection = (title) => `<section><h2>${esc(title)}</h2>${ul(appProjects.map(appItem))}</section>`;

  // Same chrome as Header.tsx and Footer.tsx. Guides and the two local pages exist in Greek only.
  const greekOnly = (...items) => (L === 'el' ? items : []);
  const header = `<header><p>${a('/', 'DevTaskHub')}</p><nav aria-label="${u.menu}">${[
    ['/services', t.nav.services], ['/portfolio', t.nav.portfolio], ['/services/mobile-app-development', t.nav.mobileAppSamples],
    ['/about', t.nav.about], ...greekOnly(['/odigoi', t.nav.guides]), ['/contact', t.nav.contact],
  ].map(([h, l]) => a(h, l)).join('')}</nav></header>`;
  const footer = `<footer><p><strong>DevTaskHub</strong>: ${esc(t.footer.description)}</p>`
    + `<p><strong>${esc(t.nav.services)}</strong></p>${ul(servicesData.map((s) => a(`/services/${s.slug}`, s.title[L])))}`
    + `<p><strong>${esc(u.company)}</strong></p>${ul([
      a('/about', t.nav.about), a('/portfolio', t.nav.portfolio),
      ...greekOnly(
        a('/odigoi', t.nav.guides),
        a('/kataskevi-istoselidon-thessaloniki', 'Ιστοσελίδες Θεσσαλονίκη'),
        a('/istoselides-gia-psychologous-kai-giatrous', 'Για ψυχολόγους και γιατρούς'),
      ),
      a('/terms', t.footer.terms),
    ])}`
    + `<p><strong>${esc(t.nav.contact)}</strong></p>${contactList}`
    + `<p>${[
      ['https://www.facebook.com/profile.php?id=61594834146080', 'Facebook'], ['https://www.instagram.com/devtaskhub/', 'Instagram'],
      ['https://www.tiktok.com/@devtaskhub', 'TikTok'], ['https://www.youtube.com/@Devtaskhub', 'YouTube'],
      ['https://www.linkedin.com/company/devtaskhub/', 'LinkedIn'], ['https://www.google.com/maps?cid=11768498020634389953', 'Google'],
    ].map(([h, l]) => a(h, l)).join(' · ')}</p>`
    + `<p>© DevTaskHub. ${esc(t.footer.rights)}</p></footer>`;

  // ---------- page bodies ----------
  // Services.tsx hides these four on the home grid
  const hiddenOnHome = new Set(['ux-ui-design', 'database-cloud-infrastructure', 'social-media-management', 'video-animation-production']);
  const servicesList = (list) => ul(list.map((s) => `<strong>${a(`/services/${s.slug}`, s.title[L])}</strong>: ${esc(s.shortDescription[L])}`));
  const slides = [2, 1, 0].map((i) => t.hero.slides[i]); // Hero.tsx display order

  // the case studies are written in Greek only
  const cases = contentPages[L].filter((pg) => pg.kind === 'case');
  const caseLinks = cases.length === 0 ? '' : `<section><h2>${esc(u.cases)}</h2>${ul(cases.map((pg) => `<strong>${a(pg.path, pg.crumb)}</strong>: ${esc(pg.description)}`))}</section>`;

  const faqHtml = `<section><h2>${esc(t.faq.title)}</h2>${p(t.faq.subtitle)}${t.faq.items.map((f) => `<h3>${esc(f.q)}</h3>${p(f.a)}`).join('')}</section>`;

  const homeBody = [
    `<h1>${esc(slides[0].title)}</h1>${p(slides[0].subtitle)}`,
    slides.slice(1).map((s) => `<p><strong>${esc(s.title)}</strong>. ${esc(s.subtitle)}</p>`).join(''),
    `<section><h2>${withKicker(t.process.title, t.process.kicker)}</h2>${p(t.process.subtitle)}<ol>${t.process.steps.map((s) => `<li><strong>${esc(s.title)}</strong>: ${esc(s.text)}</li>`).join('')}</ol></section>`,
    `<section><h2>${withKicker(t.services.title, u.services)}</h2>${p(t.services.subtitle)}${servicesList(servicesData.filter((s) => !hiddenOnHome.has(s.slug)))}</section>`,
    `<section><h2>${withKicker(t.portfolio.title, u.portfolio)}</h2>${p(t.portfolio.subtitle)}${ul(siteProjects.slice(0, 9).map(projectItem))}<p>${a('/portfolio', u.allProjects)}</p></section>`,
    appsSection(t.portfolio.appShowcase.title),
    caseLinks,
    `<section><h2>${esc(t.about.title)}</h2>${p(t.about.subtitle)}${p(t.about.description)}<h3>${esc(t.about.experience)}</h3>${ul(t.about.experienceItems.map(esc))}</section>`,
    faqHtml,
    `<section><h2>${withKicker(t.contact.title, u.contact)}</h2>${p(t.contact.description)}${contactList}</section>`,
  ].join('');

  // Service pages: render the sections and fields the page component actually reads, so the
  // static text never includes copy the page does not show (checked against the component source).
  const SKIP = new Set(['hero', 'buttons', 'stats', 'caseStudies', 'technologies', 'tools', 'samples', 'portfolio', 'uiSamples', 'logoTransformations', 'finalCta']);
  const itemText = (it) => (typeof it === 'string'
    ? esc(it)
    : [(it.title ?? it.step) && `<strong>${esc(it.title ?? it.step)}</strong>`, esc(it.desc ?? it.description ?? it.text ?? '')].filter(Boolean).join(': '));

  function serviceBody(key, component) {
    const src = readFileSync(resolve(root, `src/components/${component}.tsx`), 'utf8');
    const reads = (k, field) => new RegExp(`\\b${k}\\??\\.${field}\\b`).test(src);
    const pg = t.services.pages[key];
    const out = [`<h1>${esc(pg.hero.title)}</h1>${p(pg.hero.subtitle)}`];

    for (const [k, s] of Object.entries(pg)) {
      if (SKIP.has(k) || !s || typeof s.title !== 'string' || !reads(k, 'title')) continue;
      const items = [
        ...(reads(k, 'items') && Array.isArray(s.items) ? s.items : []),
        ...(reads(k, 'steps') && Array.isArray(s.steps) ? s.steps : []),
        ...(reads(k, 'cards') && s.cards ? Object.values(s.cards) : []),
      ].map(itemText).filter(Boolean);
      out.push(`<section><h2>${esc(s.title)}</h2>${reads(k, 'subtitle') ? p(s.subtitle) : ''}${reads(k, 'description') ? p(s.description) : ''}${ul(items)}</section>`);
    }

    if (key === 'webDevelopment' && src.includes('siteProjects')) out.push(`<section><h2>${esc(pg.samples.title)}</h2>${ul(siteProjects.map(projectItem))}</section>`);
    if (key === 'ecommerceDevelopment' && src.includes('siteProjects')) out.push(`<section><h2>${esc(pg.portfolio.title)}</h2>${ul(siteProjects.filter((x) => x.commerce).map(projectItem))}</section>`);
    if (key === 'mobileAppDevelopment' && src.includes('AppShowcases')) out.push(appsSection(pg.portfolio.title));
    if (pg.finalCta?.title && reads('finalCta', 'title')) {
      out.push(`<section><h2>${esc(pg.finalCta.title)}</h2>${pg.finalCta.subtitle ? p(pg.finalCta.subtitle) : ''}<p>${a('/contact', pg.finalCta.button ?? t.nav.contact)}</p></section>`);
    } else {
      out.push(`<p>${a('/contact', t.nav.contact)}</p>`);
    }
    const slug = services.find((s) => s[1] === key)[0];
    if (L === 'el' && serviceGuides[slug]) out.push(pagesHtml.serviceGuideHtml(serviceGuides[slug]));
    return out.join('');
  }

  // ---------- routes ----------
  const home = { name: t.nav.home, url: pageUrl(L, '/') };
  const crumbsFor = (...rest) => [home, ...rest];

  return [
    {
      path: '/', ...t.meta.home, body: homeBody,
      jsonLd: [schema.faqJsonLd(t.faq.items)],
    },
    {
      path: '/services', ...t.meta.services, chunks: chunksFor('src/components/Services.tsx'),
      crumbs: crumbsFor({ name: t.nav.services, url: pageUrl(L, '/services') }),
      body: `<h1>${withKicker(t.services.title, u.services)}</h1>${p(t.services.subtitle)}${servicesList(servicesData)}`
        + `<section><h2>${esc(t.services.choose.title)}</h2>${p(t.services.choose.intro)}${t.services.choose.items.map((i) => `<h3>${esc(i.need)}</h3><p>${a(`/services/${i.slug}`, servicesData.find((s) => s.slug === i.slug).title[L])}. ${esc(i.text)}</p>`).join('')}</section>`
        + `<section><h2>${esc(t.services.choose.ctaTitle)}</h2>${p(t.services.choose.ctaText)}<p>${a('/contact', t.hero.cta)}</p></section>`,
    },
    {
      path: '/portfolio', ...t.meta.portfolio, chunks: chunksFor('src/components/Portfolio.tsx'),
      crumbs: crumbsFor({ name: t.nav.portfolio, url: pageUrl(L, '/portfolio') }),
      body: `<h1>${withKicker(t.portfolio.title, u.portfolio)}</h1>${p(t.portfolio.subtitle)}${caseLinks}${ul(siteProjects.map(projectItem))}${appsSection(t.portfolio.appShowcase.title)}`,
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${pageUrl(L, '/portfolio')}#webpage`, url: pageUrl(L, '/portfolio'), name: t.meta.portfolio.title, inLanguage: L, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#organization` }, mainEntity: { '@id': `${SITE}/#work` } }],
    },
    {
      path: '/contact', ...t.meta.contact, chunks: chunksFor('src/components/Contact.tsx'),
      crumbs: crumbsFor({ name: t.nav.contact, url: pageUrl(L, '/contact') }),
      body: `<h1>${withKicker(t.contact.title, u.contact)}</h1>${p(t.contact.description)}<section><h2>${esc(t.contact.next.title)}</h2><ol>${t.contact.next.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ol>${p(t.contact.next.hours)}</section>${contactList}<p>${a('/terms', t.footer.terms)}</p>`,
      jsonLd: [{ '@context': 'https://schema.org', '@type': 'ContactPage', '@id': `${pageUrl(L, '/contact')}#webpage`, url: pageUrl(L, '/contact'), name: t.meta.contact.title, inLanguage: L, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#organization` } }],
    },
    {
      path: '/terms', ...t.meta.terms, chunks: chunksFor('src/components/TermsAndConditions.tsx'),
      crumbs: crumbsFor({ name: t.footer.terms, url: pageUrl(L, '/terms') }),
      body: `<h1>${esc(legal[L].title)}</h1>${p(legal[L].intro)}${ul(legal[L].sections.map((s) => esc(s.title)))}`,
    },
    ...services.map(([slug, key, serviceType, component]) => {
      const path = `/services/${slug}`;
      const name = t.footer.services[key];
      return {
        path, ...t.meta[key],
        crumbs: crumbsFor({ name: t.nav.services, url: pageUrl(L, '/services') }, { name, url: pageUrl(L, path) }),
        jsonLd: [schema.serviceJsonLd({ url: pageUrl(L, path), name, description: t.meta[key].description, serviceType, lang: L })],
        // desktop hero background of the web page (phones do not show it)
        ...(slug === 'web-development' ? { preloadImage: builtUrl('cmd.webp'), preloadMedia: '(min-width: 768px)' } : {}),
        chunks: chunksFor(`src/components/${component}.tsx`, ...greekOnly('src/components/content/ServiceGuideSection.tsx', `src/data/pages/services/${slug}.ts`)),
        body: serviceBody(key, component),
      };
    }),
    ...contentPages[L].map((pg) => ({
      path: pg.path, title: pg.title, description: pg.description, updated: pg.updated, image: pg.image,
      crumbs: crumbsFor(...(pg.parents ?? []).map((x) => ({ name: x.name, url: pageUrl(L, x.path) })), { name: pg.crumb, url: pageUrl(L, pg.path) }),
      jsonLd: [pagesSchema.contentPageJsonLd(pg, L)],
      chunks: chunksFor('src/components/content/ContentPage.tsx', contentFile(pagesIndex.contentRoutes.find((c) => c.path === pg.path).file, L)),
      body: pagesHtml.pageHtml(pg, L),
    })),
    ...greekOnly({
      // Served by public/_redirects for unknown URLs with a real 404 status (no soft 404s)
      path: null, file: '404.html', title: t.meta.notFound.title, description: t.meta.notFound.text, noindex: true,
      body: `<h1>${esc(t.meta.notFound.heading)}</h1>${p(t.meta.notFound.text)}<p>${a('/', t.meta.notFound.cta)}</p>`,
    }),
  ].map((r) => ({ ...r, L, header, footer }));
}
const routes = Object.entries({ el, en, fr }).flatMap(([L, t]) => routesFor(L, t));

// ---------- write ----------
function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`prerender-meta: could not find ${label} in ${dist}/index.html`);
  return html.replace(pattern, () => replacement);
}
const ldScript = (data) => `    <script type="application/ld+json" data-rh="true">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

// The app stylesheet must not block the first paint: the pre-JS page has its own inline styles.
// It is preloaded at high priority and switched to rel=stylesheet by src/main.tsx, which waits
// for it before mounting React (so the app never renders unstyled).
const built = readFileSync(resolve(dist, 'index.html'), 'utf8');
const appCss = built.match(/<link rel="stylesheet" crossorigin href="(\/assets\/index-[^"]+\.css)">/);
if (!appCss) throw new Error('prerender-meta: app stylesheet link not found in dist/index.html');
const shell = built.replace(appCss[0], () => `${fontPreloads}
    <link rel="preload" as="style" crossorigin href="${appCss[1]}" id="app-css">`);
const written = [];

for (const route of routes) {
  const { L } = route;
  const url = route.path === null ? null : pageUrl(L, route.path);
  const title = esc(route.title);
  const description = esc(route.description);
  let html = shell;

  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, '<title>');
  html = replaceOnce(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`, 'description');
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${title}"`, 'og:title');
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${description}"`, 'og:description');
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${title}"`, 'twitter:title');
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${description}"`, 'twitter:description');
  const light = theme.isLightPage(route.path);
  html = replaceOnce(html, /<html lang="el">/, `<html lang="${L}"${light ? ' class="theme-light"' : ''}>`, 'html lang');
  if (light) html = replaceOnce(html, /<meta name="theme-color" content="[^"]*"/, `<meta name="theme-color" content="${theme.THEME_COLOR.light}"`, 'theme-color');
  html = replaceOnce(html, /<meta property="og:locale" content="[^"]*"/, `<meta property="og:locale" content="${OG_LOCALE[L]}"`, 'og:locale');
  if (route.image) {
    html = replaceOnce(html, /<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${SITE + route.image}"`, 'og:image');
    html = replaceOnce(html, /<meta property="og:image:alt" content="[^"]*"/, `<meta property="og:image:alt" content="${title}"`, 'og:image:alt');
    html = replaceOnce(html, /<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${SITE + route.image}"`, 'twitter:image');
  }
  // the language versions of the page: head links for search engines, plain links for everyone
  const versions = route.path !== null && pagesIndex.isTranslated(route.path) ? LANGUAGES : [];
  if (versions.length) {
    const alternates = [...versions.map((v) => [v, v]), ['x-default', 'el']]
      .map(([code, v]) => `    <link rel="alternate" hreflang="${code}" href="${pageUrl(v, route.path)}" data-rh="true">`).join('\n');
    html = replaceOnce(html, /\s*<\/head>/, `\n${alternates}\n  </head>`, '</head>');
  }
  if (url) {
    html = replaceOnce(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`, 'canonical');
    html = replaceOnce(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`, 'og:url');
  } else {
    html = replaceOnce(html, /\s*<link rel="canonical"[^>]*>/, '', 'canonical');
    html = replaceOnce(html, /\s*<meta property="og:url"[^>]*>/, '', 'og:url');
  }
  if (route.noindex) html = replaceOnce(html, /<meta name="robots" content="[^"]*"/, '<meta name="robots" content="noindex, follow"', 'robots');

  // Route JSON-LD, tagged data-rh: Helmet replaces it on mount with the same output (SchemaMarkup.tsx)
  const jsonLd = [...(route.crumbs ? [schema.breadcrumbJsonLd(route.crumbs)] : []), ...(route.jsonLd ?? [])];
  const chunks = [...(L === 'el' ? [] : chunksFor(`src/data/i18n/${L}.ts`)), ...(route.chunks ?? [])];
  if (chunks.length) {
    const links = chunks.map((c) => `    <link rel="modulepreload" crossorigin href="/${c}">`).join('\n');
    html = replaceOnce(html, /\s*<\/head>/, `\n${links}\n  </head>`, '</head>');
  }
  if (route.preloadImage) {
    html = replaceOnce(html, /\s*<\/head>/, `\n    <link rel="preload" as="image" href="${esc(route.preloadImage)}" fetchpriority="high"${route.preloadMedia ? ` media="${route.preloadMedia}"` : ''}>\n  </head>`, '</head>');
  }
  if (jsonLd.length) html = replaceOnce(html, /\s*<\/head>/, `\n${jsonLd.map(ldScript).join('\n')}\n  </head>`, '</head>');

  const main = `<main>${route.crumbs ? breadcrumbNav(route.crumbs) : ''}${route.body}</main>`;
  const languageNav = versions.length ? `<nav>${versions.map((v) => `<a hreflang="${v}" lang="${v}" href="${localPath(v, route.path)}">${languageNames[v]}</a>`).join('')}</nav>` : '';
  const base = langBase(L);
  // page bodies are written with Greek addresses; breadcrumbs already carry the language
  const localized = `${route.header}${main}${route.footer}`.replace(/<a href="(\/[^"]*)"/g, (tag, href) =>
    (href === base || href.startsWith(`${base}/`) ? tag : `<a href="${localPath(L, href)}"`));
  html = replaceOnce(html, /<!--prerender-->/, `<div class="pr">${languageNav}${localized}</div>`, '#root marker');

  const file = route.file ?? (localPath(L, route.path) === '/' ? 'index.html' : `${localPath(L, route.path).slice(1)}.html`);
  const out = resolve(dist, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  written.push({ route, file, html });
}

// ---------- self-checks: fail the build rather than ship a broken head ----------
const count = (html, re) => (html.match(re) ?? []).length;
for (const { route, file, html } of written) {
  const fail = (msg) => { throw new Error(`prerender-meta: ${file}: ${msg}`); };
  if (count(html, /<title>/g) !== 1) fail('expected one <title>');
  if (count(html, /<h1[\s>]/g) !== 1) fail('expected one <h1>');
  if (count(html, /rel="canonical"/g) !== (route.path === null ? 0 : 1)) fail('wrong number of canonicals');
  if (html.includes('<!--prerender-->')) fail('marker left in place');
  if (html.includes('undefined')) fail('"undefined" in the page');
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (e) { fail(`invalid JSON-LD: ${e.message}`); }
  }
}
// ---------- sitemap: generated from the routes, so it can never miss a page ----------
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((r) => r.path !== null && !r.noindex)
  .map((r) => `  <url><loc>${pageUrl(r.L, r.path)}</loc><lastmod>${r.updated ?? PAGES_UPDATED}</lastmod></url>`)
  .join('\n')}
</urlset>
`;
writeFileSync(resolve(dist, 'sitemap.xml'), sitemapXml);
// every internal link in the static pages must point at a real page
const known = new Set(routes.filter((r) => r.path !== null).map((r) => localPath(r.L, r.path)));
for (const { file, html } of written) {
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"#?]*)"/g)) {
    if (!known.has(href) && !href.startsWith('/assets/')) throw new Error(`prerender-meta: ${file} links to unknown page ${href}`);
  }
}

console.log(`prerender-meta: wrote ${written.length} files to ${dist}`);
