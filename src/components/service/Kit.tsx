// Building blocks shared by the eleven service pages. One editorial system (the homepage's
// "Midnight Atelier": ink, paper, one iris accent, hairlines, numbered sections) instead of a
// different glow-and-gradient look on every page. Pages keep reading their own copy from
// t.services.pages.<key>, which scripts/prerender-meta.mjs also reads for the static HTML.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Mail, Maximize2, Phone, X } from 'lucide-react';
import Reveal from '../ui/Reveal';
import Frame from '../ui/Frame';
import MobileRail from '../ui/MobileRail';
import SectionDecor from '../ui/SectionDecor';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useLanguage } from '../../hooks/useLanguage';
import { closingObject, sectionObjects, serviceObject } from '../../data/decor';

const EASE = [0.22, 1, 0.36, 1] as const;

const ui = {
  el: {
    service: 'Υπηρεσία',
    points: ['Δωρεάν προσφορά', 'Ένας υπεύθυνος από την αρχή ως το τέλος', 'Καθημερινά 09:00 έως 21:00'],
    or: 'ή μιλήστε μας απευθείας',
    view: 'Δείτε το έργο',
    enlarge: 'Μεγέθυνση',
    close: 'Κλείσιμο',
  },
  en: {
    service: 'Service',
    points: ['Free quote', 'One person in charge from start to finish', 'Every day 09:00 to 21:00'],
    or: 'or talk to us directly',
    view: 'View project',
    enlarge: 'Enlarge',
    close: 'Close',
  },
  fr: {
    service: 'Service',
    points: ['Devis gratuit', 'Un seul responsable du début à la fin', 'Tous les jours de 9 h à 21 h'],
    or: 'ou parlez-nous directement',
    view: 'Voir le projet',
    enlarge: 'Agrandir',
    close: 'Fermer',
  },
} as const;

export const useUi = () => ui[useLanguage().language];

export const PHONE = { href: 'tel:+306971982563', label: '+30 697 198 2563' };
export const EMAIL = { href: 'mailto:info@devtaskhub.com', label: 'info@devtaskhub.com' };

const container = 'mx-auto w-full max-w-7xl px-5 sm:px-8';
const box = 'rounded-2xl border border-[var(--line)] bg-ink-800';

/* ---------------------------------------------------------------- page frame */

/** Its direct children (hero, sections, closing block) take turns in colour: .tint-flow in index.css. */
export const ServicePage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="surface-ink tint-flow">{children}</div>
);

/* ---------------------------------------------------------------- hero */

export type Action = { label: string; to?: string; href?: string };

const ActionLink: React.FC<{ action: Action; className: string; children: React.ReactNode }> = ({ action, className, children }) =>
  action.to ? (
    <Link to={action.to} className={className}>{children}</Link>
  ) : (
    <a href={action.href} className={className}>{children}</a>
  );

type HeroProps = {
  /** short service name above the h1 */
  eyebrow: string;
  title: string;
  subtitle: string;
  primary: Action;
  secondary?: Action;
  /** right column on large screens (image, collage); hidden on phones to keep the first screen light */
  visual?: React.ReactNode;
  points?: readonly string[];
};

// The h1 and the subtitle are never animated: they are the largest paint and must show at once.
export const Hero: React.FC<HeroProps> = ({ eyebrow, title, subtitle, primary, secondary, visual, points }) => {
  const u = useUi();
  const reduced = useReducedMotion();
  const list = points ?? u.points;
  const emblem = serviceObject[useLocation().pathname.replace(/\/$/, '').split('/').pop() ?? ''];
  return (
    <div className="relative overflow-hidden">
      <SectionDecor
        name="page-hero"
        objects={emblem ? [[emblem, 'w-16 right-4 bottom-0 md:w-24 md:right-10 lg:w-32 lg:right-auto lg:left-[52%] lg:bottom-auto lg:top-6 xl:w-40', 12]] : []}
      />
      <header className={`${container} relative grid items-center gap-12 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16`}>
        <div className="min-w-0">
          <p className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-paper-muted">
            <span className="text-iris-bright">{u.service}</span>
            <span className="h-px w-8 bg-[var(--line-strong)]" aria-hidden="true" />
            <span className="truncate">{eyebrow}</span>
          </p>
          <h1 className="display-hero mt-6 text-balance text-[clamp(2.3rem,5.4vw,4.5rem)] text-paper">{title}</h1>
          <p className="mt-6 max-w-[40rem] text-pretty text-lg leading-relaxed text-paper-dim md:text-xl md:leading-relaxed">{subtitle}</p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <ActionLink action={primary} className="btn-accent group h-14 justify-center px-7 text-base active:scale-[0.98]">
              <span>{primary.label}</span>
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </ActionLink>
            {secondary && (
              <ActionLink
                action={secondary}
                className="group inline-flex h-12 items-center justify-center gap-2 text-base font-medium text-paper-dim transition-colors hover:text-paper sm:justify-start"
              >
                <span className="link-underline">{secondary.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </ActionLink>
            )}
          </div>

          <motion.ul
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--line)] pt-6 text-sm text-paper-dim"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
          >
            {list.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="h-4 w-4 flex-shrink-0 text-signal" aria-hidden="true" />
                {p}
              </li>
            ))}
          </motion.ul>
        </div>

        {visual && (
          <motion.div
            className="hidden lg:block"
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            {visual}
          </motion.div>
        )}
      </header>
    </div>
  );
};

