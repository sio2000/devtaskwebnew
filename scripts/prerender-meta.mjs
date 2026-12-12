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
const SITE = 'https://devtaskhub.com';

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

const [{ el }, { siteProjects, appProjects }, { servicesData }, { legal }, schema, pagesIndex, pagesHtml, pagesSchema] = await Promise.all([
  load('src/data/i18n/el.ts'),
  load('src/data/work.ts'),
  load('src/services/servicesData.ts'),
  load('src/data/legal.ts'),
  load('src/components/SchemaMarkup.tsx'),
  load('src/data/pages/index.ts'),
  load('src/data/pages/html.ts'),
  load('src/data/pages/schema.ts'),
]);
// Data-driven pages (about, guides, case studies, landing pages) and the service guide sections
const contentPages = await Promise.all(
  pagesIndex.contentRoutes.map(async (cr) => {
    const page = (await load(`src/data/pages/content/${cr.file}.ts`)).default;
    if (page.path !== cr.path) throw new Error(`prerender-meta: ${cr.file}.ts has path ${page.path}, index.ts says ${cr.path}`);
    if (page.crumb !== cr.crumb) throw new Error(`prerender-meta: ${cr.file}.ts crumb differs from index.ts`);
    return page;
  }),
);
const serviceGuides = Object.fromEntries(
  await Promise.all(pagesIndex.serviceGuideSlugs.map(async (slug) => [slug, (await load(`src/data/pages/services/${slug}.ts`)).default])),
);
// Pages that are not data-driven: the date their content last changed (sitemap lastmod)
const PAGES_UPDATED = '2026-12-03';
const t = el;
const L = 'el';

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

const contactList = ul([
  `${esc(t.contact.form.phone)}: <a href="tel:+306971982563">${esc(t.contact.info.phone)}</a>`,
  `${esc(t.contact.form.email)}: <a href="mailto:${esc(t.contact.info.email)}">${esc(t.contact.info.email)}</a>`,
  esc(t.contact.info.location),
  'Δευτέρα έως Κυριακή, 09:00 έως 21:00',
]);

const projectItem = (pr) => `<strong>${a(pr.url, pr.title[L])}</strong>: ${esc(pr.kind[L])}. ${esc(pr.description[L])}`;
const appItem = (app) => {
  const stores = [
    app.ios && a(app.ios, 'App Store'),
    app.android && a(app.android, 'Google Play'),
    app.web && a(app.web, app.web.replace(/^https?:\/\/(www\.)?|\/$/g, '')),
  ].filter(Boolean).join(', ');
  return `<strong>${esc(app.name)}</strong>: ${esc(app.tagline[L])} ${esc(app.description[L])} ${stores}`;
};
const appsSection = (title) => `<section><h2>${esc(title)}</h2>${ul(appProjects.map(appItem))}</section>`;

// Same chrome as Header.tsx (labels) and Footer.tsx (the five services it lists)
const header = `<header><p>${a('/', 'DevTaskHub')}</p><nav aria-label="Μενού">${[
  ['/services', t.nav.services], ['/portfolio', t.nav.portfolio], ['/services/mobile-app-development', t.nav.mobileAppSamples],
  ['/about', t.nav.about], ['/odigoi', t.nav.guides], ['/contact', t.nav.contact],
].map(([h, l]) => a(h, l)).join('')}</nav></header>`;
const footerServices = ['web-development', 'mobile-app-development', 'ecommerce-development', 'chatbots-ai-agents', 'ai-integration-applications', 'seo-website-optimization'];
const footer = `<footer><p><strong>DevTaskHub</strong>: ${esc(t.footer.description)}</p>`
  + `<p><strong>${esc(t.nav.services)}</strong></p>${ul([
    ...footerServices.map((slug) => a(`/services/${slug}`, t.footer.services[services.find((s) => s[0] === slug)[1]])),
    a('/services/saas-development', 'Ανάπτυξη SaaS'),
  ])}`
  + `<p><strong>Εταιρεία</strong></p>${ul([
    a('/about', t.nav.about), a('/portfolio', t.nav.portfolio), a('/odigoi', t.nav.guides),
    a('/kataskevi-istoselidon-thessaloniki', 'Ιστοσελίδες Θεσσαλονίκη'), a('/terms', t.footer.terms),
  ])}`
  + `<p><strong>${esc(t.nav.contact)}</strong></p>${contactList}`
  + `<p>${[
    ['https://www.facebook.com/profile.php?id=61594834146080', 'Facebook'], ['https://www.instagram.com/devtaskhub/', 'Instagram'],
    ['https://www.tiktok.com/@devtaskhub', 'TikTok'], ['https://www.youtube.com/@Devtaskhub', 'YouTube'],
    ['https://www.linkedin.com/company/devtaskhub/', 'LinkedIn'], ['https://www.google.com/maps?cid=11768498020634389953', 'Google'],
  ].map(([h, l]) => a(h, l)).join(' · ')}</p>`
  + `<p>© DevTaskHub. ${esc(t.footer.rights)}</p></footer>`;

