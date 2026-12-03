import React, { useEffect, useRef, useState } from 'react';

/**
 * Mounts its children only when the placeholder comes near the viewport. Used for heavy parts
 * far below the fold (service guide, footer) so the first render of a page stays short.
 * The same text is already in the static HTML for crawlers (scripts/prerender-meta.mjs).
 */
const LazyMount: React.FC<{ children: React.ReactNode; minHeight?: string }> = ({ children, minHeight = '40vh' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || show) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '800px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [show]);

  return show ? <>{children}</> : <div ref={ref} style={{ minHeight }} aria-hidden="true" />;
};

export default LazyMount;
