import { useLanguage } from '../hooks/useLanguage';
import databaseImg from '../assets/database.webp';
import { ServicePage, Hero, HeroImage, Section, Tiles, Steps, Checklist, Chips, FinalCta } from './service/Kit';

const stack = ['PostgreSQL', 'Supabase', 'Neon', 'Prisma', 'Netlify', 'Vercel'];

export default function DatabaseCloudInfrastructurePage() {
  const { t } = useLanguage();
  const p = t.services.pages.databaseCloudInfrastructure;

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.databaseCloudInfrastructure}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#services-list', label: p.hero.learnMore }}
        visual={<HeroImage src={databaseImg} alt={p.hero.title} caption="PostgreSQL · Supabase · Neon" />}
      />

      <Section id="services-list" index={1} title={p.services.title} intro={p.services.description}>
        <Tiles items={p.services.items} cols={3} />
      </Section>

      <Section index={2} title={p.workflow.title} intro={p.workflow.description}>
        <Steps items={p.workflow.items} />
      </Section>

      <Section index={3} title={p.whoWeServe.title}>
        <Tiles items={p.whoWeServe.items} cols={3} />
      </Section>

      <Section index={4} title={p.whyUs.title}>
        <Checklist items={p.whyUs.items} />
        <div className="mt-12">
          <Chips names={stack} />
        </div>
      </Section>

      <FinalCta title={p.finalCta.title} button={p.finalCta.button} extra={{ to: '/', label: p.finalCta.backHome }} />
    </ServicePage>
  );
}
