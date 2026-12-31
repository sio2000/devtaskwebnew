import React, { useEffect, useReducer, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Clock, ExternalLink } from 'lucide-react';
import Seo from '../Seo';
import SectionDecor from '../ui/SectionDecor';
import { contentObjects } from '../../data/decor';
import { Rich, Sections, FaqList, RelatedCards, sectionId } from './Rich';
import type { ContentPage as Page } from '../../data/pages/types';
import { contentPageJsonLd } from '../../data/pages/schema';
import { cachedContent, loadContent } from '../../data/pages/load';
import { pageLabels } from '../../data/pages/labels';
import { useLanguage } from '../../hooks/useLanguage';

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d}/${m}/${y}`;
};

/** "On this page": jump links to the h2 sections, the one being read is highlighted. Desktop only. */
const Toc: React.FC<{ sections: Page['sections']; label: string }> = ({ sections, label }) => {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const els = sections.map((s, i) => document.getElementById(sectionId(s, i))).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(els.indexOf(hit.target as HTMLElement));
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [sections]);

  return (
    <nav aria-label={label} className="frame hidden rounded-2xl border border-[var(--line)] bg-ink-800 p-5 lg:block">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-paper-muted">{label}</p>
      <ol className="mt-3 space-y-0.5 border-l border-[var(--line)]">
        {sections.map((s, i) => (
          <li key={s.h2}>
            <a
              href={`#${sectionId(s, i)}`}
              aria-current={i === active ? 'location' : undefined}
              className={`-ml-px block border-l py-1.5 pl-3 text-sm leading-snug transition-colors duration-300 ${
                i === active ? 'border-iris-bright text-paper' : 'border-transparent text-paper-muted hover:text-paper'
              }`}
            >
              {s.h2}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

const ContentPage: React.FC<{ file: string }> = ({ file }) => {
  const { language } = useLanguage();
  const labels = pageLabels[language];
  const page = cachedContent(file, language);
  const [, rerender] = useReducer((n: number) => n + 1, 0);

  useEffect(() => {
    if (page) return;
    let alive = true;
    loadContent(file, language).then(() => alive && rerender());
    return () => {
      alive = false;
    };
  }, [file, language, page]);

  if (!page) return <div className="min-h-screen bg-ink" aria-busy="true" />;

  const [first, second, third] = contentObjects[page.kind];
  const authored = page.kind === 'guide' || page.kind === 'case';

  return (
    <article className="surface-ink tint-lilac relative overflow-hidden">
      <Seo title={page.title} description={page.description} path={page.path} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(contentPageJsonLd(page, language))}</script>
      </Helmet>

      <SectionDecor
        name="long"
        objects={[
          [first, 'w-12 right-4 top-1 md:w-20 md:right-8 md:top-3 xl:w-40 xl:right-[max(1rem,calc(50%-42rem))] xl:top-16', 40],
          [second, 'hidden xl:block w-32 left-[max(0.5rem,calc(50%-43rem))] top-[38%]', 60],
          [third, 'hidden xl:block w-32 right-[max(0.5rem,calc(50%-43rem))] top-[72%]', 60],
        ]}
      />

      <header className="relative z-10 mx-auto max-w-5xl px-5 pb-10 pt-12 sm:px-8 md:pt-16">
        <p className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-paper-muted">
          <span className="h-px w-8 bg-[var(--line-strong)]" aria-hidden="true" />
          {page.eyebrow}
        </p>
        <h1 className="display-hero mt-6 max-w-4xl text-[clamp(2.1rem,5.4vw,4rem)] text-paper">{page.h1}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-paper-dim md:text-xl">
          <Rich text={page.lead} />
        </p>

        {authored && (
          <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-paper-muted">
            <span>
              Συντάκτης:{' '}
              <Link to="/about" className="font-medium text-paper hover:text-iris-bright">
                Θεοχάρης Σιώζος
              </Link>
              , ιδρυτής της DevTaskHub
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Ενημέρωση: <time dateTime={page.updated}>{formatDate(page.updated)}</time>
            </span>
            {page.minutes && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  {page.minutes} λεπτά ανάγνωση
                </span>
              </>
            )}
          </p>
        )}

        {page.links && page.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {page.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn-ghost group px-5 py-3 text-sm">
                <span>{l.label}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        {page.kind === 'case' && page.image && (
          <img
            src={page.image}
            alt={`Στιγμιότυπο από το έργο ${page.crumb}`}
            width={1200}
            height={630}
            decoding="async"
            className="frame mt-10 h-auto w-full rounded-2xl border border-[var(--line)]"
          />
        )}
      </header>

      <div className="relative z-10 mx-auto grid max-w-5xl gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="min-w-0 max-w-3xl">
          <Sections sections={page.sections} />
          <FaqList items={page.faq} title={labels.faq} />
          <RelatedCards items={page.related} title={labels.related} />

          {page.cta && (
            <section className="frame mt-14 relative isolate overflow-hidden rounded-3xl border border-[var(--line-strong)] bg-ink-800 p-7 sm:p-10">
              <div className="soft-glow pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96" aria-hidden="true" />
              <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.2rem)] font-bold leading-tight text-paper">{page.cta.title}</h2>
              <p className="mt-3 max-w-xl leading-relaxed text-paper-dim">
                <Rich text={page.cta.text} />
              </p>
              <Link to="/contact" className="btn-accent group mt-7 px-7 py-4 text-base">
                <span>{page.cta.button}</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </section>
          )}
        </div>

        {((page.facts && page.facts.length > 0) || page.sections.length >= 3) && (
          <aside className="order-first lg:order-none" aria-label={labels.facts}>
            <div className="space-y-5 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:-mx-5 lg:overflow-y-auto lg:px-5 lg:pb-10 lg:[scrollbar-width:thin]">
            {page.sections.length >= 3 && <Toc sections={page.sections} label={labels.toc} />}
            {page.facts && page.facts.length > 0 && (
            <dl className="frame rounded-2xl border border-[var(--line)] bg-ink-800 p-5">
              {page.facts.map((f) => (
                <div key={f.k} className="border-b border-[var(--line)] py-3 first:pt-0 last:border-0 last:pb-0">
                  <dt className="text-xs font-medium uppercase tracking-[0.16em] text-paper-muted">{f.k}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-paper">
                    <Rich text={f.v} />
                  </dd>
                </div>
              ))}
            </dl>
            )}
            </div>
          </aside>
        )}
      </div>
    </article>
  );
};

export default ContentPage;
