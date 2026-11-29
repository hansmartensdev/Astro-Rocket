/**
 * Astro Rocket's projects: the one place that reads the collection and maps
 * projects to addresses. Featured projects come first, then by `order`.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { localizePath, type Locale } from '@/i18n';

export type Project = CollectionEntry<'projects'>;

export async function getProjects(locale: Locale): Promise<Project[]> {
  const entries = await getCollection('projects', (p) => p.data.locale === locale && !p.data.draft);
  return entries.sort(
    (a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.order - b.data.order
  );
}

/** A project's slug: its file name, without the locale folder. */
export const projectSlug = (project: Project) => project.id.replace(/^[^/]+\//, '');

/** A project's page: /projects/<slug>/, localized. */
export function getProjectUrl(project: Project, locale: Locale): string {
  return localizePath(`/projects/${projectSlug(project)}/`, locale);
}
