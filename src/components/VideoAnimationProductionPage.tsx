import { useLanguage } from '../hooks/useLanguage';
import videoImg from '../assets/video.webp';
import video2Img from '../assets/video2.webp';
import video3Img from '../assets/video3.webp';
import video4Img from '../assets/video4.webp';
import { ServicePage, Hero, HeroImage, Section, Tiles, MediaGrid, Steps, Checklist, FinalCta, PHONE } from './service/Kit';

const typeImages = [videoImg, video2Img, video3Img, video4Img];

export default function VideoAnimationProductionPage() {
  const { t } = useLanguage();
  const p = t.services.pages.videoAnimationProduction;

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.videoAnimationProduction}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#types', label: p.hero.viewExamples }}
        visual={<HeroImage src={video2Img} alt={p.hero.title} caption="Reels · Promo · 2D/3D" />}
      />

      <Section index={1} title={p.offers.title}>
        <Tiles items={p.offers.items} cols={4} />
      </Section>

      <Section id="types" index={2} title={p.videoTypes.title} intro={p.videoTypes.subtitle}>
        <MediaGrid
          label={p.videoTypes.title}
          feature
          items={p.videoTypes.items.map((v, i) => ({ img: typeImages[i % typeImages.length], title: v.title, desc: v.desc }))}
        />
      </Section>

      <Section index={3} title={p.process.title}>
        <Steps items={p.process.items} />
      </Section>

      <Section index={4} title={p.whyUs.title}>
        <Checklist items={p.whyUs.items} />
      </Section>

      <FinalCta title={p.finalCta.title} button={p.finalCta.button} extra={{ href: PHONE.href, label: p.finalCta.callUs }} />
    </ServicePage>
  );
}