/** Framed image for the hero's right column. */
export const HeroImage: React.FC<{ src: string; alt: string; caption?: string }> = ({ src, alt, caption }) => (
  <figure className="relative">
    <div className="overflow-hidden rounded-[1.75rem] border border-[var(--line-strong)] bg-ink-700 shadow-[0_40px_90px_-45px_rgba(110,86,248,0.55)]">
      <img src={src} alt={alt} className="aspect-[4/5] w-full object-cover" loading="lazy" decoding="async" />
    </div>
    {caption && (
      <figcaption className="absolute -bottom-5 left-6 rounded-full border border-[var(--line-strong)] bg-ink/90 px-4 py-2 text-xs font-medium text-paper-dim backdrop-blur">
        {caption}
      </figcaption>
    )}
  </figure>
);

/** Two offset frames (phones, screens) for the hero's right column. */
export const HeroPair: React.FC<{ a: { src: string; alt: string }; b: { src: string; alt: string } }> = ({ a, b }) => (
  <div className="relative mx-auto grid max-w-md grid-cols-2 gap-5">
    {[a, b].map((img, i) => (
      <div
        key={img.src}
        className={`overflow-hidden rounded-[1.75rem] border border-[var(--line-strong)] bg-ink-700 shadow-[0_40px_90px_-45px_rgba(110,86,248,0.55)] ${i === 1 ? 'mt-14' : ''}`}
      >
        <img src={img.src} alt={img.alt} className="aspect-[9/16] w-full object-cover" loading="lazy" decoding="async" />
      </div>
    ))}
  </div>
);

/* ---------------------------------------------------------------- section */

type SectionProps = {
  id?: string;
  index: number;
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
};

/** Numbered section on its own scenery: index and hairline, heading on the left, intro on the right (stacked on phones). */
export const Section: React.FC<SectionProps> = ({ id, index, title, intro, children }) => (
  <section id={id} className="relative scroll-mt-24 overflow-hidden">
    <SectionDecor
      name={`flow-${index % 4}`}
      edge={index - 1}
      objects={
        index % 2
          ? [[
              sectionObjects[((index - 1) / 2) % sectionObjects.length],
              `${index === 1 ? 'hidden lg:block' : ''} w-12 right-5 top-3 md:w-20 md:top-4 md:right-10 xl:right-[max(3rem,calc(50%-36rem))] ${intro ? '' : 'lg:w-36 lg:top-14'}`,
              intro ? 0 : 16,
            ]]
          : []
      }
    />
    <div className={`${container} relative py-16 md:py-24`}>
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-6">
          <p className="flex items-center gap-3">
            <span className="eyebrow-num">{String(index).padStart(2, '0')}</span>
            <span className="h-px w-10 bg-[var(--line-strong)]" aria-hidden="true" />
          </p>
          <h2 className="mt-5 text-balance font-display text-[clamp(1.85rem,3.6vw,3rem)] font-bold leading-[1.05] tracking-tight text-paper">
            {title}
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8 lg:self-end">
            <p className="text-pretty text-base leading-relaxed text-paper-dim md:text-lg md:leading-relaxed">{intro}</p>
          </Reveal>
        )}
      </div>
      {children && <div className="mt-10 md:mt-14">{children}</div>}
    </div>
  </section>
);

/* ---------------------------------------------------------------- lists */

export type Item = { title: string; desc?: string };

