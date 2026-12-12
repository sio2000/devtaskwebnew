import { useLanguage } from '../hooks/useLanguage';
import { siteProjects } from '../data/work';
import eshopImg from '../assets/e-shop.webp';
import { ServicePage, Hero, HeroImage, Section, IndexList, Tiles, Chips, MediaGrid, FinalCta } from './service/Kit';

// Names only, one row per tab label in the copy (same order)
const techGroups = [
  ['WooCommerce', 'Shopify', 'Magento', 'Laravel', 'Next.js'],
  ['Stripe', 'PayPal', 'Viva Wallet', 'Skroutz Analytics'],
  ['REST APIs', 'GraphQL', 'Headless CMS'],
];

export default function EcommerceDevelopmentPage() {
  const { language, t } = useLanguage();
  const p = t.services.pages.ecommerceDevelopment;
  const live = siteProjects.filter((s) => s.commerce);

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.ecommerceDevelopment}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#live', label: p.portfolio.title }}
        visual={<HeroImage src={eshopImg} alt={p.hero.title} caption="Viva · Stripe · PayPal" />}
      />

      <Section index={1} title={p.offers.title}>
        <IndexList items={p.offers.items} />
      </Section>

      <Section id="live" index={2} title={p.portfolio.title}>
        <MediaGrid
          label={p.portfolio.title}
          feature={live.length > 2}
          items={live.map((s) => ({ img: s.image, title: s.title[language], desc: s.description[language], href: s.url }))}
        />
      </Section>

      <Section index={3} title={p.uxFocus.title}>
        <Tiles items={p.uxFocus.items} cols={4} />
      </Section>

      <Section index={4} title={p.useCases.title}>
        <IndexList items={p.useCases.items} />
      </Section>

      <Section index={5} title={p.technologies.title}>
        <Chips groups={p.technologies.tabs.map((tab, i) => ({ label: tab.label, names: techGroups[i] ?? [] }))} />
      </Section>

      <FinalCta title={p.finalCta.title} button={p.finalCta.button} />
    </ServicePage>
  );
}
