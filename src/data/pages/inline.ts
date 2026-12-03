// Splits "text [label](/href) more" into plain and link parts. Shared by the React renderer and
// the static HTML builder so both produce the same links.
export type InlinePart = { text: string; href?: string };

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index! > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index! + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/** Plain text without link markup (meta descriptions, JSON-LD, word counts). */
export const plain = (text: string) => text.replace(LINK, '$1');

/** Any URL with a scheme (https:, tel:, mailto:) is outside the router */
export const isExternal = (href: string) => /^[a-z][a-z+.-]*:/i.test(href);
/** Web links open in a new tab; tel: and mailto: do not */
export const isWeb = (href: string) => /^https?:/i.test(href);
