/**
 * Old addresses from Astro Rocket 2.7, read by astro.config.mjs (`redirects`).
 *
 * 3.0 replaced the 25 blog posts of 2.7, which described 2.7's features, with
 * four posts on setting up 3.0. A link to an old post leads to the 3.0 post on
 * the same subject, or to the blog. Tag pages that 3.0 doesn't have, the
 * blog's numbered pages, and the demo projects 3.0 shows as cards only lead
 * to the blog or the projects. On Vercel and Netlify these are permanent
 * redirects (301); elsewhere a page that sends the browser on.
 *
 * Your own old addresses can go here too. Remove the lines for 2.7 if your
 * site never ran it.
 */

/** 2.7's posts with a 3.0 post on the same subject. */
const posts = {
  '/blog/astro-rocket-getting-started': '/blog/getting-started-with-astro-rocket/',
  '/blog/astro-rocket-configuration-guide': '/blog/getting-started-with-astro-rocket/',
  '/blog/custom-logo-and-site-name': '/blog/getting-started-with-astro-rocket/',
  '/blog/colour-mode-system': '/blog/colour-themes-and-font-pairs/',
  '/blog/design-system-color-tokens': '/blog/colour-themes-and-font-pairs/',
  '/blog/project-gallery-video-slides': '/blog/adding-your-projects/',
  '/blog/table-of-contents': '/blog/writing-posts/',
  '/blog/youtube-embeds': '/blog/writing-posts/',
};

/** 2.7's other posts: their features changed or are gone. */
const retired = [
  'animations-in-astro-rocket',
  'component-library',
  'contact-form-resend-setup',
  'footer-layouts',
  'giscus-comments',
  'hero-scroll-indicator',
  'hero-typing-effect',
  'i18n-in-astro-rocket',
  'independent-footer-menu',
  'letter-glitch-astro-7',
  'newsletter-signup',
  'scroll-progress-bar',
  'scroll-progress-ring',
  'seo-in-astro-rocket',
  'stack-marquee',
  'umami-analytics',
  'updating-astro-rocket',
];

/** 2.7's blog tags that 3.0 doesn't use. */
const blogTags = [
  'analytics',
  'animation',
  'artalk',
  'astro',
  'astro-rocket',
  'branding',
  'canvas',
  'comments',
  'components',
  'configuration',
  'css',
  'cusdis',
  'customization',
  'dark-mode',
  'deployment',
  'design-system',
  'email',
  'features',
  'footer',
  'forms',
  'giscus',
  'git',
  'header',
  'i18n',
  'internationalization',
  'javascript',
  'logo',
  'maintenance',
  'navigation',
  'newsletter',
  'performance',
  'privacy',
  'react',
  'resend',
  'seo',
  'structured-data',
  'tailwind',
  'themes',
  'tutorial',
  'ui',
  'umami',
  'ux',
  'velocity',
  'vercel',
];

/** 2.7's demo projects: 3.0 shows them as cards, without a page. */
const projects = ['blog-starter', 'component-library', 'docs-site', 'ecommerce-store', 'saas-landing', 'studio-portfolio'];

/** 2.7's project tags: 3.0 has no project tag pages. */
const projectTags = [
  'astro',
  'client-work',
  'design',
  'mdx',
  'open-source',
  'tailwind-css',
  'typescript',
];

export const redirects = {
  ...posts,
  ...Object.fromEntries(retired.map((s) => [`/blog/${s}`, '/blog/'])),
  ...Object.fromEntries(blogTags.map((s) => [`/blog/tag/${s}`, '/blog/'])),
  // 25 posts at 12 a page made two more pages.
  '/blog/page/2': '/blog/',
  '/blog/page/3': '/blog/',
  ...Object.fromEntries(projects.map((s) => [`/projects/${s}`, '/projects/'])),
  ...Object.fromEntries(projectTags.map((s) => [`/projects/tag/${s}`, '/projects/'])),
};
