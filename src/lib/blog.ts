/**
 * Blog helpers — the one place that knows how posts map to URLs.
 *
 * Posts live in src/content/blog/<locale>/<slug>.mdx and are served at
 * /blog/<slug> (default locale) or /<locale>/blog/<slug>.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { defaultLocale, isValidLocale, type Locale } from '@/i18n/config';
import { localizeRoute } from '@/i18n/paths';
import { getReadingTime } from '@/lib/utils';

export type BlogPost = CollectionEntry<'blog'>;

/** Locale of a post: its folder (en/…), else its frontmatter `locale`. */
export function getPostLocale(post: BlogPost): Locale | string {
  const folder = post.id.split('/')[0];
  return isValidLocale(folder) ? folder : post.data.locale;
}

/** URL slug of a post, without the locale folder: 'en/hello-world' → 'hello-world'. */
export function getPostSlug(post: BlogPost): string {
  const [first, ...rest] = post.id.split('/');
  return rest.length && (isValidLocale(first) || first === post.data.locale) ? rest.join('/') : post.id;
}

export function getPostUrl(post: BlogPost): string {
  return `${localizeRoute('blog', getPostLocale(post))}/${getPostSlug(post)}`;
}

export function getPostReadingTime(post: BlogPost): number {
  return getReadingTime(post.body ?? '');
}

/** Published posts for a locale (drafts are included in dev), newest first. */
export async function getPosts(locale: Locale | string = defaultLocale): Promise<BlogPost[]> {
  const posts = await getCollection(
    'blog',
    (post) => getPostLocale(post) === locale && (import.meta.env.PROD ? post.data.draft !== true : true),
  );
  return posts.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

/** Posts on one page of the overview (featured posts not counted); more make pages 2, 3… */
export const POSTS_PER_PAGE = 12;

/** The overview's page `n`: /blog, then /blog/page/2… */
export function getBlogPageUrl(n: number, locale: Locale | string = defaultLocale): string {
  const base = localizeRoute('blog', locale);
  return n <= 1 ? base : `${base}/page/${n}`;
}

/** A tag as it appears in the address: 'Getting Started' → 'getting-started'. */
export function getPostTagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getPostTagUrl(tag: string, locale: Locale | string = defaultLocale): string {
  return `${localizeRoute('blog', locale)}/tag/${getPostTagSlug(tag)}`;
}

/** The tags of these posts, most used first, each with its count. */
export function getPostTags(posts: BlogPost[]): { name: string; slug: string; count: number }[] {
  const tags = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of posts) {
    for (const name of post.data.tags) {
      const slug = getPostTagSlug(name);
      const tag = tags.get(slug) ?? { name, slug, count: 0 };
      tag.count += 1;
      tags.set(slug, tag);
    }
  }
  return [...tags.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** What one address under /blog shows. */
export type BlogRoute =
  | { view: 'index'; page: number; totalPages: number }
  | { view: 'tag'; tag: { name: string; slug: string } }
  | { view: 'post'; post: BlogPost };

/**
 * Every address under /blog for one language, for getStaticPaths: the
 * overview and its further pages, a page per tag, and a page per post.
 * `slug` is the part after /blog/ (undefined for the overview itself).
 */
export async function getBlogPaths(
  locale: Locale | string
): Promise<{ slug: string | undefined; route: BlogRoute }[]> {
  const posts = await getPosts(locale);
  const listed = posts.filter((p) => !p.data.featured);
  const totalPages = Math.max(1, Math.ceil(listed.length / POSTS_PER_PAGE));
  const paths: { slug: string | undefined; route: BlogRoute }[] = [];
  for (let page = 1; page <= totalPages; page++) {
    paths.push({ slug: page === 1 ? undefined : `page/${page}`, route: { view: 'index', page, totalPages } });
  }
  for (const tag of getPostTags(posts)) {
    paths.push({ slug: `tag/${tag.slug}`, route: { view: 'tag', tag: { name: tag.name, slug: tag.slug } } });
  }
  for (const post of posts) {
    paths.push({ slug: getPostSlug(post), route: { view: 'post', post } });
  }
  return paths;
}
