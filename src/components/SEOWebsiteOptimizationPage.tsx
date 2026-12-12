import { useLanguage } from '../hooks/useLanguage';
import { ServicePage, Hero, Section, IndexList, Tiles, Steps, FinalCta } from './service/Kit';

/** Right column of the hero: what the work looks at, as a plain checklist card (no invented numbers). */
const AuditCard: React.FC<{ items: readonly { title: string }[] }> = ({ items }) => (
  <div className="rounded-[1.75rem] border border-[var(--line-strong)] bg-ink-800 p-7 shadow-[0_40px_90px_-45px_rgba(110,86,248,0.55)]">
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">SEO audit</p>
    <ul className="mt-6 divide-y divide-[var(--line)]">
      {items.map((it, i) => (
        <li key={it.title} className="flex items-center justify-between gap-4 py-4">
          <span className="text-paper">{it.title}</span>
          <span className="font-mono text-xs text-iris-bright">{String(i + 1).padStart(2, '0')}</span>
        </li>
      ))}
    </ul>
    <p className="mt-6 text-sm text-paper-muted">Google Search Console · Google Analytics · PageSpeed</p>
  </div>
);

export default function SEOWebsiteOptimizationPage() {
  const { t } = useLanguage();
  const p = t.services.pages.seoWebsiteOptimization;

  return (
    <ServicePage>
      <Hero
        eyebrow={t.footer.services.seoWebsiteOptimization}
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        primary={{ to: '/contact', label: p.hero.cta }}
        secondary={{ href: '#measure', label: p.measure.title }}
        visual={<AuditCard items={p.measure.items} />}
      />

      <Section index={1} title={p.services.title}>
        <IndexList items={p.services.items} />
      </Section>

      <Section id="measure" index={2} title={p.measure.title} intro={p.measure.subtitle}>
        <Tiles items={p.measure.items} cols={4} />
      </Section>

      <Section index={3} title={p.reporting.title}>
        <IndexList items={p.reporting.items} />
      </Section>

      <Section index={4} title={p.workflow.title}>
        <Steps items={p.workflow.items} />
      </Section>

      <FinalCta title={p.finalCta.title} button={p.finalCta.button} />
    </ServicePage>
  );
}