/** Numbered boxes in two columns: the default way to show what a service includes. */
export const IndexList: React.FC<{ items: readonly Item[] }> = ({ items }) => (
  <ol className="grid gap-4 md:grid-cols-2 md:gap-5">
    {items.map((it, i) => (
      <Reveal as="li" key={it.title} delay={(i % 2) * 0.06} className="group">
        <Frame className={`${box} flex h-full gap-4 p-5 md:gap-5 md:p-7`}>
          <span className="eyebrow-num w-8 flex-shrink-0 pt-1 text-paper-muted transition-colors duration-300 group-hover:text-iris-bright">
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-xl font-semibold leading-snug text-paper md:text-[1.35rem]">{it.title}</h3>
            {it.desc && <p className="mt-2 max-w-md text-[15px] leading-relaxed text-paper-dim md:text-base">{it.desc}</p>}
          </div>
        </Frame>
      </Reveal>
    ))}
  </ol>
);

/** Boxes for short items (use cases, audiences). Two columns on tablets, up to four on desktop. */
export const Tiles: React.FC<{ items: readonly (Item & { meta?: string })[]; cols?: 2 | 3 | 4 }> = ({ items, cols = 3 }) => {
  const lg = { 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' }[cols];
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 md:gap-5 ${lg}`}>
      {items.map((it, i) => (
        <Reveal as="li" key={it.title} delay={(i % cols) * 0.05} className="group">
          <Frame className={`${box} h-full p-6 md:p-7`}>
            <span className="eyebrow-num text-paper-muted">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-6 font-display text-lg font-semibold leading-snug text-paper md:text-xl">{it.title}</h3>
            {it.desc && <p className="mt-2 text-[15px] leading-relaxed text-paper-dim">{it.desc}</p>}
            {it.meta && <p className="mt-4 font-mono text-xs text-iris-bright">{it.meta}</p>}
          </Frame>
        </Reveal>
      ))}
    </ul>
  );
};

/** Short promises with a check mark. */
export const Checklist: React.FC<{ items: readonly string[]; className?: string }> = ({ items, className = '' }) => (
  <ul className={`grid gap-x-10 gap-y-4 sm:grid-cols-2 ${className}`}>
    {items.map((it, i) => (
      <Reveal as="li" key={it} delay={(i % 2) * 0.05} className="flex items-start gap-3 text-base leading-relaxed text-paper md:text-lg">
        <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-signal/40 bg-signal/10">
          <Check className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
        </span>
        {it}
      </Reveal>
    ))}
  </ul>
);

/** Plain name chips: tools, platforms. Optional groups with a small label above each. */
export const Chips: React.FC<{ names?: readonly string[]; groups?: readonly { label: string; names: readonly string[] }[] }> = ({ names, groups }) => {
  const row = (list: readonly string[]) => (
    <ul className="flex flex-wrap gap-2.5">
      {list.map((n) => (
        <li
          key={n}
          className="frame rounded-full border border-[var(--line-strong)] bg-ink-800 px-4 py-2 text-sm font-medium text-paper"
        >
          {n}
        </li>
      ))}
    </ul>
  );
  if (!groups) return <Reveal>{row(names ?? [])}</Reveal>;
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {groups.map((g, i) => (
        <Reveal key={g.label} delay={i * 0.06}>
          <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-paper-muted">{g.label}</h3>
          {row(g.names)}
        </Reveal>
      ))}
    </div>
  );
};

/* ---------------------------------------------------------------- process */

/** Process steps. A line draws itself across the row on desktop; a vertical rail on phones. */
export const Steps: React.FC<{ items: readonly Item[] }> = ({ items }) => {
  const reduced = useReducedMotion();
  const n = items.length;
  const lg = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4', 5: 'lg:grid-cols-5', 6: 'lg:grid-cols-3' }[n] ?? 'lg:grid-cols-4';
  return (
    <div className="relative">
      {n <= 5 && (
        <motion.span
          className="absolute left-0 right-0 top-[1.15rem] hidden h-px origin-left bg-gradient-to-r from-iris via-iris/50 to-transparent lg:block"
          initial={reduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.4, ease: EASE }}
          aria-hidden="true"
        />
      )}
      <ol className={`relative grid gap-0 lg:gap-5 ${lg} ${n === 6 ? 'lg:gap-y-10' : ''}`}>
        {items.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.07} className="relative flex gap-4 pb-5 last:pb-0 lg:flex-col lg:gap-5 lg:pb-0">
            {i < n - 1 && <span className="absolute bottom-0 left-[1.15rem] top-10 w-px bg-[var(--line-strong)] lg:hidden" aria-hidden="true" />}
            <span className="relative z-10 flex h-[2.3rem] w-[2.3rem] flex-shrink-0 items-center justify-center rounded-full border border-iris/50 bg-ink-800 font-mono text-xs text-iris-bright">
              {i + 1}
            </span>
            <Frame className={`${box} min-w-0 flex-1 p-5`}>
              <h3 className="font-display text-lg font-semibold leading-snug text-paper">{s.title}</h3>
              {s.desc && <p className="mt-1.5 text-[15px] leading-relaxed text-paper-dim">{s.desc}</p>}
            </Frame>
          </Reveal>
        ))}
      </ol>
    </div>
  );
};

/* ---------------------------------------------------------------- media */

export type Media = { img: string; imgSmall?: string; title: string; desc?: string; href?: string; alt?: string };

/** Image cards. Desktop: grid (first card wide when `feature`). Phones: one swipe row. */
export const MediaGrid: React.FC<{ items: readonly Media[]; zoom?: boolean; feature?: boolean; label: string; aspect?: string }> = ({
  items,
  zoom = false,
  feature = false,
  label,
  aspect = 'aspect-[16/10]',
}) => {
  const isMobile = useIsMobile();
  const u = useUi();
  const [open, setOpen] = useState<number | null>(null);

  const card = (m: Media, i: number, wide = false) => {
    // next to the tall first card: the box stretches, the picture stays whole
    const beside = feature && i === 1;
    const image = (
      <div className={`relative overflow-hidden rounded-t-[0.95rem] border-b border-[var(--line)] bg-ink-700 ${wide ? 'aspect-[16/9]' : aspect} ${beside ? 'lg:flex-1 lg:bg-ink-600' : ''}`}>
        <img
          src={m.img}
          srcSet={m.imgSmall && `${m.imgSmall} 800w, ${m.img} 1200w`}
          sizes={m.imgSmall && (wide ? '(min-width: 1024px) 66vw, 92vw' : '(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw')}
          alt={m.alt ?? m.title}
          className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] ${beside ? 'lg:absolute lg:inset-0 lg:object-contain lg:object-center' : ''}`}
          loading="lazy"
          decoding="async"
        />
        {zoom && (
          <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-paper opacity-90 backdrop-blur transition-opacity group-hover:opacity-100" aria-hidden="true">
            <Maximize2 className="h-4 w-4" />
          </span>
        )}
      </div>
    );
    const text = (
      <div className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <h3 className="font-display text-lg font-semibold leading-snug text-paper md:text-xl">{m.title}</h3>
          {m.desc && <p className="mt-1.5 text-[15px] leading-relaxed text-paper-dim">{m.desc}</p>}
        </div>
        {m.href && <ArrowUpRight className="mt-1 h-5 w-5 flex-shrink-0 text-paper-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-iris-bright" aria-hidden="true" />}
      </div>
    );
    const media = (
      <Frame className={`${box} flex h-full flex-col`}>
        {image}
        {text}
      </Frame>
    );
    if (m.href)
      return (
        <a href={m.href} target="_blank" rel="noopener noreferrer" aria-label={`${u.view}: ${m.title}`} className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-iris focus-visible:ring-offset-4 focus-visible:ring-offset-ink">
          {media}
        </a>
      );
    if (zoom)
      return (
        <button type="button" onClick={() => setOpen(i)} aria-label={`${u.enlarge}: ${m.title}`} className="group block h-full w-full rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-iris focus-visible:ring-offset-4 focus-visible:ring-offset-ink">
          {media}
        </button>
      );
    return (
      <div className="group">
        {media}
      </div>
    );
  };

  return (
    <>
      {isMobile ? (
        <MobileRail label={label} itemClassName="w-[84%] sm:w-[60%]" edgeClassName="-mx-5 px-5 scroll-px-5">
          {items.map((m, i) => <div key={m.title}>{card(m, i)}</div>)}
        </MobileRail>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {items.map((m, i) => {
            const wide = feature && i === 0;
            return (
              <Reveal as="li" key={m.title} delay={(i % 3) * 0.07} className={wide ? 'sm:col-span-2' : ''}>
                {card(m, i, wide)}
              </Reveal>
            );
          })}
        </ul>
      )}
      {zoom && open !== null && <Lightbox item={items[open]} onClose={() => setOpen(null)} />}
    </>
  );
};

