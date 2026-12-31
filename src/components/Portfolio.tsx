import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { GRID_SIZES, siteProjects } from '../data/work';
import Reveal from './ui/Reveal';
import Frame from './ui/Frame';
import TiltCard from './ui/TiltCard';
import SectionHeading from './ui/SectionHeading';
import SectionDecor from './ui/SectionDecor';
import AppShowcases from './AppShowcases';

const INITIAL_COUNT = 9;

type PortfolioProps = {
  /** standalone /portfolio page: every project visible, heading rendered as h1 */
  standalone?: boolean;
};

const copy = {
  el: { kicker: 'σε web και κινητά', apps: 'Εφαρμογές Κινητών', more: 'Δείτε όλα τα έργα', cases: 'Πώς φτιάχτηκαν', casesTitle: 'Έργα αναλυτικά' },
  en: { kicker: 'on web and mobile', apps: 'Mobile Apps', more: 'See all projects', cases: 'Case studies', casesTitle: 'Projects in detail' },
  fr: { kicker: 'web et mobile', apps: 'Applications Mobiles', more: 'Voir tous les projets', cases: 'Études de cas', casesTitle: 'Projets en détail' },
} as const;

// Case study pages (src/data/pages/content/case-*.ts), written in Greek: shown on the Greek site only
const caseStudies = [
  { to: '/portfolio/hournook', name: 'Hournook', desc: 'SaaS πλατφόρμα online ραντεβού σε 15 γλώσσες' },
  { to: '/portfolio/lifemuseum', name: 'LifeMuseum', desc: 'Εφαρμογή iOS και Android που λειτουργεί και offline' },
  { to: '/portfolio/t-parking', name: 'T-Parking', desc: 'Θέσεις στάθμευσης σε πραγματικό χρόνο' },
  { to: '/portfolio/getfit-skg', name: 'GetFit SKG', desc: 'Εφαρμογή γυμναστηρίου στη Θεσσαλονίκη' },
  { to: '/portfolio/leonidion-houses', name: 'Leonidion Houses', desc: 'Έξι σπίτια διακοπών, αιτήματα απευθείας στους ιδιοκτήτες' },
  { to: '/portfolio/avli-sto-faliro', name: 'Η Αυλή στο Φάληρο', desc: 'Ψηφιακό μενού με διαχείριση από το κατάστημα' },
  { to: '/portfolio/lumora', name: 'Lumora Predictions', desc: 'Web εφαρμογή με λογαριασμούς και πληρωμές' },
];

const Portfolio: React.FC<PortfolioProps> = ({ standalone = false }) => {
  const { language, t } = useLanguage();
  const c = copy[language];
  const [expanded, setExpanded] = useState(standalone);

  const visible = expanded ? siteProjects : siteProjects.slice(0, INITIAL_COUNT);
  // on /portfolio the h1 is the page title, so the project names are the next level down
  const CardTitle = standalone ? 'h2' : 'h3';

  const caseBlock = language === 'el' && (
    <div className={standalone ? 'mb-16 md:mb-24' : 'relative mx-auto mt-16 max-w-7xl px-5 sm:px-8 md:mt-24'}>
      <SectionHeading index="05" label={c.cases} title={c.casesTitle} align="center" className="mb-8 md:mb-12" titleClassName="!text-[clamp(1.8rem,4vw,3rem)]" />
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((cs, i) => (
          <Reveal as="li" key={cs.to} delay={(i % 3) * 0.07}>
            <Frame className="h-full rounded-2xl border border-[var(--line)] bg-ink-800 hover:border-iris/50">
            <Link
              to={cs.to}
              className="group flex h-full items-start justify-between gap-4 rounded-2xl p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-iris"
            >
              <span>
                <span className="block font-display text-lg font-semibold text-paper">{cs.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-paper-dim">{cs.desc}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="mt-1 h-5 w-5 flex-shrink-0 text-paper-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-iris-bright" />
            </Link>
            </Frame>
          </Reveal>
        ))}
      </ul>
    </div>
  );

  return (
    <section id="portfolio" className={`surface-ink tint-orchid relative overflow-hidden pb-16 md:pb-32 ${standalone ? 'pt-16' : 'pt-24 md:pt-32'}`}>
      <SectionDecor name={standalone ? 'portfolio-page' : 'portfolio'} edge={standalone ? undefined : 2} />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          as={standalone ? 'h1' : 'h2'}
          index="03"
          label="Portfolio"
          title={t.portfolio.title}
          kicker={c.kicker}
          align="center"
          className="mb-6"
        />
        <Reveal className="mb-14 text-center">
          <p className="mx-auto max-w-2xl text-lg text-paper-dim">{t.portfolio.subtitle}</p>
        </Reveal>

        {/* on /portfolio the case studies open the page: text first, screenshots below */}
        {standalone && caseBlock}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(({ key, image, imageSmall, tags, title, kind, description, url }, i) => {
            // a project without a live address stays in the grid as a plain card
            const Card = url ? 'a' : 'div';
            return (
            <Reveal key={key} delay={(i % 3) * 0.07}>
              <TiltCard max={5} className="h-full">
                <Card
                  {...(url && { href: url, target: '_blank', rel: 'noopener noreferrer' })}
                  className="card-ink group flex h-full flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={image}
                      srcSet={`${imageSmall} 800w, ${image} 1200w`}
                      sizes={GRID_SIZES}
                      alt={`${title[language]}: ${kind[language]}`}
                      width={1200}
                      height={750}
                      className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="work-shade absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-45" />
                    {url && (
                      <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-paper text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-paper-muted">{kind[language]}</p>
                    <CardTitle className="mt-2 font-display text-xl font-semibold text-paper transition-colors group-hover:text-iris-bright">{title[language]}</CardTitle>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-paper-dim">{description[language]}</p>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tech) => (
                          <span key={tech} className="tag-ink">{tech}</span>
                        ))}
                      </div>
                      {url && (
                        <span className="inline-flex flex-shrink-0 items-center gap-1 text-sm font-medium text-paper-dim transition-colors group-hover:text-iris-bright">
                          {t.portfolio.viewProject}
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      )}
                    </div>
                  </div>
                </Card>
              </TiltCard>
            </Reveal>
            );
          })}
        </div>

        {!expanded && siteProjects.length > INITIAL_COUNT && (
          <div className="mt-10 flex justify-center">
            <button onClick={() => setExpanded(true)} className="btn-ghost group px-7 py-3.5 text-base">
              {c.more} ({siteProjects.length})
              <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </div>
        )}
      </div>

      {/* ===================== Mobile app showcases ===================== */}
      <div id="getfit-app-showcase" className="relative mx-auto mt-16 max-w-7xl scroll-mt-24 px-5 sm:px-8 md:mt-28">
        <SectionHeading index="04" label={c.apps} title={t.portfolio.appShowcase.title} align="center" className="mb-8 md:mb-14" />
        <AppShowcases compact={!standalone} />
      </div>

      {!standalone && caseBlock}
    </section>
  );
};

export default Portfolio;
