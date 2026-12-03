import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { el, type Translation } from '../data/i18n/el';

export type Language = 'el' | 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  /** copy for the current language */
  t: Translation;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Greek ships with the app (it is the site's language and what crawlers read). English and
// French are separate chunks, fetched only when a visitor picks them.
const cache: Partial<Record<Language, Translation>> = { el };
const loaders: Record<Exclude<Language, 'el'>, () => Promise<Translation>> = {
  en: () => import('../data/i18n/en').then((m) => m.en),
  fr: () => import('../data/i18n/fr').then((m) => m.fr),
};
const load = async (lang: Language): Promise<Translation> =>
  cache[lang] ?? (cache[lang] = await loaders[lang as Exclude<Language, 'el'>]());

const isLanguage = (v: unknown): v is Language => v === 'el' || v === 'en' || v === 'fr';

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // The page always paints in Greek first; a saved other language swaps in once its chunk arrives.
  const [state, setState] = useState<{ language: Language; t: Translation }>({ language: 'el', t: el });

  const setLanguage = useCallback((lang: Language) => {
    try { localStorage.setItem('language', lang); } catch { /* private mode */ }
    load(lang).then((t) => setState({ language: lang, t }));
  }, []);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem('language'); } catch { /* private mode */ }
    if (isLanguage(saved) && saved !== 'el') setLanguage(saved);
  }, [setLanguage]);

  useEffect(() => {
    document.documentElement.lang = state.language;
  }, [state.language]);

  const toggleLanguage = () =>
    setLanguage(state.language === 'el' ? 'en' : state.language === 'en' ? 'fr' : 'el');

  return (
    <LanguageContext.Provider value={{ ...state, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
