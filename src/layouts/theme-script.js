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

  // With the colour switch on (data-color-switch, aurora.config.mjs →
  // colorSwitch), a colour the visitor chose in the footer wins over the
  // site's own. Only the theme's colours are accepted.
  if ('colorSwitch' in root.dataset) {
    try {
      const color = localStorage.getItem('color');
      if (color === 'blue' || color === 'violet' || color === 'emerald') root.dataset.color = color;
    } catch {
      /* site data blocked: the site's colour */
    }
  }

  // Arriving from another page of this site: the header is already there, so
  // it doesn't drop in again (fx/Motion.astro). Read from the referrer, so
  // nothing is stored.
  try {
    if (document.referrer && new URL(document.referrer).origin === location.origin) root.classList.add('nav-within');
  } catch {
    /* an unreadable referrer: the header drops in */
  }
})();
