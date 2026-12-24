import { Check } from 'lucide-react';
import codeImg from '../assets/code.webp';
import { useLanguage } from '../hooks/useLanguage';
import { siteProjects } from '../data/work';
import { ServicePage, Hero, HeroImage, Section, IndexList, MediaGrid, Steps, Chips, Statement, Mark, Facts, FinalCta } from './service/Kit';

const techStack = ['React', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS', 'Figma', 'Netlify', 'Vercel'];

// Same facts as the home About block: founded 2022, contact 7 days a week. The middle one is a
// commitment, not a number, so it shows a check mark.
const glanceValues = ['2022', <Check key="c" className="h-11 w-11 text-signal md:h-12 md:w-12" aria-hidden="true" />, '7/7'];

const finalCta = {
  el: { title: 'Έχετε μια ιδέα για ιστοσελίδα; Ας τη στήσουμε μαζί.', button: 'Ζητήστε προσφορά' },
  en: { title: 'Have an idea for a website? Let’s build it together.', button: 'Request a quote' },
  fr: { title: 'Une idée de site web ? Construisons-la ensemble.', button: 'Demander un devis' },
} as const;

export default function WebDevelopmentPage() {
  const { language, t } = useLanguage();
  const p = t.services.pages.webDevelopment;
  const and = { el: 'και', en: 'and', fr: 'et' }[language];

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.webDevelopment}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.buttons.startProject }}
        secondary={{ href: '#showcase-section', label: p.buttons.viewSamples }}
        visual={<HeroImage src={codeImg} alt={p.whyUs.title} caption="React · Next.js · TypeScript" />}
      />

      <Section index={1} title={p.whyUs.title} intro={p.whyUs.description}>
        <Statement>
          {p.whyUs.fromTo} <Mark>{p.whyUs.support}</Mark>, <Mark>{p.whyUs.transparency}</Mark> {and} <Mark>{p.whyUs.quality}</Mark>.
        </Statement>
        <div className="mt-12">
          <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-paper-muted">{p.stats.title}</h3>
          <Facts items={p.stats.items.map((s, i) => ({ value: glanceValues[i], label: s.label }))} />
        </div>
      </Section>

      <Section index={2} title={p.features.title}>
        <IndexList items={p.features.items} />
      </Section>

      <Section id="showcase-section" index={3} title={p.samples.title}>
        <MediaGrid
          label={p.samples.title}
          feature
          items={siteProjects.map((s) => ({ img: s.image, imgSmall: s.imageSmall, title: s.title[language], desc: s.description[language], href: s.url }))}
        />
      </Section>

      <Section index={4} title={p.process.title} intro={p.process.description}>
        <Steps items={p.process.steps} />
      </Section>

      <Section index={5} title={p.technologies.title}>
        <Chips names={techStack} />
      </Section>

      <FinalCta title={finalCta[language].title} button={finalCta[language].button} />
    </ServicePage>
  );
}
