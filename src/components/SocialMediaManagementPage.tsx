import { useLanguage } from '../hooks/useLanguage';
import logosPromotion1 from '../assets/logos_promotion.webp';
import logosPromotion2 from '../assets/logos_promotion2.webp';
import logosPromotion3 from '../assets/logos_promotion3.webp';
import logosPromotion4 from '../assets/logos_promotion4.webp';
import logosPromotion5 from '../assets/logos_promotion5.webp';
import { ServicePage, Hero, HeroImage, Section, IndexList, Chips, Checklist, Note, MediaGrid, Steps, FinalCta } from './service/Kit';

const platforms = ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'YouTube', 'X (Twitter)', 'Pinterest', 'Snapchat', 'WhatsApp', 'Telegram', 'Discord', 'Twitch'];
const logoImages = [logosPromotion1, logosPromotion2, logosPromotion3, logosPromotion4, logosPromotion5];

export default function SocialMediaManagementPage() {
  const { t } = useLanguage();
  const p = t.services.pages.socialMediaManagement;
  const lt = p.logoTransformations;

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.socialMediaManagement}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#logos', label: p.hero.viewTransformations }}
        visual={<HeroImage src={logosPromotion2} alt={lt.title} caption="Posts · Reels · Stories" />}
      />

      <Section index={1} title={p.services.title}>
        <IndexList items={p.services.items} />
      </Section>

      <Section index={2} title={p.workflow.title}>
        <Steps items={p.workflow.items} />
      </Section>

      <Section id="logos" index={3} title={lt.title} intro={lt.subtitle}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <h3 className="mb-6 font-display text-xl font-semibold text-paper">{lt.whyUsTitle}</h3>
            <Checklist items={lt.whyUsItems} className="sm:grid-cols-1" />
          </div>
          <Note title={lt.promiseTitle}>{lt.promiseDesc}</Note>
        </div>
        <h3 className="mb-8 mt-16 font-display text-xl font-semibold text-paper">{lt.showcaseTitle}</h3>
        <MediaGrid
          label={lt.showcaseTitle}
          zoom
          aspect="aspect-square"
          items={lt.items.map((it, i) => ({ img: logoImages[i % logoImages.length], title: it.title, desc: it.desc }))}
        />
      </Section>

      <Section index={4} title={p.trends.title}>
        <IndexList items={p.trends.items} />
      </Section>

      <Section index={5} title={p.platforms.title}>
        <Chips names={platforms} />
      </Section>

      <FinalCta title={p.finalCta.title} button={p.finalCta.button} />
    </ServicePage>
  );
}
