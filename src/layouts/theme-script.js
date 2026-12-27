// Runs before render to prevent a flash of the wrong theme.
// A theme the visitor chose with the toggle wins. Otherwise the site's default
// applies: data-default-theme on <html>, from defaultTheme in site.config.ts
// ('system' follows the operating system, 'light' or 'dark' fixes it).
// Storage can throw when site data is blocked; the default still applies.
(function () {
  const root = document.documentElement;
  let stored = null;
  try {
    stored = localStorage.getItem('theme');
  } catch {
    /* site data blocked */
  }
  const fallback = root.dataset.defaultTheme || 'system';
  const dark =
    stored === 'dark' ||
    (stored !== 'light' &&
      (fallback === 'dark' || (fallback === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)));
  root.classList.toggle('dark', dark);
  // A colour the visitor chose with the header's palette button
  // (site/ColorToggle.astro) wins over the site's own (data-color, from
  // aurora.config.mjs → color). Only the theme's three colours are read.
  try {
    const colour = localStorage.getItem('color');
    if (colour === 'violet' || colour === 'blue' || colour === 'emerald') root.dataset.color = colour;
  } catch {
    /* site data blocked */
  }
  // As in Astro Rocket 2.7: the parts below the hero that will move in are
  // hidden from the first paint, so none of them is drawn in place and then
  // pulled down to rise (fx/Motion.astro shows them again; without Motion's
  // styles the class does nothing).
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('rv-wait');

  // Arriving from another page of this site: the header is already there, so
  // it doesn't drop in again (fx/Motion.astro). Read from the referrer, so
  // nothing is stored.
  try {
    if (document.referrer && new URL(document.referrer).origin === location.origin) root.classList.add('nav-within');
  } catch {
    /* an unreadable referrer: the header drops in */
  }
})();
