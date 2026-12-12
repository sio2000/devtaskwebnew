import { useLanguage } from '../hooks/useLanguage';
import { ServicePage, Hero, HeroImage, Section, IndexList, MediaGrid, Steps, Chips, Checklist, FinalCta } from './service/Kit';

const heroImg = 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=60&fm=webp';

// Game types (mobile, web/HTML5, VR/AR, multiplayer): stock photos as illustrations only, not client projects
const gameTypeImgs = [
  'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=70&fm=webp',
  'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=900&q=70&fm=webp',
  'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=900&q=70&fm=webp',
  'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=900&q=70&fm=webp',
];

const techStack = ['Unity', 'Unreal Engine', 'Godot', 'C#', 'Blender', 'Maya'];

export default function GameDevelopmentPage() {
  const { t } = useLanguage();
  const p = t.services.pages.gameDevelopment;

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.gameDevelopment}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#types', label: p.gameTypes.title }}
        visual={<HeroImage src={heroImg} alt={p.hero.title} caption="Unity · Godot · HTML5" />}
      />

      <Section index={1} title={p.services.title}>
        <IndexList items={p.services.items} />
      </Section>

      <Section id="types" index={2} title={p.gameTypes.title} intro={p.gameTypes.subtitle}>
        <MediaGrid
          label={p.gameTypes.title}
          items={p.gameTypes.items.map((g, i) => ({ img: gameTypeImgs[i % gameTypeImgs.length], title: g.title, desc: g.desc }))}
        />
      </Section>

      <Section index={3} title={p.process.title}>
        <Steps items={p.process.items.map((s) => ({ title: s.step, desc: s.desc }))} />
      </Section>

      <Section index={4} title={p.whyUs.title}>
        <Checklist items={p.whyUs.items} />
      </Section>

      <Section index={5} title={p.technologies.title}>
        <Chips names={techStack} />
      </Section>

      <FinalCta title={p.finalCta.title} subtitle={p.finalCta.subtitle} button={p.finalCta.button} />
    </ServicePage>
  );
}
