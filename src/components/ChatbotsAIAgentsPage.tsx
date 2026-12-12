import { useLanguage } from '../hooks/useLanguage';
import chatbotImg from '../assets/chatbot.webp';
import aiImg from '../assets/AI.webp';
import Reveal from './ui/Reveal';
import { ServicePage, Hero, HeroImage, Section, IndexList, Chips, Checklist, FinalCta } from './service/Kit';

export default function ChatbotsAIAgentsPage() {
  const { t } = useLanguage();
  const p = t.services.pages.chatbotsAIAgents;

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.chatbotsAIAgents}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#uses', label: p.advantages.title }}
        visual={<HeroImage src={chatbotImg} alt={p.hero.title} caption="Webchat · WhatsApp · Messenger" />}
      />

      <Section id="uses" index={1} title={p.advantages.title}>
        <IndexList items={p.advantages.items} />
      </Section>

      <Section index={2} title={p.future.title} intro={p.future.description}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <Checklist items={p.future.items} className="sm:grid-cols-1" />
          <Reveal className="overflow-hidden rounded-2xl border border-[var(--line)]">
            <img src={aiImg} alt={p.future.title} className="aspect-[4/3] w-full object-cover" loading="lazy" decoding="async" />
          </Reveal>
        </div>
      </Section>

      <Section index={3} title={p.technologies.title} intro={p.technologies.subtitle}>
        <Chips names={p.technologies.items.map((i) => i.name)} />
      </Section>

      <Section index={4} title={p.collaboration.title} intro={p.collaboration.description}>
        <Checklist items={p.collaboration.items} />
      </Section>

      <FinalCta title={p.collaboration.title} button={p.collaboration.cta} />
    </ServicePage>
  );
}
