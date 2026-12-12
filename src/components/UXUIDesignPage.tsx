import { useLanguage } from '../hooks/useLanguage';
import uiImg from '../assets/UI.webp';
import UIBookReadingApp from '../assets/UIBookReadingApp.webp';
import UIcryptowallet from '../assets/UIcryptowallet.webp';
import UIDatingApp from '../assets/UIDatingApp.webp';
import UIrestaurant from '../assets/UIrestaurant.webp';
import UIsamples from '../assets/UIsamples.webp';
import UIsmarthome from '../assets/UIsmarthome.webp';
import UItravellerapp from '../assets/UItravellerapp.webp';
import { ServicePage, Hero, HeroImage, Section, IndexList, Steps, MediaGrid, FinalCta } from './service/Kit';

// Same order as samples.apps in the copy
const sampleImages = [UIsamples, UIrestaurant, UItravellerapp, UIcryptowallet, UIsmarthome, UIDatingApp, UIBookReadingApp];

export default function UXUIDesignPage() {
  const { t } = useLanguage();
  const p = t.services.pages.uxUIDesign;

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.uxUIDesign}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#samples', label: p.hero.viewSamples }}
        visual={<HeroImage src={uiImg} alt={p.hero.title} caption="Figma · Prototypes · Design systems" />}
      />

      <Section index={1} title={p.services.title} intro={p.services.description}>
        <IndexList items={p.services.items} />
      </Section>

      <Section index={2} title={p.methodology.title}>
        <Steps items={p.methodology.items} />
      </Section>

      <Section id="samples" index={3} title={p.samples.title} intro={p.samples.description}>
        <MediaGrid
          label={p.samples.title}
          zoom
          aspect="aspect-[4/3]"
          items={p.samples.apps.map((a, i) => ({ img: sampleImages[i % sampleImages.length], title: a.title, desc: a.desc }))}
        />
      </Section>

      <FinalCta title={p.finalCta.title} button={p.finalCta.button} />
    </ServicePage>
  );
}