const Lightbox: React.FC<{ item: Media; onClose: () => void }> = ({ item, onClose }) => {
  const u = useUi();
  const closeRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      before?.focus();
    };
  }, [close]);

  return (
    <div role="dialog" aria-modal="true" aria-label={item.title} className="fixed inset-0 z-[70] flex items-center justify-center bg-[#211b54]/90 p-4 backdrop-blur-sm" onClick={close}>
      <button
        ref={closeRef}
        type="button"
        onClick={close}
        aria-label={u.close}
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line-strong)] bg-ink text-paper transition-colors hover:bg-ink-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-iris"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
      <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img src={item.img} alt={item.alt ?? item.title} className="max-h-[80vh] w-auto rounded-2xl object-contain" />
        <figcaption className="mt-3 text-center text-sm text-white">{item.title}</figcaption>
      </figure>
    </div>
  );
};

/* ---------------------------------------------------------------- statements */

/** A large plain sentence, with optional highlighted words. */
export const Statement: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Reveal>
    <p className="max-w-4xl text-balance font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-[1.3] tracking-tight text-paper">{children}</p>
  </Reveal>
);

export const Mark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-iris-bright underline decoration-iris/40 decoration-2 underline-offset-[6px]">{children}</span>
);

/** A bordered note, used for honest promises (no guarantees, real numbers). */
export const Note: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <Reveal>
    <Frame className={`${box} p-6 md:p-8`}>
      <h3 className="font-display text-lg font-semibold text-paper md:text-xl">{title}</h3>
      <p className="mt-2 leading-relaxed text-paper-dim">{children}</p>
    </Frame>
  </Reveal>
);

