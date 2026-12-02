/**
 * Projects (the portfolio): the only place that maps a project to its URL.
 * Off when aurora.config.mjs → projects is false.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { aurora } from '@/config/aurora.config.mjs';
import { defaultLocale, isValidLocale, type Locale } from '@/i18n/config';
import { localizeRoute } from '@/i18n/paths';

export type Project = CollectionEntry<'projects'>;

export function getProjectLocale(entry: Project): Locale | string {
  const folder = entry.id.split('/')[0];
  return isValidLocale(folder) ? folder : entry.data.locale;
}

/** 'en/fjordline' → 'fjordline' */
export function getProjectSlug(entry: Project): string {
  const [first, ...rest] = entry.id.split('/');
  return rest.length && (isValidLocale(first) || first === entry.data.locale) ? rest.join('/') : entry.id;
}

export function getProjectUrl(entry: Project): string {
  return `${localizeRoute('projects', getProjectLocale(entry))}/${getProjectSlug(entry)}`;
}

/** Projects on one page of the overview; more make pages 2, 3… */
export const PROJECTS_PER_PAGE = 12;

/** The overview's page `n`: /projects, then /projects/page/2… */
export function getProjectsPageUrl(n: number, locale: Locale | string = defaultLocale): string {
  const base = localizeRoute('projects', locale);
  return n <= 1 ? base : `${base}/page/${n}`;
}

/** A tag as it appears in the address: 'Tailwind CSS' → 'tailwind-css'. */
export function getTagSlug(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getTagUrl(tag: string, locale: Locale | string = defaultLocale): string {
  return `${localizeRoute('projects', locale)}/tag/${getTagSlug(tag)}`;
}

/** The tags of these projects, most used first, each with its count. */
export function getProjectTags(projects: Project[]): { name: string; slug: string; count: number }[] {
  const tags = new Map<string, { name: string; slug: string; count: number }>();
  for (const project of projects) {
    for (const name of project.data.tags) {
      const slug = getTagSlug(name);
      const tag = tags.get(slug) ?? { name, slug, count: 0 };
      tag.count += 1;
      tags.set(slug, tag);
    }
  }
  return [...tags.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** The projects in one language, featured first, then by `order`. Empty when projects are off. */
export async function getProjects(locale: Locale | string = defaultLocale): Promise<Project[]> {
  if (!aurora.projects) return [];
  const entries = await getCollection(
    'projects',
    (entry) => getProjectLocale(entry) === locale && (import.meta.env.PROD ? !entry.data.draft : true)
  );
  return entries.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.order - b.data.order);
}

/** What one address under /projects shows. */
export type ProjectsRoute =
  | { view: 'index'; page: number; totalPages: number }
  | { view: 'tag'; tag: { name: string; slug: string } }
  | { view: 'project'; project: Project };

/**
 * Every address under /projects for one language, for getStaticPaths: the
 * overview and its further pages, a page per tag, and a page per project.
 * `slug` is the part after /projects/ (undefined for the overview itself).
 */
export async function getProjectsPaths(
  locale: Locale | string
): Promise<{ slug: string | undefined; route: ProjectsRoute }[]> {
  const projects = await getProjects(locale);
  const totalPages = Math.max(1, Math.ceil(projects.length / PROJECTS_PER_PAGE));
  const paths: { slug: string | undefined; route: ProjectsRoute }[] = [];
  for (let page = 1; page <= totalPages; page++) {
    paths.push({ slug: page === 1 ? undefined : `page/${page}`, route: { view: 'index', page, totalPages } });
  }
  for (const tag of getProjectTags(projects)) {
    paths.push({ slug: `tag/${tag.slug}`, route: { view: 'tag', tag: { name: tag.name, slug: tag.slug } } });
  }
  for (const project of projects) {
    paths.push({ slug: getProjectSlug(project), route: { view: 'project', project } });
  }
  return paths;
}

/** The icon above the title on a project's drawn cover: its own `icon`, or
 *  one for its category, so every card and project page has one, as the
 *  posts do (post-tone.ts). */
const categoryIcons: Record<Project['data']['category'], string> = {
  website: 'globe',
  product: 'package',
  'open-source': 'code',
};
export function projectIcon(project: Project): string {
  return project.data.icon ?? categoryIcons[project.data.category];
}
