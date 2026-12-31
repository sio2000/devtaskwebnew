import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../services/servicesData';
import { useLanguage } from '../hooks/useLanguage';
import { useIsMobile } from '../hooks/useIsMobile';
import {
  FaGlobe, FaMobileAlt, FaRobot, FaUsers, FaVideo, FaSearch, FaPalette, FaDatabase, FaBrain, FaShoppingCart, FaGamepad, FaLayerGroup, FaCalendarCheck,
} from 'react-icons/fa';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './ui/Reveal';
import Frame from './ui/Frame';
import TiltCard from './ui/TiltCard';
import SectionHeading from './ui/SectionHeading';
import SectionDecor from './ui/SectionDecor';
import { sceneObjects } from '../data/decor';

const iconMap: Record<string, React.ElementType> = {
  'web-development': FaGlobe,
  'mobile-app-development': FaMobileAlt,
  'chatbots-ai-agents': FaRobot,
  'social-media-management': FaUsers,
  'video-animation-production': FaVideo,
  'seo-website-optimization': FaSearch,
  'ux-ui-design': FaPalette,
  'database-cloud-infrastructure': FaDatabase,
  'ai-integration-applications': FaBrain,
  'ecommerce-development': FaShoppingCart,
  'game-development': FaGamepad,
  'saas-development': FaLayerGroup,
  'booking-systems': FaCalendarCheck,
};

type ServicesProps = {
  /** /services page: every service listed (no home filter), heading rendered as h1 */
  standalone?: boolean;
};

const Services: React.FC<ServicesProps> = ({ standalone = false }) => {
  // on /services the h1 is the page title, so service names are the next level down
  const CardTitle = standalone ? 'h2' : 'h3';
  const { language, t } = useLanguage();
  const isMobile = useIsMobile();

  const hiddenOnHome = new Set([
    'ux-ui-design',
    'database-cloud-infrastructure',
    'social-media-management',
    'video-animation-production',
  ]);
  const filteredServices = servicesData.filter((service) => standalone || !hiddenOnHome.has(service.slug));

  const label = language === 'el' ? 'Τι κάνουμε' : language === 'fr' ? 'Ce que nous faisons' : 'What we do';

  return (
    <section id="services" className="surface-ink tint-aqua relative overflow-hidden py-16 md:py-32" aria-label={t.services.title}>
      <SectionDecor name={standalone ? 'long' : 'services'} objects={sceneObjects.services} edge={standalone ? undefined : 1} />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 md:mb-16">
          <SectionHeading as={standalone ? 'h1' : 'h2'} index="02" label={label} title={t.services.title} kicker={language === 'el' ? 'για την επιχείρησή σας' : language === 'fr' ? 'pour votre entreprise' : 'for your business'} />
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper-dim md:mt-6 md:text-lg md:leading-relaxed">{t.services.subtitle}</p>
          </Reveal>
        </div>

        {isMobile ? (
          // Phones: one compact tappable list instead of tall cards, same titles, copy and links
          <Reveal>
            <ul className="card-ink divide-y divide-[var(--line)] overflow-hidden">
              {filteredServices.map((service) => {
                const Icon = iconMap[service.slug] ?? FaGlobe;
                return (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="flex items-start gap-3.5 px-4 py-4 transition-colors active:bg-veil/[0.05]"
                    >
                      <span className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-iris-bright to-iris-deep text-white shadow-[0_6px_18px_-8px_rgba(110,86,248,0.7)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[17px] font-semibold leading-snug text-paper">{service.title[language]}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-paper-dim">{service.shortDescription[language]}</span>
                      </span>
                      <ArrowUpRight className="mt-1 h-4 w-4 flex-shrink-0 text-paper-muted" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, i) => {
            const Icon = iconMap[service.slug] ?? FaGlobe;
            return (
              <Reveal key={service.slug} delay={(i % 3) * 0.08}>
                <TiltCard max={6} className="h-full">
                  <Link
                    to={`/services/${service.slug}`}
                    className="card-ink group flex h-full flex-col p-7"
                    style={{ transform: 'translateZ(0)' }}
                  >
                    <div className="mb-8 flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--line)] bg-veil/[0.02] text-iris-bright transition-all duration-500 group-hover:border-iris/40 group-hover:bg-iris/10 group-hover:text-paper">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="eyebrow-num text-paper-muted">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <CardTitle className="font-display text-2xl font-semibold leading-tight text-paper">
                      {service.title[language]}
                    </CardTitle>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-paper-dim">
                      {service.shortDescription[language]}
                    </p>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-paper-dim transition-colors group-hover:text-iris-bright">
                      {t.services.more}
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
        )}

        {standalone && (
          <div className="mt-20 md:mt-28">
            <h2 className="font-display text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight text-paper">{t.services.choose.title}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper-dim md:text-lg">{t.services.choose.intro}</p>
            <ul className="mt-8 space-y-4">
              {t.services.choose.items.map((item) => (
                <li key={item.slug}>
                  <Frame className="grid gap-2 rounded-2xl border border-[var(--line)] bg-ink-800 p-5 md:grid-cols-2 md:gap-10 md:p-6">
                    <h3 className="font-display text-lg font-semibold leading-snug text-paper">{item.need}</h3>
                    <div>
                      <Link to={`/services/${item.slug}`} className="font-medium text-iris-bright underline-offset-4 hover:underline">
                        {servicesData.find((s) => s.slug === item.slug)?.title[language]}
                      </Link>
                      <p className="mt-1 text-[15px] leading-relaxed text-paper-dim">{item.text}</p>
                    </div>
                  </Frame>
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-paper">{t.services.choose.ctaTitle}</h2>
                <p className="mt-2 max-w-xl text-paper-dim">{t.services.choose.ctaText}</p>
              </div>
              <Link to="/contact" className="btn-accent group flex-shrink-0 px-7 py-4 text-base">
                <span>{t.hero.cta}</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;
