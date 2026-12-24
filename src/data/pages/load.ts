import type { ContentPage } from './types';
import type { Language } from '../../utils/lang';

// One chunk per page and language (about.ts, about.en.ts, about.fr.ts): a page's text is
// downloaded only when someone opens it
const modules = import.meta.glob<{ default: ContentPage }>('./content/*.ts');
const cache = new Map<string, ContentPage>();

const keyOf = (file: string, lang: Language) => `./content/${file}${lang === 'el' ? '' : `.${lang}`}.ts`;

export const cachedContent = (file: string, lang: Language) => cache.get(keyOf(file, lang));

export async function loadContent(file: string, lang: Language) {
  const key = keyOf(file, lang);
  if (!cache.has(key)) cache.set(key, (await modules[key]()).default);
}
