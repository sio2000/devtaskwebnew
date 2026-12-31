import React from 'react';
import { sceneObjects, type DecorObject } from '../../data/decor';

// Curved top edges, filled with the colour of the section above
const EDGES = [
  'M0 0H1440V22C1200 96 980 100 720 58S220 4 0 70Z',
  'M0 0H1440V84C1120 10 860 20 600 62S160 98 0 26Z',
  'M0 0H1440V30Q720 150 0 30Z',
  'M0 0H1440V14C1080 14 940 96 620 84S200 20 0 40Z',
  'M0 0H1440V76C1260 24 1010 6 760 48S240 108 0 58Z',
];

type SectionDecorProps = {
  /** picks the colour washes and line motif: .decor-<name> in index.css */
  name: string;
  objects?: DecorObject[];
  /** which curve joins it to the section above; none for the first section of a page */
  edge?: number;
};

/**
 * Background scenery of one section. Decorative only: no text, hidden from screen readers.
 * All movement is CSS on the compositor, and scenery off screen is not drawn at all.
 */
const SectionDecor: React.FC<SectionDecorProps> = ({ name, objects = sceneObjects[name] ?? [], edge }) => (
  <div className={`decor decor-${name} pointer-events-none absolute inset-0`} aria-hidden="true">
    <div className="decor-art absolute" />
    {edge !== undefined && (
      <svg className="decor-edge absolute inset-x-0 -top-px h-8 w-full md:h-20" viewBox="0 0 1440 100" preserveAspectRatio="none">
        <path d={EDGES[edge % EDGES.length]} />
      </svg>
    )}
    {objects.map(([src, className, travel], i) => (
      <div key={src} className={`decor-travel absolute ${className}`} style={{ '--travel': `${travel}px` } as React.CSSProperties}>
        <img
          src={src}
          alt=""
          width={440}
          height={440}
          loading="lazy"
          decoding="async"
          className="decor-object h-auto w-full"
          style={{ animationDelay: `${i * -3.4}s` }}
        />
      </div>
    ))}
  </div>
);

export default SectionDecor;