/** Facts in a row: value on top, label below. */
export const Facts: React.FC<{ items: readonly { value: React.ReactNode; label: string }[] }> = ({ items }) => (
  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-5">
    {items.map((f, i) => (
      <Reveal key={f.label} delay={i * 0.06} className={`frame ${box} flex flex-col-reverse justify-end p-6 md:p-8`}>
        <dt className="mt-2 text-sm leading-snug text-paper-dim">{f.label}</dt>
        <dd className="font-display text-4xl font-bold tabular-nums text-paper md:text-5xl">{f.value}</dd>
      </Reveal>
    ))}
  </dl>
);

/* ---------------------------------------------------------------- closing call to action */

type FinalCtaProps = { title: string; subtitle?: string; button: string; extra?: Action };

export const FinalCta: React.FC<FinalCtaProps> = ({ title, subtitle, button, extra }) => {
  const u = useUi();
  return (
    <section className="relative overflow-hidden">
      <SectionDecor name="flow-end" edge={2} objects={[[closingObject, 'w-12 right-6 top-3 md:w-20 md:right-12 md:top-4', 0]]} />
      <div className={`${container} relative py-16 md:py-24`}>
        <Reveal className="frame relative overflow-hidden rounded-[2rem] border border-[var(--line-strong)] bg-ink-800 p-8 sm:p-12 md:p-16">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(80%_80%_at_100%_0%,#000,transparent)]" aria-hidden="true" />
          <div className="soft-glow pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem]" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <h2 className="text-balance font-display text-[clamp(1.9rem,4vw,3.4rem)] font-bold leading-[1.05] tracking-tight text-paper">{title}</h2>
              {subtitle && <p className="mt-4 max-w-xl text-lg leading-relaxed text-paper-dim">{subtitle}</p>}
            </div>
            <div className="flex flex-col gap-5">
              <Link to="/contact" className="btn-accent group h-14 justify-center px-7 text-base active:scale-[0.98] lg:self-start">
                <span>{button}</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
              <div className="text-sm text-paper-muted">
                <p>{u.or}</p>
                <p className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                  <a href={PHONE.href} className="inline-flex min-h-[44px] items-center gap-2 font-medium text-paper transition-colors hover:text-iris-bright">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {PHONE.label}
                  </a>
                  <a href={EMAIL.href} className="inline-flex min-h-[44px] items-center gap-2 font-medium text-paper transition-colors hover:text-iris-bright">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {EMAIL.label}
                  </a>
                </p>
                {extra && (
                  <ActionLink action={extra} className="mt-2 inline-flex min-h-[44px] items-center gap-2 font-medium text-paper-dim hover:text-paper">
                    <span className="link-underline">{extra.label}</span>
                  </ActionLink>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
