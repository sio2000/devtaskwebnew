import React from 'react';
import { Check } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useIsMobile } from '../hooks/useIsMobile';
import { Link } from 'react-router-dom';
import { siteProjects, appProjects } from '../data/work';
import Reveal from './ui/Reveal';
import Frame from './ui/Frame';
import SectionHeading from './ui/SectionHeading';
import SectionDecor from './ui/SectionDecor';
import logo from '../assets/logo.webp';

const About: React.FC = () => {
  const { language, t } = useLanguage();
  const isMobile = useIsMobile();

  const stats = [
    { value: String(siteProjects.length + appProjects.length), label: t.about.stats.projects },
    { value: '2022', label: t.about.stats.experience },
    { value: '7/7', label: t.about.stats.support },
  ];

  const label = language === 'el' ? 'Ποιοι είμαστε' : language === 'fr' ? 'Qui sommes-nous' : 'Who we are';

  return (
    <section id="about" className="surface-ink-2 tint-rose relative overflow-hidden py-16 md:py-32">
      <SectionDecor name="about" edge={3} />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 sm:px-8 md:gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        {/* Left — narrative */}
        <div>
          <SectionHeading index="05" label={label} title={t.about.title} />
          <Reveal delay={0.08}>
            <p className="font-editorial mt-4 text-xl italic leading-snug text-iris-gradient md:mt-6 md:text-2xl md:leading-snug">{t.about.subtitle}</p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-paper-dim md:mt-6 md:text-lg md:leading-relaxed">{t.about.description}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <Link to="/about" className="btn-ghost group mt-6 px-6 py-3 text-sm md:mt-8">
              {language === 'el' ? 'Γνωρίστε τον ιδρυτή' : language === 'fr' ? 'Rencontrez le fondateur' : 'Meet the founder'}
            </Link>
          </Reveal>

          {!isMobile && (<>
          <Reveal delay={0.2}>
            <h3 className="mt-12 mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-paper-muted">{t.about.experience}</h3>
          </Reveal>
          <ul className="space-y-3">
            {t.about.experienceItems.map((item: string, i: number) => (
              <Reveal as="li" key={i} delay={0.24 + i * 0.06}>
                <Frame className="flex items-center gap-4 rounded-2xl border border-[var(--line)] bg-ink-700 px-5 py-4">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-iris/40 bg-iris/10 text-iris-bright">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-base font-medium text-paper">{item}</span>
                </Frame>
              </Reveal>
            ))}
          </ul>
          </>)}
        </div>

        {isMobile ? (
          // Phones: brand + stats in one short card, specialties as wrapping chips
          <div className="space-y-7">
            <Reveal>
              <div className="card-ink p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                    <img src={logo} alt="DevTaskHub" className="h-full w-full object-contain" loading="lazy" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold leading-tight text-paper">DevTaskHub</p>
                    <p className="text-xs text-paper-muted">Full-Stack Studio · Thessaloniki</p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 divide-x divide-[var(--line)] border-t border-[var(--line)] pt-5 text-center">
                  {stats.map((s) => (
                    <div key={s.label} className="px-1">
                      <p className="font-display text-3xl font-bold leading-none tabular-nums text-iris-gradient">{s.value}</p>
                      <p className="mt-2 text-xs font-medium leading-snug text-paper-dim">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper-muted">{t.about.experience}</h3>
              <ul className="flex flex-wrap gap-2">
                {t.about.experienceItems.map((item: string) => (
                  <li key={item} className="inline-flex items-center gap-1.5 frame rounded-full border border-iris/30 bg-iris/[0.08] px-3 py-1.5 text-sm font-medium text-paper">
                    <Check className="h-3.5 w-3.5 flex-shrink-0 text-iris-bright" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        ) : (
        /* Right — brand + stats plate */
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <div className="card-ink overflow-hidden p-8">
              <div className="flex items-center gap-4 border-b border-[var(--line)] pb-6">
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white p-2">
                  <img src={logo} alt="DevTaskHub" className="h-full w-full object-contain" loading="lazy" />
                </span>
                <div>
                  <p className="font-display text-2xl font-bold text-paper">DevTaskHub</p>
                  <p className="text-sm text-paper-muted">Full-Stack Studio · Thessaloniki</p>
                </div>
              </div>

              <div className="mt-2 divide-y divide-[var(--line)]">
                {stats.map((s) => (
                  <div key={s.label} className="flex items-center justify-between gap-4 py-6">
                    <span className="font-display text-5xl font-bold tabular-nums text-iris-gradient">{s.value}</span>
                    <span className="max-w-[48%] text-right text-sm font-medium leading-snug text-paper-dim">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        )}
      </div>
    </section>
  );
};

export default About;
