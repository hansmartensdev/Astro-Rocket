/**
 * The mark in the logo badge and the favicon (site/Monogram.astro,
 * integrations/favicon.mjs).
 *
 * While the site still has the theme's own name, the badge shows a rocket
 * (Lucide's `rocket`). As soon as `name` in site.config.ts is your own, it
 * shows the first letter of your name instead. Plain JavaScript, so the
 * favicon integration can read it too.
 */

/** The theme's own name, as in site.config.ts when you start. */
export const THEME_NAME = 'Astro Rocket';

/** True while the site's name is still the theme's. */
export function showsRocket(name) {
  return name.trim() === THEME_NAME;
}
