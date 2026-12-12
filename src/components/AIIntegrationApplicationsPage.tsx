import { useLanguage } from '../hooks/useLanguage';
import aiImg from '../assets/AI.webp';
import { ServicePage, Hero, HeroImage, Section, IndexList, Tiles, Steps, Chips, FinalCta } from './service/Kit';

// Names only, one row per tab label in the copy (same order)
const techGroups = [
  ['TensorFlow', 'PyTorch', 'OpenAI', 'LangChain'],
  ['Python', 'Flask', 'Django', 'Databases'],
  ['REST', 'GraphQL'],
];

export default function AIIntegrationApplicationsPage() {
  const { t } = useLanguage();
  const p = t.services.pages.aiIntegrationApplications;

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.aiIntegrationApplications}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#use-cases', label: p.useCases.title }}
        visual={<HeroImage src={aiImg} alt={p.hero.title} caption="GPT · NLP · Automation" />}
      />

      <Section index={1} title={p.services.title}>
        <IndexList items={p.services.items} />
      </Section>

      <Section id="use-cases" index={2} title={p.useCases.title} intro={p.useCases.subtitle}>
        <Tiles items={p.useCases.items.map((u) => ({ title: u.title, desc: u.desc, meta: `${p.useCases.techLabel} ${u.tech}` }))} cols={4} />
      </Section>

      <Section index={3} title={p.workflow.title}>
        <Steps items={p.workflow.items} />
      </Section>

      <Section index={4} title={p.technologies.title}>
        <Chips groups={p.technologies.tabs.map((tab, i) => ({ label: tab.label, names: techGroups[i] ?? [] }))} />
      </Section>

      <FinalCta title={p.finalCta.title} button={p.finalCta.button} />
    </ServicePage>
  );
}
