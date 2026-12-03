// Home sections below the hero load as separate chunks, so a target may not exist yet when a
// link or a #hash asks for it. Retry for a short while instead of failing silently.
export function scrollToId(id: string, behavior: ScrollBehavior = 'smooth', timeoutMs = 4000) {
  const start = performance.now();
  const tick = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior });
      return;
    }
    if (performance.now() - start < timeoutMs) window.setTimeout(tick, 80);
  };
  tick();
}
