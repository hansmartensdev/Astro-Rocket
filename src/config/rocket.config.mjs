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
 *   announcement: { show: boolean, mobile: boolean, id: string, items: { href: string, key: string, icon?: string }[] },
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

  /**
   * The bar above the header for launches and news (site/AnnounceBar): one or
   * two announcements on a gradient in the brand colour. Each `items` entry
   * links to `href` (a path on this site or a full URL) and takes its words
   * from the translations under `key`: .tag (a small label such as "New"),
   * .title and .text. `icon` (a Lucide name) replaces the label. Visitors can
   * close the bar, and it stays closed for this `id`: give each new
   * announcement a new id. show: false removes the bar. mobile: false hides
   * it on a phone (below 640px), where the top of the screen is short.
   */
  announcement: {
    show: true,
    mobile: false,
    id: 'rocket-3',
    items: [{ href: 'https://github.com/hansmartensdev/Astro-Rocket/blob/main/CHANGELOG.md', key: 'announcement.first' }],
  },
};
