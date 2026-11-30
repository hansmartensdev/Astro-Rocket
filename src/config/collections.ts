/**
 * The project's own content collections, merged into src/content.config.ts.
 * This file is yours: upgrades leave it alone.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defaultLocale } from '../i18n/locales.mjs';

/**
 * Projects for the portfolio (aurora.config.mjs → projects). One file per
 * project in src/content/projects/<locale>/; the file name is the URL slug.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(100),
      /** One sentence for the card, the page and the meta description. */
      description: z.string().max(200),
      /** The filter it falls under on the overview. */
      category: z.enum(['website', 'product', 'open-source']),
      year: z.number().int(),
      /** The colour of the cover the theme draws when there's no `cover`. */
      tone: z.enum(['violet', 'magenta', 'emerald']).default('violet'),
      /** Optional: a picture for the cover, in src/assets/. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Optional: a wider picture for the project page's hero (about 2.4:1),
       *  with the subject in the middle and room above and below. The hero is
       *  much wider than a card, so a 16:10 cover loses its top and bottom
       *  there. Without it the hero uses `cover`. Its alt is `coverAlt`. */
      hero: image().optional(),
      /** Optional: the pictures and videos in the project page's split hero,
       *  as a gallery to swipe through (src/lib/gallery.ts). A slide is
       *  `src` (a picture in src/assets/) and `alt`, or `video` (a file in
       *  public/, such as /videos/demo.mp4), `poster` (its picture until it
       *  plays) and `alt`. Without a gallery the hero shows `hero` or
       *  `cover`, and without those the cover the theme draws. */
      gallery: z
        .array(
          z.union([
            z.object({ src: image(), alt: z.string() }),
            z.object({ video: z.string().startsWith('/'), poster: image(), alt: z.string() }),
          ])
        )
        .default([]),
      /** Optional: the icon above the title on the cover the theme draws, a
       *  Lucide name (lucide.dev/icons) or a brand mark such as brand-astro. */
      icon: z.string().optional(),
      /** Optional: the client or owner, shown in the facts. */
      client: z.string().optional(),
      /** What was done, shown in the project's facts. */
      services: z.array(z.string()).default([]),
      /** Topics; each has its own page, /projects/tag/<tag>/. */
      tags: z.array(z.string()).default([]),
      /** Optional: the live site and the code. */
      url: z.url().optional(),
      /** Optional: the words on the button to `url`, such as "View the demo";
       *  without it the button says "Visit the site". */
      urlLabel: z.string().optional(),
      repo: z.url().optional(),
      /** The project shown large at the top of the overview. */
      featured: z.boolean().default(false),
      /** Lower comes first. */
      order: z.number().default(0),
      draft: z.boolean().default(false),
      locale: z.enum(['en', 'es', 'fr', 'nl']).default(defaultLocale),
    }),
});

/**
 * The theme's docs (aurora.config.mjs → docs): one file per page in
 * src/content/docs/, in English; the file name is the address under /docs/,
 * and `index` is /docs/ itself. The sidebar lists them by `group`, then
 * `order`.
 */
const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string().max(80),
    /** One sentence under the title and for the meta description. */
    description: z.string().max(200),
    /** The sidebar group it sits in. */
    group: z.enum(['Start', 'Make it yours', 'Content', 'The theme']),
    /** Lower comes first within its group. */
    order: z.number().default(0),
  }),
});

export const siteCollections = { projects, docs };

/**
 * Extra blog fields. `category` sets the filter a post falls under on the
 * blog and the colour of the cover the theme draws for it: product is in
 * the site's colour, engineering emerald, writing magenta. `cover` is the word on that
 * drawn cover; without it the category's name is used.
 */
export const blogFields = () => ({
  category: z.enum(['product', 'engineering', 'writing']).default('product'),
  cover: z.string().max(30).optional(),
  /** The icon above that word: a Lucide name (lucide.dev/icons) or a brand
   *  mark such as brand-astro. Without it the category's icon is used. */
  icon: z.string().optional(),
  /** false hides the comments on this post (aurora.config.mjs → comments). */
  comments: z.boolean().optional(),
});
