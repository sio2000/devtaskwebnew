import { FaApple, FaAndroid, FaGlobe } from 'react-icons/fa';
import { Check } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import AppShowcases from './AppShowcases';
import Reveal from './ui/Reveal';
import Frame from './ui/Frame';
import phoneImg from '../assets/phone.webp';
import smartphoneImg from '../assets/smartphone.webp';
import UIBookReadingApp from '../assets/UIBookReadingApp.webp';
import UIcryptowallet from '../assets/UIcryptowallet.webp';
import UIDatingApp from '../assets/UIDatingApp.webp';
import UIrestaurant from '../assets/UIrestaurant.webp';
import UIsamples from '../assets/UIsamples.webp';
import UIsmarthome from '../assets/UIsmarthome.webp';
import UItravellerapp from '../assets/UItravellerapp.webp';
import { ServicePage, Hero, HeroPair, Section, IndexList, Steps, Chips, MediaGrid, FinalCta } from './service/Kit';

const tools = ['React Native', 'Expo', 'Capacitor', 'TypeScript', 'Supabase', 'PostgreSQL', 'App Store Connect', 'Google Play Console'];

export default function MobileAppDevelopmentPage() {
  const { t } = useLanguage();
  const p = t.services.pages.mobileAppDevelopment;

  const appTypes = [
    { Icon: FaApple, card: p.appTypes.cards.ios },
    { Icon: FaAndroid, card: p.appTypes.cards.android },
    { Icon: FaGlobe, card: p.appTypes.cards.pwa },
  ];

  const samples = [
    { img: UIsamples, ...p.uiSamples.apps.finance },
    { img: UIrestaurant, ...p.uiSamples.apps.food },
    { img: UItravellerapp, ...p.uiSamples.apps.travel },
    { img: UIcryptowallet, ...p.uiSamples.apps.crypto },
    { img: UIsmarthome, ...p.uiSamples.apps.smartHome },
    { img: UIDatingApp, ...p.uiSamples.apps.dating },
    { img: UIBookReadingApp, ...p.uiSamples.apps.book },
  ].map((s) => ({ img: s.img, title: s.title, desc: s.description }));

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.mobileAppDevelopment}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#apps', label: p.portfolio.title }}
        visual={<HeroPair a={{ src: phoneImg, alt: p.hero.title }} b={{ src: smartphoneImg, alt: '' }} />}
      />

      <Section id="apps" index={1} title={p.portfolio.title}>
        <AppShowcases compact />
      </Section>

      <Section index={2} title={p.appTypes.title} intro={p.appTypes.description}>
        <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
          {appTypes.map(({ Icon, card }, i) => (
            <Reveal as="li" key={card.title} delay={i * 0.06}>
              <Frame className="rounded-2xl border border-[var(--line)] bg-ink-800 flex h-full flex-col p-6 md:p-8">
                <div className="flex items-center justify-between gap-3">
                  <Icon className="h-7 w-7 text-paper" aria-hidden="true" />
                  <span className="rounded-md border border-[var(--line-strong)] px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-paper-muted">{card.badge}</span>
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold text-paper md:text-2xl">{card.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-paper-dim">{card.description}</p>
                <p className="mt-6 flex items-start gap-2 border-t border-[var(--line)] pt-5 text-sm text-paper">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-signal" aria-hidden="true" />
                  {card.detail}
                </p>
              </Frame>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section index={3} title={p.advantages.title}>
        <IndexList items={p.advantages.items} />
      </Section>

      <Section index={4} title={p.process.title} intro={p.process.description}>
        <Steps items={p.process.steps} />
      </Section>

      <Section index={5} title={p.useCases.title} intro={p.useCases.subtitle}>
        <IndexList items={p.useCases.items} />
      </Section>

      <Section index={6} title={p.uiSamples.title} intro={p.uiSamples.description}>
        <MediaGrid label={p.uiSamples.title} items={samples} zoom aspect="aspect-[4/3]" />
      </Section>

      <Section index={7} title={p.tools.title}>
        <Chips names={tools} />
      </Section>

      <FinalCta title={p.finalCta.title} button={p.finalCta.button} />
    </ServicePage>
  );
}
