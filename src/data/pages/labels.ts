import type { Language } from '../../utils/lang';

/** Fixed labels around the text of a content page (React renderer and static HTML) */
export const pageLabels: Record<Language, { toc: string; facts: string; faq: string; related: string }> = {
  el: { toc: 'Σε αυτή τη σελίδα', facts: 'Βασικά στοιχεία', faq: 'Συχνές ερωτήσεις', related: 'Δείτε επίσης' },
  en: { toc: 'On this page', facts: 'Key facts', faq: 'Frequently asked questions', related: 'See also' },
  fr: { toc: 'Sur cette page', facts: 'En bref', faq: 'Questions fréquentes', related: 'Voir aussi' },
};
