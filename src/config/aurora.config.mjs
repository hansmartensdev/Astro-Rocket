/**
 * Astro Rocket: the theme's own switches.
 *
 * Plain JavaScript (like src/i18n/locales.mjs), because astro.config.mjs
 * reads it through nav.config.ts while the site builds.
 *
 * Settings that turn whole parts of the site on or off. Your name, email and
 * links are in site.config.ts; the menu is in nav.config.ts.
 */
/** @type {{ language: 'en' | 'es' | 'fr' | 'nl', color: 'violet' | 'blue' | 'emerald', colorSwitch: boolean, projects: boolean, docs: boolean, showcase: boolean, motion: boolean, newsletter: boolean, readingProgress: boolean, backToTop: boolean, comments: { enabled: boolean, provider: 'giscus' | 'artalk', giscus: { repo: string, repoId: string, category: string, categoryId: string, mapping?: 'pathname' | 'url' | 'title' | 'og:title', strict?: boolean, reactionsEnabled?: boolean, inputPosition?: 'top' | 'bottom', theme?: string, lang?: string }, artalk: { server: string, site: string, jsUrl?: string, cssUrl?: string, darkMode?: boolean | 'auto', locale?: string } }, announcement: { show: boolean, mobile: boolean, closable?: boolean, id: string, items: { href: string, key: string, icon?: string, textIcon?: string, titleIcon?: string }[] } }} */
export const aurora = {
  /**
   * The site's language: 'en', 'es', 'fr' or 'nl'. It sets the menus, the
   * pages, the forms, dates and <html lang>, from
   * src/i18n/translations/<language>.ts. Posts and projects are read from the
   * folder for the language: src/content/blog/<language>/ and
   * src/content/projects/<language>/. The demo's content is in English only.
   *
   * One language per site. For several at once, list them in
   * src/i18n/locales.mjs instead (Velocity's multilingual routing).
   */
  language: 'en',

  /**
   * The site's colour: 'violet' (Astro Aurora's, the default), 'blue'
   * (Astro Rocket 2.7's) or 'emerald'. It colours the whole site: the logo, the buttons,
   * links, the hero, the cards' edges and the drawn covers of posts and
   * projects. The scales are in src/styles/theme.css.
   */
  color: 'violet',

  /**
   * The palette button in the header (site/ColorToggle.astro): it opens a
   * small panel with the site's three colours, violet, blue and emerald, and
   * a visitor picks one, on every screen. The browser
   * keeps the choice (localStorage `color`) while it differs from `color`
   * above, and the privacy page says so. false takes the button away; the
   * site then always shows `color`.
   */
  colorSwitch: true,

  /**
   * The portfolio: a /projects overview and a page per project, from the
   * files in src/content/projects/<locale>/. false builds no project pages
   * and takes Projects out of the menu.
   */
  projects: true,

  /**
   * The docs: /docs/, a page for each part of the theme, from the files in
   * src/content/docs/ (English). They're for the theme's demo: a link in the
   * footer and in the announcement bar leads there, not the header's menu.
   * false builds no docs pages and removes those links.
   */
  docs: true,

  /**
   * The components page: /components, every design-system component live,
   * with its description and code from component-registry.json. For the
   * theme's demo: false builds no page in production, and `pnpm dev` still
   * shows it while you build.
   */
  showcase: true,

  /**
   * The animations (fx/Motion.astro, Rocket 2.7's system): the hero's parts
   * slide up one after another, the header drops in, and sections, cards and
   * the text of posts move into place as they scroll into view, once. Only
   * what's below the first screen waits. Visitors who ask for reduced motion
   * see no movement. false turns them off.
   */
  motion: true,

  /**
   * A thin bar in the site's colour along the bottom edge of the header that fills
   * as a reader goes through a blog post or a docs page (site/ReadingProgress.astro). It
   * stands still under reduced motion. false removes it.
   */
  readingProgress: true,

  /**
   * A round button in the bottom-right corner, with a ring around it that
   * fills in the site's colour as the page scrolls; a click goes back to the
   * top (site/BackToTop.astro). It shows once the page has scrolled 400px.
   * false removes it.
   */
  backToTop: true,

  /**
   * The newsletter sign-up under each blog post. Double opt-in
   * through Resend (RESEND_API_KEY): an address is added only after its owner
   * clicks the link in the confirmation email. false removes it.
   */
  newsletter: true,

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
   * The bar above the header for launches and news (fx/AnnounceBar): one or
   * two announcements in a glass capsule above the header. Each `items` entry links to
   * `href` (a path on this site or a full URL) and takes its words from the
   * translations under `key`: .tag (a small label such as "New"), .title and
   * .text. `icon` (a Lucide name) replaces the label; `textIcon` (a Lucide
   * name) follows the text, as the demo's star; `titleIcon` (a Lucide name)
   * comes before the title, as the demo's rocket. Visitors can close the
   * bar, and it stays closed for this `id`: give each new announcement a new
   * id. closable: false leaves out the close button, so the bar always shows
   * and nothing is kept in the browser. Check that no announcement links to a page that's turned off, such
   * as /docs/ with docs: false. show: false removes the bar. mobile: false hides it on a phone
   * (below 640px), where the top of the screen is short; tablets and
   * desktops keep it.
   */
  announcement: {
    // Astro Rocket's demo: says this is a theme and links to it on GitHub.
    // Set show to false on your own site.
    show: true,
    mobile: true,
    // No close button: the demo always opens with the bar, and nothing is
    // kept in the browser.
    closable: false,
    id: 'rocket-demo',
    items: [
      { href: 'https://github.com/hansmartensdev/Astro-Rocket', key: 'announcement.first', titleIcon: 'rocket', textIcon: 'star' },
      { href: '/docs/', key: 'announcement.docs', icon: 'book-open' },
    ],
  },
};
