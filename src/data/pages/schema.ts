// JSON-LD for content pages. The organization (#organization), founder (#founder) and website
// (#website) nodes live in index.html on every page; these nodes point at them by @id.
import type { ContentPage } from './types';
import { plain } from './inline';
import { SITE_URL as SITE, areaServed, pageUrl, type Language } from '../../utils/lang';

const ORG = { '@id': `${SITE}/#organization` };
const FOUNDER = { '@id': `${SITE}/#founder` };
const WEBSITE = { '@id': `${SITE}/#website` };

const pageType: Record<ContentPage['kind'], string> = {
  about: 'AboutPage',
  landing: 'WebPage',
  guide: 'WebPage',
  case: 'WebPage',
  service: 'WebPage',
  hub: 'CollectionPage',
};

export function contentPageJsonLd(page: ContentPage, lang: Language): Record<string, unknown> {
  const url = pageUrl(lang, page.path);
  const webPage: Record<string, unknown> = {
    '@type': pageType[page.kind],
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: lang,
    isPartOf: WEBSITE,
    about: ORG,
    datePublished: page.published,
    dateModified: page.updated,
    breadcrumb: { '@id': `${url}#breadcrumb` },
  };
  const graph: Record<string, unknown>[] = [webPage];

  if (page.kind === 'about') {
    webPage.mainEntity = FOUNDER;
  }
  if (page.kind === 'guide') {
    graph.push({
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: page.h1,
      description: page.description,
      inLanguage: lang,
      mainEntityOfPage: { '@id': `${url}#webpage` },
      author: FOUNDER,
      publisher: ORG,
      datePublished: page.published,
      dateModified: page.updated,
      image: SITE + (page.image ?? '/og-cover.jpg'),
      ...(page.minutes ? { timeRequired: `PT${page.minutes}M` } : {}),
      articleSection: 'Οδηγοί',
    });
  }
  if (page.kind === 'landing' || page.kind === 'service') {
    webPage.mainEntity = { '@id': `${url}#service` };
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.h1,
      description: plain(page.lead),
      provider: ORG,
      areaServed: areaServed(lang),
      url,
    });
  }
  if (page.kind === 'case' && page.image) webPage.primaryImageOfPage = SITE + page.image;
  graph.push(...(page.schema ?? []));
  return { '@context': 'https://schema.org', '@graph': graph };
}
