import React from 'react';
import { Link } from 'react-router-dom';
import { parseInline, isExternal, isWeb } from '../../data/pages/inline';
import { ArrowUpRight } from 'lucide-react';
import Frame from '../ui/Frame';
import type { Block, Section, ContentPage as Page } from '../../data/pages/types';

const linkClass = 'font-medium text-iris-bright underline decoration-iris/40 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper/60';

/** Text with [label](href) links: internal ones use the router, external ones open in a new tab. */
export const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {parseInline(text).map((part, i) =>
      !part.href ? (
        <React.Fragment key={i}>{part.text}</React.Fragment>
      ) : isExternal(part.href) ? (
        <a key={i} href={part.href} {...(isWeb(part.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={linkClass}>
          {part.text}
        </a>
      ) : (
        <Link key={i} to={part.href} className={linkClass}>
          {part.text}
        </Link>
      ),
    )}
  </>
);

const BlockView: React.FC<{ block: Block }> = ({ block }) => {
  if ('p' in block) return <p className="mt-5 text-[1.0625rem] leading-[1.8] text-paper-dim"><Rich text={block.p} /></p>;
  if ('h3' in block) return <h3 className="mt-9 font-display text-xl font-semibold text-paper">{block.h3}</h3>;
  if ('note' in block)
    return (
      <p className="frame mt-6 rounded-2xl border border-[var(--line)] bg-ink-800 px-5 py-4 text-[1.0625rem] leading-relaxed text-paper">
        <Rich text={block.note} />
      </p>
    );
  if ('list' in block) {
    const Tag = block.ordered ? 'ol' : 'ul';
    return (
      <Tag className="mt-5 space-y-3">
        {block.list.map((item, i) => (
          <li key={i} className="flex gap-3 text-[1.0625rem] leading-[1.75] text-paper-dim">
            <span
              aria-hidden="true"
              className={
                block.ordered
                  ? 'mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-iris/30 bg-ink-800 font-mono text-xs text-iris-bright'
                  : 'mt-[0.7rem] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-iris'
              }
            >
              {block.ordered ? i + 1 : null}
            </span>
            <span>
              {typeof item === 'string' ? (
                <Rich text={item} />
              ) : (
                <>
                  <strong className="font-semibold text-paper"><Rich text={item.t} /></strong>: <Rich text={item.d} />
                </>
              )}
            </span>
          </li>
        ))}
      </Tag>
    );
  }
  const t = block.table;
  return (
    <div className="frame mt-6 overflow-x-auto rounded-2xl border border-[var(--line)] bg-ink-800">
      <table className="w-full min-w-[34rem] border-collapse text-left text-[0.97rem]">
        {t.caption && <caption className="px-4 pt-4 text-left text-sm text-paper-muted">{t.caption}</caption>}
        <thead>
          <tr className="border-b border-[var(--line)] bg-veil/[0.07]">
            {t.head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold text-paper">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((row, r) => (
            <tr key={r} className="border-b border-[var(--line)] last:border-0">
              {row.map((cell, c) => (
                <td key={c} className={`px-4 py-3 align-top leading-relaxed ${c === 0 ? 'font-medium text-paper' : 'text-paper-dim'}`}>
                  <Rich text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/** Anchor of a section: its own id, else its position (used by the table of contents). */
export const sectionId = (s: Section, i: number) => s.id ?? `s-${i + 1}`;

export const Sections: React.FC<{ sections: Section[] }> = ({ sections }) => (
  <>
    {sections.map((s, i) => (
      <section key={s.h2} id={sectionId(s, i)} className="scroll-mt-28 pt-12 first:pt-0">
        <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.2rem)] font-bold leading-tight text-paper">{s.h2}</h2>
        {s.blocks.map((b, i) => (
          <BlockView key={i} block={b} />
        ))}
      </section>
    ))}
  </>
);

export const FaqList: React.FC<{ items: Page['faq']; title: string }> = ({ items, title }) =>
  items && items.length ? (
    <section className="pt-14">
      <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.2rem)] font-bold leading-tight text-paper">{title}</h2>
      <div className="mt-6 space-y-4">
        {items.map((f) => (
          <Frame key={f.q} className="rounded-2xl border border-[var(--line)] bg-ink-800 p-5 sm:p-6">
            <h3 className="text-lg font-semibold text-paper">{f.q}</h3>
            <p className="mt-2 leading-relaxed text-paper-dim">
              <Rich text={f.a} />
            </p>
          </Frame>
        ))}
      </div>
    </section>
  ) : null;

export const RelatedCards: React.FC<{ items: Page['related']; title: string }> = ({ items, title }) =>
  items && items.length ? (
    <section className="pt-14">
      <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.2rem)] font-bold leading-tight text-paper">{title}</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((r) => (
          <li key={r.href}>
            <Frame className="rounded-2xl border border-[var(--line)] bg-ink-800 h-full">
              <Link
                to={r.href}
                className="group flex h-full flex-col rounded-2xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-iris"
              >
                <span className="flex items-start justify-between gap-3 font-semibold text-paper">
                  {r.label}
                  <ArrowUpRight aria-hidden="true" className="h-5 w-5 flex-shrink-0 text-paper-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-iris-bright" />
                </span>
                {r.desc && <span className="mt-2 text-sm leading-relaxed text-paper-dim">{r.desc}</span>}
              </Link>
            </Frame>
          </li>
        ))}
      </ul>
    </section>
  ) : null;