const breadcrumbNav = (crumbs) => `<nav aria-label="Breadcrumb"><ol>${crumbs
  .map((c, i) => `<li>${i === crumbs.length - 1 ? `<span aria-current="page">${esc(c.name)}</span>` : a(c.url.replace(SITE, ''), c.name)}</li>`)
  .join('')}</ol></nav>`;

// ---------- page bodies ----------
// Services.tsx hides these four on the home and /services grids
const hiddenOnHome = new Set(['ux-ui-design', 'database-cloud-infrastructure', 'social-media-management', 'video-animation-production']);
const servicesGrid = ul(servicesData
  .filter((s) => !hiddenOnHome.has(s.slug))
  .map((s) => `<strong>${a(`/services/${s.slug}`, s.title[L])}</strong>: ${esc(s.shortDescription[L])}`));
const servicesKicker = 'από άκρη σε άκρη'; // Services.tsx
const slides = [2, 1, 0].map((i) => t.hero.slides[i]); // Hero.tsx display order

const caseLinks = `<section><h2>Έργα αναλυτικά</h2>${ul(contentPages.filter((pg) => pg.kind === 'case').map((pg) => `<strong>${a(pg.path, pg.crumb)}</strong>: ${esc(pg.description)}`))}</section>`;

const faqHtml = `<section><h2>${esc(t.faq.title)}</h2>${p(t.faq.subtitle)}${t.faq.items.map((f) => `<h3>${esc(f.q)}</h3>${p(f.a)}`).join('')}</section>`;

const homeBody = [
  `<h1>${esc(slides[0].title)}</h1>${p(slides[0].subtitle)}`,
  slides.slice(1).map((s) => `<p><strong>${esc(s.title)}</strong>. ${esc(s.subtitle)}</p>`).join(''),
  `<section><h2>${withKicker(t.process.title, t.process.kicker)}</h2>${p(t.process.subtitle)}<ol>${t.process.steps.map((s) => `<li><strong>${esc(s.title)}</strong>: ${esc(s.text)}</li>`).join('')}</ol></section>`,
  `<section><h2>${withKicker(t.services.title, servicesKicker)}</h2>${p(t.services.subtitle)}${servicesGrid}</section>`,
  `<section><h2>${withKicker(t.portfolio.title, 'ζωντανά έργα')}</h2>${p(t.portfolio.subtitle)}${ul(siteProjects.slice(0, 9).map(projectItem))}<p>${a('/portfolio', 'Δες όλα τα έργα')}</p></section>`,
  appsSection(t.portfolio.appShowcase.title),
  caseLinks,
  `<section><h2>${esc(t.about.title)}</h2>${p(t.about.subtitle)}${p(t.about.description)}<h3>${esc(t.about.experience)}</h3>${ul(t.about.experienceItems.map(esc))}</section>`,
  faqHtml,
  `<section><h2>${withKicker(t.contact.title, 'σήμερα')}</h2>${p(t.contact.description)}${contactList}</section>`,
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
  if (serviceGuides[slug]) out.push(pagesHtml.serviceGuideHtml(serviceGuides[slug]));
  return out.join('');
}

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

// ---------- routes ----------
const home = { name: t.nav.home, url: `${SITE}/` };
const crumbsFor = (...rest) => [home, ...rest];

