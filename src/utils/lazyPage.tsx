import { lazy, useState, type ComponentType } from 'react';

/**
 * React.lazy plus preload(). A page that was preloaded renders at once, without passing through
 * Suspense: main.tsx preloads the current route before mounting, so the static page is replaced
 * by the finished one and never by an empty screen.
 */
export function lazyPage<P extends object>(loader: () => Promise<{ default: ComponentType<P> }>) {
  let loaded: ComponentType<P> | undefined;
  const load = () => loader().then((m) => {
    loaded = m.default;
    return m;
  });
  const Lazy = lazy(load) as unknown as ComponentType<P>;
  // the choice is fixed at mount: switching from Lazy to loaded later would remount the page
  const Page = (props: P) => {
    const [Component] = useState<ComponentType<P>>(() => loaded ?? Lazy);
    return <Component {...props} />;
  };
  return Object.assign(Page, { preload: load });
}
