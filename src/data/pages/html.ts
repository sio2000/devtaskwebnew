// Static HTML for crawlers, built from the same page data the React components render.
// Used only by scripts/prerender-meta.mjs.
import type { Block, ContentPage, Faq, LinkCard, Section, ServiceGuide } from './types';
import { parseInline, isExternal } from './inline';
import { pageLabels } from './labels';
import type { Language } from '../../utils/lang';

const esc = (s: string) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const inline = (text: string) =>
  parseInline(text)
    .map((p) =>
      p.href
        ? `<a href="${esc(p.href)}"${isExternal(p.href) ? ' rel="noopener"' : ''}>${esc(p.text)}</a>`
        : esc(p.text),
    )
    .join('');

const block = (b: Block): string => {
  if ('p' in b) return `<p>${inline(b.p)}</p>`;
  if ('h3' in b) return `<h3>${esc(b.h3)}</h3>`;
  if ('note' in b) return `<p><strong>${inline(b.note)}</strong></p>`;
  if ('list' in b) {
    const tag = b.ordered ? 'ol' : 'ul';
    const items = b.list.map((i) => (typeof i === 'string' ? `<li>${inline(i)}</li>` : `<li><strong>${inline(i.t)}</strong>: ${inline(i.d)}</li>`));
    return `<${tag}>${items.join('')}</${tag}>`;
  }
  const t = b.table;
  return `<table>${t.caption ? `<caption>${esc(t.caption)}</caption>` : ''}<thead><tr>${t.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows
    .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;
};

export const sectionsHtml = (sections: Section[]) =>
  sections.map((s) => `<section${s.id ? ` id="${esc(s.id)}"` : ''}><h2>${esc(s.h2)}</h2>${s.blocks.map(block).join('')}</section>`).join('');

export const faqHtml = (faq: Faq[], title: string) =>
  faq.length ? `<section><h2>${esc(title)}</h2>${faq.map((f) => `<h3>${esc(f.q)}</h3><p>${inline(f.a)}</p>`).join('')}</section>` : '';

export const relatedHtml = (items: LinkCard[], title: string) =>
  items.length
    ? `<section><h2>${esc(title)}</h2><ul>${items.map((r) => `<li><a href="${esc(r.href)}">${esc(r.label)}</a>${r.desc ? `: ${esc(r.desc)}` : ''}</li>`).join('')}</ul></section>`
    : '';

const dateEl = (iso: string) => {
  const [y, m, d] = iso.split('-');
  return `${Number(d)}/${Number(m)}/${y}`;
};

/** Body of a content page: h1, lead, byline, facts, sections, FAQ, related, CTA. */
export function pageHtml(page: ContentPage, lang: Language): string {
  const labels = pageLabels[lang];
  const byline =
    page.kind === 'guide' || page.kind === 'case'
      ? `<p>Συντάκτης: <a href="/about">Θεοχάρης Σιώζος</a>, ιδρυτής της DevTaskHub. Τελευταία ενημέρωση: <time datetime="${page.updated}">${dateEl(page.updated)}</time>${page.minutes ? `. Χρόνος ανάγνωσης: ${page.minutes} λεπτά` : ''}.</p>`
      : '';
  const image = page.kind === 'case' && page.image
    ? `<p><img src="${page.image}" alt="Στιγμιότυπο από το έργο ${esc(page.crumb)}" width="1200" height="630"></p>`
    : '';
  const facts = page.facts?.length ? `<ul>${page.facts.map((f) => `<li><strong>${esc(f.k)}</strong>: ${inline(f.v)}</li>`).join('')}</ul>` : '';
  const links = page.links?.length ? `<p>${page.links.map((l) => `<a href="${esc(l.href)}" rel="noopener">${esc(l.label)}</a>`).join(' · ')}</p>` : '';
  const cta = page.cta ? `<section><h2>${esc(page.cta.title)}</h2><p>${inline(page.cta.text)}</p><p><a href="/contact">${esc(page.cta.button)}</a></p></section>` : '';
  return [
    `<h1>${esc(page.h1)}</h1><p>${inline(page.lead)}</p>`,
    byline,
    image,
    facts,
    links,
    sectionsHtml(page.sections),
    faqHtml(page.faq ?? [], labels.faq),
    relatedHtml(page.related ?? [], labels.related),
    cta,
  ].join('');
}

/** Extra sections appended to a service page (Greek only). */
export function serviceGuideHtml(g: ServiceGuide): string {
  return [
    `<section><h2>${esc(g.title)}</h2><p>${inline(g.lead)}</p></section>`,
    sectionsHtml(g.sections),
    faqHtml(g.faq, pageLabels.el.faq),
    relatedHtml(g.related, pageLabels.el.related),
  ].join('');
}
