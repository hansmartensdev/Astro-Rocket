/**
 * /llms.txt
 *
 * A short plain-text summary of the site for AI assistants and agents
 * (llmstxt.org): the site's name and description, the pages in its menu,
 * the projects and the posts, and how to get in touch. Built from
 * `site.config.ts`, the menu in `nav.config.ts` and the content, in the
 * site's language, so it follows the site when you change them.
 */
import type { APIRoute } from 'astro';
import siteConfig from '@/config/site.config';
import { getNavItems } from '@/config/nav.config';
import { defaultLocale, localizeRoute, useTranslations } from '@/i18n';
import { getPosts, getPostUrl } from '@/lib/blog';
import { getProjects, getProjectUrl } from '@/lib/projects';

export const GET: APIRoute = async () => {
  const t = useTranslations(defaultLocale);
  const base = siteConfig.url.replace(/\/$/, '');
  /** An absolute address with a trailing slash. */
  const url = (path: string) => `${base}/${path.replace(/^\/+/, '')}`.replace(/([^/])$/, '$1/');

  // The pages in the menu, without the search page.
  const menu = getNavItems().flatMap((item) =>
    item.route && item.route !== 'home' && item.route !== 'search' ? [{ label: t(item.label), route: item.route }] : [],
  );
  const posts = await getPosts(defaultLocale);
  const projects = await getProjects(defaultLocale);
  const projectsLabel = menu.find((item) => item.route === 'projects')?.label;

  const lines = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    '## Pages',
    '',
    `- [${t('nav.home')}](${url('/')})`,
    ...menu.map((item) => `- [${item.label}](${url(localizeRoute(item.route, defaultLocale))})`),
    '',
    ...(projects.length && projectsLabel
      ? [`## ${projectsLabel}`, '', ...projects.map((p) => `- [${p.data.title}](${url(getProjectUrl(p))}): ${p.data.description}`), '']
      : []),
    ...(posts.length
      ? [`## ${t('nav.blog')}`, '', ...posts.map((p) => `- [${p.data.title}](${url(getPostUrl(p))}): ${p.data.description}`), '']
      : []),
    `## ${t('nav.contact')}`,
    '',
    `- [${t('nav.contact')}](${url(localizeRoute('contact', defaultLocale))})`,
    `- ${siteConfig.email}`,
    ...siteConfig.socialLinks.map((link) => `- ${link}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
