import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';
import { useIsMobile } from '../hooks/useIsMobile';
import WordReveal from './ui/WordReveal';
import Marquee from './ui/Marquee';
import MagneticButton from './ui/MagneticButton';
import SectionDecor from './ui/SectionDecor';
import HeroVisual, { type HeroFocus } from './ui/HeroVisual';
import heroMobile from '../assets/hero-mobile-light.webp';

const SLIDE_INTERVAL = 6500;

const Hero: React.FC = () => {
  const { language, t } = useLanguage();
  const isMobile = useIsMobile();
  const isCompact = useIsMobile(1024);
  const [current, setCurrent] = useState(0);
  // The first slide paints at once (it is the LCP element); only later slides animate in
  const [rotated, setRotated] = useState(false);
  useEffect(() => { if (current !== 0) setRotated(true); }, [current]);
  const raw = t.hero.slides;

  // Second button follows the slide (by original index): 1=mobile shows the apps, the rest the work.
  // The first one never changes: it is the free quote.
  const showWork = { label: t.hero.websiteSamples, target: 'portfolio' };
  const ctaByIndex: Record<number, { label: string; target: string }> = {
    1: { label: 'iOS & Android', target: 'getfit-app-showcase' },
  };
  // Display order requested: team first, then mobile, then websites
  const displayOrder = raw.length >= 3 ? [2, 1, 0] : raw.map((_, i: number) => i);
  const focusByIndex: HeroFocus[] = ['web', 'mobile', 'team'];
  const slides = displayOrder.map((idx) => ({
    ...raw[idx],
    focus: focusByIndex[idx] ?? 'team',
    cta: ctaByIndex[idx] ?? showWork,
  }));

  useEffect(() => {
    const id = setInterval(() => setCurrent((p) => (p + 1) % slides.length), SLIDE_INTERVAL);
    return () => clearInterval(id);
  }, [slides.length]);

  const scrollToSection = useCallback((sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const secondary = slides[current].cta;

  const marqueeByLang: Record<string, string[]> = {
    el: ['Ιστοσελίδες', 'Mobile Εφαρμογές', 'Αυτοματισμοί', 'SEO', 'AI', 'E-shop', 'Android & iOS', 'Web Apps', 'UX/UI Design', 'Chatbots'],
    en: ['Websites', 'Mobile Apps', 'Automation', 'SEO', 'AI', 'E-shop', 'Android & iOS', 'Web Apps', 'UX/UI Design', 'Chatbots'],
    fr: ['Sites Web', 'Applications Mobiles', 'Automatisation', 'SEO', 'IA', 'E-shop', 'Android & iOS', 'Web Apps', 'Design UX/UI', 'Chatbots'],
  };
  const marqueeItems = marqueeByLang[language] ?? marqueeByLang.en;

  return (
    <section
      id="hero"
      className="surface-ink relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Ambient light */}
      {!isMobile ? (
        <SectionDecor name="hero" />
      ) : (
        // Phones: a wall of our own projects, one light image, lit in the brand colours
        <div className="hero-wall pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img src={heroMobile} alt="" width={720} height={1440} decoding="async" className="hero-wall-img" />
          <div className="hero-wall-light absolute inset-0" />
        </div>
      )}
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-[0.55]" aria-hidden="true" />
      {/* Bottom vignette to seat the marquee */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64"
        aria-hidden="true"
        style={{ background: 'linear-gradient(to top, var(--ink), transparent)' }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-10 px-5 pt-28 pb-10 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:pt-32">
        <div className={isMobile ? 'relative isolate' : undefined}>
        {/* Phones: darkens the wall only behind the text, wherever the text sits */}
        {isMobile && <div className="hero-wall-scrim pointer-events-none absolute -z-10" aria-hidden="true" />}
        {/* Headline: rotates per slide */}
        <div className="min-h-[13.5rem] max-w-5xl sm:min-h-[14.5rem] lg:min-h-[17rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h1
              key={current}
              className="display-hero text-paper text-[clamp(1.75rem,8.6vw,2.2rem)] min-[490px]:text-[clamp(2.2rem,7.2vw,6rem)] lg:text-[clamp(3rem,4.7vw,4.9rem)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
            >
              <WordReveal text={slides[current].title} triggerKey={current} animate={rotated || current !== 0} />
            </motion.h1>
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={`sub-${current}`}
              className="mt-7 max-w-2xl text-lg leading-relaxed text-paper-dim sm:text-xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.25 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              {slides[current].subtitle}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* CTAs + rotating badge */}
        <div className="mt-6 flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <MagneticButton>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-accent group px-8 py-4 text-base"
              >
                <span>{t.hero.cta}</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </MagneticButton>
            <MagneticButton strength={0.25}>
              <button
                onClick={() => scrollToSection(secondary.target)}
                className="btn-ghost group px-7 py-4 text-base"
              >
                <span>{secondary.label}</span>
              </button>
            </MagneticButton>
          </div>

        </div>

        {/* Slide progress */}
        <div className="mt-10 flex items-center gap-4">
          <span className="eyebrow-num text-paper-muted">
            {String(current + 1).padStart(2, '0')} <span className="opacity-80">/ {String(slides.length).padStart(2, '0')}</span>
          </span>
          <div className="flex flex-1 max-w-[220px] gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Slide ${i + 1}`}
                aria-current={i === current}
                className="group flex h-8 flex-1 items-center"
              >
                <span className="relative block h-1 w-full overflow-hidden rounded-full bg-veil/[0.12]">
                  {i === current && (
                    <motion.span
                      key={`bar-${current}`}
                      className="absolute inset-0 origin-left rounded-full bg-paper"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SLIDE_INTERVAL / 1000, ease: 'linear' }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
        </div>

        {!isCompact && <HeroVisual focus={slides[current].focus} />}
      </div>

      {/* Bottom marquee band */}
      <div className="relative z-10 border-t border-[var(--line)] py-5">
        <Marquee duration={38}>
          {marqueeItems.map((item, i) => (
            <span key={i} className="flex items-center whitespace-nowrap px-6 text-sm font-medium uppercase tracking-[0.14em] text-paper">
              {item}
              <span className="ml-6 h-1.5 w-1.5 rounded-full bg-iris" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Hero;