const routes = [
  {
    path: '/', file: 'index.html', ...t.meta.home, body: homeBody,
    jsonLd: [schema.faqJsonLd(t.faq.items)],
  },
  {
    path: '/services', ...t.meta.services, chunks: chunksFor('src/components/Services.tsx'),
    crumbs: crumbsFor({ name: t.nav.services, url: `${SITE}/services` }),
    // the visible page has the grid heading only; here it is the page's h1
    body: `<h1>${withKicker(t.services.title, servicesKicker)}</h1>${p(t.services.subtitle)}${servicesGrid}`,
  },
  {
    path: '/portfolio', ...t.meta.portfolio, chunks: chunksFor('src/components/Portfolio.tsx'),
    crumbs: crumbsFor({ name: 'Portfolio', url: `${SITE}/portfolio` }),
    body: `<h1>${withKicker(t.portfolio.title, 'ζωντανά έργα')}</h1>${p(t.portfolio.subtitle)}${caseLinks}${ul(siteProjects.map(projectItem))}${appsSection(t.portfolio.appShowcase.title)}`,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${SITE}/portfolio#webpage`, url: `${SITE}/portfolio`, name: t.meta.portfolio.title, inLanguage: 'el', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#organization` }, mainEntity: { '@id': `${SITE}/#work` } }],
  },
  {
    path: '/contact', ...t.meta.contact, chunks: chunksFor('src/components/Contact.tsx'),
    crumbs: crumbsFor({ name: t.nav.contact, url: `${SITE}/contact` }),
    body: `<h1>${withKicker(t.contact.title, 'σήμερα')}</h1>${p(t.contact.description)}<section><h2>${esc(t.contact.next.title)}</h2><ol>${t.contact.next.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ol>${p(t.contact.next.hours)}</section>${contactList}<p>${a('/terms', t.footer.terms)}</p>`,
    jsonLd: [{ '@context': 'https://schema.org', '@type': 'ContactPage', '@id': `${SITE}/contact#webpage`, url: `${SITE}/contact`, name: t.meta.contact.title, inLanguage: 'el', isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#organization` } }],
  },
  {
    path: '/terms', ...t.meta.terms, chunks: chunksFor('src/components/TermsAndConditions.tsx'),
    crumbs: crumbsFor({ name: t.footer.terms, url: `${SITE}/terms` }),
    body: `<h1>${esc(legal.el.title)}</h1>${p(legal.el.intro)}${ul(legal.el.sections.map((s) => esc(s.title)))}`,
  },
  ...services.map(([slug, key, serviceType, component]) => {
    const path = `/services/${slug}`;
    const name = t.footer.services[key];
    return {
      path, ...t.meta[key],
      crumbs: crumbsFor({ name: t.nav.services, url: `${SITE}/services` }, { name, url: SITE + path }),
      jsonLd: [schema.serviceJsonLd({ path, name, description: t.meta[key].description, serviceType })],
      // desktop hero background of the web page (phones do not show it)
      ...(slug === 'web-development' ? { preloadImage: builtUrl('cmd.webp'), preloadMedia: '(min-width: 768px)' } : {}),
      chunks: chunksFor(`src/components/${component}.tsx`, 'src/components/content/ServiceGuideSection.tsx', `src/data/pages/services/${slug}.ts`),
      body: serviceBody(key, component),
    };
  }),
  ...contentPages.map((pg) => ({
    path: pg.path, title: pg.title, description: pg.description, updated: pg.updated,
    crumbs: crumbsFor(...(pg.parents ?? []).map((x) => ({ name: x.name, url: SITE + x.path })), { name: pg.crumb, url: SITE + pg.path }),
    jsonLd: [pagesSchema.contentPageJsonLd(pg)],
    chunks: chunksFor('src/components/content/ContentPage.tsx', `src/data/pages/content/${pagesIndex.contentRoutes.find((c) => c.path === pg.path).file}.ts`),
    body: pagesHtml.pageHtml(pg),
  })),
  {
    // Served by public/_redirects for unknown URLs with a real 404 status (no soft 404s)
    path: null, file: '404.html', title: t.meta.notFound.title, description: t.meta.notFound.text, noindex: true,
    body: `<h1>${esc(t.meta.notFound.heading)}</h1>${p(t.meta.notFound.text)}<p>${a('/', t.meta.notFound.cta)}</p>`,
  },
];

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
const base = built.replace(appCss[0], () => `${fontPreloads}
    <link rel="preload" as="style" crossorigin href="${appCss[1]}" id="app-css">`);
const written = [];

for (const route of routes) {
  const url = route.path === null ? null : SITE + route.path;
  const title = esc(route.title);
  const description = esc(route.description);
  let html = base;

  html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, '<title>');
  html = replaceOnce(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`, 'description');
  html = replaceOnce(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${title}"`, 'og:title');
  html = replaceOnce(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${description}"`, 'og:description');
  html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${title}"`, 'twitter:title');
  html = replaceOnce(html, /<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${description}"`, 'twitter:description');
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
  if (route.chunks?.length) {
    const links = route.chunks.map((c) => `    <link rel="modulepreload" crossorigin href="/${c}">`).join('\n');
    html = replaceOnce(html, /\s*<\/head>/, `\n${links}\n  </head>`, '</head>');
  }
  if (route.preloadImage) {
    html = replaceOnce(html, /\s*<\/head>/, `\n    <link rel="preload" as="image" href="${esc(route.preloadImage)}" fetchpriority="high"${route.preloadMedia ? ` media="${route.preloadMedia}"` : ''}>\n  </head>`, '</head>');
  }
  if (jsonLd.length) html = replaceOnce(html, /\s*<\/head>/, `\n${jsonLd.map(ldScript).join('\n')}\n  </head>`, '</head>');

  const main = `<main>${route.crumbs ? breadcrumbNav(route.crumbs) : ''}${route.body}</main>`;
  html = replaceOnce(html, /<!--prerender-->/, `<div class="pr">${header}${main}${footer}</div>`, '#root marker');

  const file = route.file ?? `${route.path.slice(1)}.html`;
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
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (e) { fail(`invalid JSON-LD: ${e.message}`); }
  }
}
// ---------- sitemap: generated from the routes, so it can never miss a page ----------
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((r) => r.path !== null && !r.noindex)
  .map((r) => `  <url><loc>${SITE + r.path}</loc><lastmod>${r.updated ?? PAGES_UPDATED}</lastmod></url>`)
  .join('\n')}
</urlset>
`;
writeFileSync(resolve(dist, 'sitemap.xml'), sitemapXml);
// every internal link in the static pages must point at a real page
const known = new Set(routes.filter((r) => r.path !== null).map((r) => r.path));
for (const { file, html } of written) {
  for (const [, href] of html.matchAll(/<a href="(\/[^"#?]*)"/g)) {
    if (!known.has(href) && !href.startsWith('/assets/')) throw new Error(`prerender-meta: ${file} links to unknown page ${href}`);
  }
}

console.log(`prerender-meta: wrote ${written.length} files to ${dist}`);
