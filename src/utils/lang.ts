// The language is part of the address: Greek at /, English under /en, French under /fr. The router
// runs with that prefix as its basename, so links and routes in the app are written without it.
export type Language = 'el' | 'en' | 'fr';

export const LANGUAGES: Language[] = ['el', 'en', 'fr'];
export const SITE_URL = 'https://devtaskhub.com';
export const OG_LOCALE: Record<Language, string> = { el: 'el_GR', en: 'en_US', fr: 'fr_FR' };

/** schema.org areaServed. Owner decision: only the city and the service area, never a street address. */
export const areaServed = (lang: Language) => {
  const [city, region, country] = {
    el: ['Θεσσαλονίκη', 'Κεντρική Μακεδονία', 'Ελλάδα'],
    en: ['Thessaloniki', 'Central Macedonia', 'Greece'],
    fr: ['Thessalonique', 'Macédoine-Centrale', 'Grèce'],
  }[lang];
  return [
    { '@type': 'City', name: city },
    { '@type': 'AdministrativeArea', name: region },
    { '@type': 'Country', name: country },
  ];
};

export const langBase = (lang: Language) => (lang === 'el' ? '' : `/${lang}`);

export const langFromPath = (pathname: string): Language => {
  const first = pathname.split('/')[1];
  return first === 'en' || first === 'fr' ? first : 'el';
};

/** "/services" in English -> "/en/services", the home page -> "/en" (Greek: unchanged) */
export const localPath = (lang: Language, path: string) => (path === '/' ? langBase(lang) || '/' : langBase(lang) + path);

export const pageUrl = (lang: Language, path: string) => SITE_URL + localPath(lang, path);
