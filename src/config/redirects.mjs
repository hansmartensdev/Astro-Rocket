/**
 * Addresses that no longer exist, sent on to one that does (astro.config.mjs
 * → redirects). On Vercel, Netlify and Cloudflare each becomes a real
 * redirect; a plain static host gets a small page that forwards.
 *
 * These are the 25 blog posts of Astro Rocket 2.7, which 3.0 replaced with
 * new posts: each goes to the blog. A site that never ran 2.7 can empty
 * this list. Add your own old addresses here as '/old/': '/new/'.
 *
 * The post about the moving light became The Animations when the light went,
 * and Choose Your Colour became The Site's Colour when the theme kept one colour.
 * The 70 Components became The 84 Components when fourteen more came in.
 * The demo's Documentation Site project was taken out; its page goes to the
 * projects.
 */
export const redirects = {
  '/blog/animations-in-astro-rocket/': '/blog/',
  '/blog/astro-rocket-configuration-guide/': '/blog/',
  '/blog/astro-rocket-getting-started/': '/blog/',
  '/blog/colour-mode-system/': '/blog/',
  '/blog/component-library/': '/blog/',
  '/blog/contact-form-resend-setup/': '/blog/',
  '/blog/custom-logo-and-site-name/': '/blog/',
  '/blog/design-system-color-tokens/': '/blog/',
  '/blog/footer-layouts/': '/blog/',
  '/blog/giscus-comments/': '/blog/',
  '/blog/hero-scroll-indicator/': '/blog/',
  '/blog/hero-typing-effect/': '/blog/',
  '/blog/i18n-in-astro-rocket/': '/blog/',
  '/blog/independent-footer-menu/': '/blog/',
  '/blog/letter-glitch-astro-7/': '/blog/',
  '/blog/newsletter-signup/': '/blog/',
  '/blog/project-gallery-video-slides/': '/blog/',
  '/blog/scroll-progress-bar/': '/blog/',
  '/blog/scroll-progress-ring/': '/blog/',
  '/blog/seo-in-astro-rocket/': '/blog/',
  '/blog/stack-marquee/': '/blog/',
  '/blog/table-of-contents/': '/blog/',
  '/blog/umami-analytics/': '/blog/',
  '/blog/updating-astro-rocket/': '/blog/',
  '/blog/youtube-embeds/': '/blog/',
  '/blog/the-moving-light-and-the-animations/': '/blog/the-animations/',
  '/blog/choose-your-colour/': '/blog/the-colour/',
  '/blog/the-70-components/': '/blog/the-84-components/',
  '/projects/docs-site/': '/projects/',
};
