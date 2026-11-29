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
 *   language: 'en' | 'fr' | 'es' | 'nl',
 *   font: typeof fontPairs[number],
 *   color: typeof colors[number],
 *   colorSwitch: boolean,
 *   announcement: { show: boolean, mobile: boolean, id: string, items: { href: string, key: string, icon?: string }[] },
 *   comments: {
 *     enabled: boolean,
 *     provider: 'giscus' | 'artalk',
 *     giscus: {
 *       repo: string, repoId: string, category: string, categoryId: string,
 *       mapping?: 'pathname' | 'url' | 'title' | 'og:title', strict?: boolean,
 *       reactionsEnabled?: boolean, inputPosition?: 'top' | 'bottom', theme?: string, lang?: string,
 *     },
 *     artalk: { server: string, site: string, jsUrl?: string, cssUrl?: string, darkMode?: boolean | 'auto', locale?: string },
 *   },
 *   effects: { typing: boolean, stack: boolean, spotlight: boolean, readingProgress: boolean, backToTop: boolean },
 *   showcase: boolean,
 * }}
 */
export const rocket = {
  /**
   * The site's language: 'en', 'fr', 'es' or 'nl'. It sets every word on the
   * pages, the menus, the forms and their emails, dates and <html lang>, from
   * src/i18n/translations/<language>.ts. Posts and projects come from the
   * folder for the language: src/content/blog/<language>/ and
   * src/content/projects/<language>/. The demo's posts and projects are in
   * English, so another language starts with an empty blog and projects
   * page until you add your own.
   */
  language: 'en',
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
  /**
   * Comments under each blog post (site/Comments.astro), from Giscus or Artalk.
   * They load only when a reader scrolls near them, so a reader who stops
   * earlier downloads nothing from the provider. A post hides them with
   * `comments: false` in its frontmatter. The page's security policy lets in
   * the chosen provider's address only.
   *
   * enabled   true shows them, once the chosen provider's settings are filled in
   * provider  'giscus' or 'artalk'
   */
  comments: {
    enabled: false,
    provider: 'giscus',
    /**
     * Giscus keeps the comments in your GitHub repository's Discussions; a
     * reader signs in with GitHub to comment. Fill in the four values
     * https://giscus.app gives you for your repository. theme and lang empty:
     * the thread follows the site's light/dark mode and language.
     */
    giscus: {
      repo: '',
      repoId: '',
      category: '',
      categoryId: '',
      mapping: 'pathname',
      strict: false,
      reactionsEnabled: true,
      inputPosition: 'bottom',
      theme: '',
      lang: '',
    },
    /**
     * Artalk runs on your own server. `server` is its address (https:// on a
     * live site), `site` the site name you created in Artalk's dashboard.
     * jsUrl and cssUrl default to the files on your server. darkMode and
     * locale unset: the thread follows the site.
     */
    artalk: {
      server: '',
      site: '',
    },
  },
  /**
   * The moving parts, each on its own switch. All of them stand still under
   * reduced motion, and the site reads the same without them.
   *
   * typing           the second line of the homepage hero types the phrases
   *                  under home.hero.typing in the translations, once, and
   *                  stays on the last (site/TypingWords); off in the demo,
   *                  where the heading stands still
   * stack            a row of the tools the theme is built with, running across
   *                  the homepage, under home.stack in the translations
   *                  (site/Ticker)
   * spotlight        a soft light in the brand colour that follows the mouse
   *                  over cards (site/Spotlight)
   * readingProgress  a thin bar along the top of the window that fills as a
   *                  reader goes through a blog post (site/ReadingProgress)
   * backToTop        a round button bottom right, with a ring that fills as the
   *                  page scrolls (site/BackToTop)
   */
  effects: {
    typing: false,
    stack: true,
    spotlight: true,
    readingProgress: true,
    backToTop: true,
  },
  /**
   * The components page (/components): every design-system component, live,
   * with its code, then the page sections. Handy while you build; false
   * leaves it out of the live site, with its link in the footer. It's always
   * there in `pnpm dev`. The demo post "Writing posts" links to it: change
   * that line if you turn it off.
   */
  showcase: true,
};
