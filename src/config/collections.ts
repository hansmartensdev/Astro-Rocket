/**
 * Project-specific content, merged into src/content.config.ts.
 *
 * Add collections here rather than in content.config.ts, which upgrades replace.
 * Upgrades never overwrite this file.
 *
 *   siteCollections  your own collections, by name
 *   blogFields       extra frontmatter fields for Velocity's blog
 */
import type { SchemaContext } from 'astro:content';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defaultLocale } from '../i18n/locales.mjs';

/**
 * Projects for the portfolio: one file per project in
 * src/content/projects/<locale>/; the file name is the address.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One sentence for the card, the page and search engines. */
      description: z.string(),
      /**
       * The Lucide icon on the project's cover, e.g. "rocket", "book-open",
       * "shopping-bag". Give each project its own. Falls back to "layers".
       */
      icon: z.string().optional(),
      url: z.url().optional(),
      repo: z.url().optional(),
      /** A picture for the cover, in src/assets/; without it the theme draws one. */
      image: image().optional(),
      imageAlt: z.string().optional(),
      /**
       * Several pictures for the project page: a swipeable carousel in place
       * of `image`. A slide is an image (`src` + `alt`) or a self-hosted video
       * (`video`, a path under public/, + `poster` + `alt`).
       */
      gallery: z
        .array(
          z.union([
            z.object({ src: image(), alt: z.string() }),
            z.object({
              video: z.string().regex(/^\/.+/, 'video must be a root-relative path to a file in public/, e.g. "/videos/demo.mp4"'),
              poster: image(),
              alt: z.string(),
            }),
          ])
        )
        .default([]),
      tags: z.array(z.string()).default([]),
      /** Featured projects come first. */
      featured: z.boolean().default(false),
      /** Lower comes first after the featured ones. */
      order: z.number().default(99),
      year: z.number().optional(),
      client: z.string().optional(),
      role: z.string().optional(),
      services: z.array(z.string()).default([]),
      /** Short facts shown as one line under the project page's description. */
      meta: z.array(z.string()).default([]),
      draft: z.boolean().default(false),
      /** A demo entry whose text still asks to be replaced: shown as a card only. */
      placeholder: z.boolean().default(false),
      /** Hide the table of contents on this project's page. */
      toc: z.boolean().optional(),
      locale: z.string().default(defaultLocale),
    }),
});

export const siteCollections = { projects };

/**
 * Extra blog fields: the cover the theme draws for a post without an
 * `image` (site/PostCover.astro). `cover` is the word on it, `icon` the
 * Lucide icon above the word. `comments: false` hides the comments.
 */
export const blogFields = (_context: SchemaContext) => ({
  cover: z.string().max(30).optional(),
  icon: z.string().optional(),
  /** false hides the comments on this post (rocket.config.mjs → comments). */
  comments: z.boolean().optional(),
});
