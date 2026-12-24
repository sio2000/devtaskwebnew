import React, { createContext, useContext, useEffect, useMemo, ReactNode } from 'react';
import { el, type Translation } from '../data/i18n/el';
import type { Language } from '../utils/lang';

export type { Language };

interface LanguageContextType {
  language: Language;
  /** copy for the current language */
  t: Translation;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/** Greek ships with the app; English and French are separate chunks, fetched for /en and /fr only. */
export const loadTranslation = async (lang: Language): Promise<Translation> =>
  lang === 'en' ? (await import('../data/i18n/en')).en : lang === 'fr' ? (await import('../data/i18n/fr')).fr : el;

/** The language comes from the address (main.tsx) and stays fixed: changing it opens the other language's page. */
export const LanguageProvider: React.FC<LanguageContextType & { children: ReactNode }> = ({ language, t, children }) => {
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => ({ language, t }), [language, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
