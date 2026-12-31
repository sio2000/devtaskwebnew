// Which pages use the light theme (tokens in src/index.css, .theme-light): all but the admin panel.
/** path without the language prefix, e.g. "/services" */
export const isLightPage = (path: string) => !/^\/admin(\/|$)/.test(path);

export const THEME_COLOR = { light: '#F3F1FD', dark: '#08080B' };

export const applyTheme = (path: string) => {
  const light = isLightPage(path);
  document.documentElement.classList.toggle('theme-light', light);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[light ? 'light' : 'dark']);
};
