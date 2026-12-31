import React, { useEffect, useState } from 'react';
import { Rich, Sections, FaqList, RelatedCards } from './Rich';
import SectionDecor from '../ui/SectionDecor';
import { guideObjects } from '../../data/decor';
import { pageLabels } from '../../data/pages/labels';
import type { ServiceGuide } from '../../data/pages/types';

const modules = import.meta.glob<{ default: ServiceGuide }>('../../data/pages/services/*.ts');

/** In-depth part of a service page, in Greek only: who it is for, what is delivered, how it works, FAQ, links. */
const ServiceGuideSection: React.FC<{ slug: string }> = ({ slug }) => {
  const [guide, setGuide] = useState<ServiceGuide | null>(null);

  useEffect(() => {
    let alive = true;
    setGuide(null);
    modules[`../../data/pages/services/${slug}.ts`]?.().then((m) => alive && setGuide(m.default));
    return () => {
      alive = false;
    };
  }, [slug]);

  if (!guide) return null;

  return (
    <section lang="el" aria-labelledby={`guide-${slug}`} className="surface-ink tint-orchid relative overflow-hidden">
      <SectionDecor name="long" edge={0} objects={guideObjects} />
      <div className="relative mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-28">
        <p className="flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-paper-muted">
          <span className="h-px w-8 bg-[var(--line-strong)]" aria-hidden="true" />
          {guide.eyebrow}
        </p>
        <h2 id={`guide-${slug}`} className="display-hero mt-6 text-[clamp(2rem,4.6vw,3.4rem)] text-paper">
          {guide.title}
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-paper-dim md:text-xl">
          <Rich text={guide.lead} />
        </p>
        <div className="mt-14">
          <Sections sections={guide.sections} />
        </div>
        <FaqList items={guide.faq} title={pageLabels.el.faq} />
        <RelatedCards items={guide.related} title={pageLabels.el.related} />
      </div>
    </section>
  );
};

export default ServiceGuideSection;
