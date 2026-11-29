/**
 * Enabled locales — the single source of truth for routing, the language
 * switcher, hreflang, the sitemap and Astro's `i18n` config.
 *
 * Plain JS (not TS) so astro.config.mjs can import it too.
 *
 * Astro Rocket: one language per site, `language` in
 * src/config/rocket.config.mjs ('en', 'fr', 'es' or 'nl'). The words are in
 * src/i18n/translations/<language>.ts. For several languages at once, list
 * them here instead (Velocity's multilingual routing) and give each its
 * translations file.
 */
import { rocket } from '../config/rocket.config.mjs';

/** @type {'en' | 'fr' | 'es' | 'nl'} */
export const defaultLocale = rocket.language;

/** @type {readonly ('en' | 'fr' | 'es' | 'nl')[]} */
export const locales = /** @type {const} */ ([rocket.language]);

/** Every language the theme has words for; content may be in any of them. */
export const languages = /** @type {const} */ (['en', 'fr', 'es', 'nl']);
