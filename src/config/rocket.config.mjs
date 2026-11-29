/**
 * Astro Rocket: the theme's own settings.
 *
 * Plain JavaScript (like src/i18n/locales.mjs), because astro.config.mjs reads
 * it while the site builds: the fonts it registers depend on `font`.
 *
 * Your name, email and links are in site.config.ts; the menu is in
 * nav.config.ts.
 */

/** The four font pairs. Each names a heading font, a text font and the font
 *  of the accent words (the italic word in a heading). */
export const fontPairs = /** @type {const} */ (['studio', 'editorial', 'grotesk', 'geometric']);

/** The eight colour themes, in the order of the swatches in the header. */
export const colors = /** @type {const} */ (['blue', 'sky', 'cyan', 'teal', 'emerald', 'indigo', 'violet', 'purple']);

/**
 * @type {{
 *   font: typeof fontPairs[number],
 *   color: typeof colors[number],
 *   colorSwitch: boolean,
 * }}
 */
export const rocket = {
  /**
   * The fonts of the whole site:
   *   'studio'     Inter Tight, with Instrument Serif for the accent words
   *   'editorial'  Fraunces for headings and accents, Inter Tight for text
   *   'grotesk'    Space Grotesk for headings, Geist for text
   *   'geometric'  Outfit for headings, Manrope for text
   * Only the chosen pair is built into the site, served from the site itself.
   */
  font: 'studio',

  /**
   * The colour theme: 'blue', 'sky', 'cyan', 'teal', 'emerald', 'indigo',
   * 'violet' or 'purple'. With colorSwitch on, it's the colour visitors see
   * until they pick another in the header.
   */
  color: 'blue',

  /**
   * The colour swatches in the header. Visitors pick a colour and the whole
   * site follows at once; their choice is kept in their browser. false hides
   * the swatches and fixes the site on `color`.
   */
  colorSwitch: true,
};
