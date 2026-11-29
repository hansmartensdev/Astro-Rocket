/**
 * Enabled locales — the single source of truth for routing, the language
 * switcher, hreflang, the sitemap and Astro's `i18n` config.
 *
 * Plain JS (not TS) so astro.config.mjs can import it too.
 *
 * To add a language, list it here. Routes, the language switcher, hreflang,
 * search and content `locale` values all follow from this list. Translate it by
 * adding src/i18n/translations/<locale>.ts: built-in UI strings ship for en, es
 * and fr, and anything untranslated falls back to the default locale.
 * `npm create velocity-astro@latest -- --i18n` sets up es and fr for you.
 */

import { aurora } from '../config/aurora.config.mjs';

/**
 * Astro Rocket: one language per site, set by `language` in
 * src/config/aurora.config.mjs. To run several languages at once, replace
 * these two lines with a list such as ['en', 'nl'] and a default.
 */

/** @type {'en' | 'es' | 'fr' | 'nl'} */
export const defaultLocale = aurora.language;

/** @type {readonly ('en' | 'es' | 'fr' | 'nl')[]} */
export const locales = /** @type {const} */ ([aurora.language]);
