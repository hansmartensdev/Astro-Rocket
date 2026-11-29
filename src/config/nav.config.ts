/**
 * Navigation & route configuration
 *
 * - `routes`: every static page and its URL slug, per locale. Used to build
 *   localized links, hreflang alternates and the [lang] pages.
 * - `navItems`: what appears in the header and footer nav, in order.
 * - `headerConfig` / `footerConfig`: header CTA and actions, footer extra links.
 *
 * Labels may be translation keys ('nav.blog') or plain text ('Pricing').
 * Astro still routes from the filesystem. This file only controls links and menus.
 */
import { rocket } from './rocket.config.mjs';

export interface RouteDefinition {
  /** URL path for the default locale, without slashes ('' = home). */
  path: string;
  /**
   * Translated slugs for other locales, e.g. { es: 'sobre-nosotros' }. Falls back to `path`.
   * Not available for `blog`, whose pages live in a fixed folder.
   */
  slugs?: Partial<Record<string, string>>;
  /** Set false for pages that only exist in the default locale. */
  localized?: boolean;
}

/**
 * Astro Rocket sets one language per site (rocket.config.mjs → language), and
 * that language's pages are built at `path`. So the site's own language takes
 * no slug: its addresses are /services/, /projects/… whatever the language.
 * The slugs apply when you list more languages in src/i18n/locales.mjs.
 */
const slugs = (bySlug: Record<string, string>) =>
  Object.fromEntries(Object.entries(bySlug).filter(([language]) => language !== rocket.language));

export const routes = {
  home: { path: '' },
  services: { path: 'services', slugs: slugs({ es: 'servicios', fr: 'services', nl: 'diensten' }) },
  projects: { path: 'projects', slugs: slugs({ es: 'proyectos', fr: 'projets', nl: 'projecten' }) },
  blog: { path: 'blog' },
  about: { path: 'about', slugs: slugs({ es: 'sobre-nosotros', fr: 'a-propos' }) },
  contact: { path: 'contact', slugs: slugs({ es: 'contacto' }) },
  search: { path: 'search', slugs: slugs({ es: 'buscar', fr: 'recherche' }) },
  // The components page, when rocket.config.mjs → showcase is on. English only.
  ...(rocket.showcase ? { components: { path: 'components', localized: false } } : {}),
} satisfies Record<string, RouteDefinition>;

export type RouteId = keyof typeof routes;

export interface NavItem {
  /** Translation key or plain text */
  label: string;
  order: number;
  /** Internal route (localized automatically) */
  route?: RouteId;
  /** Any other link: an absolute path, a #hash or an external URL */
  href?: string;
  external?: boolean;
  /** A Lucide icon for the phone menu (src/components/site/MobileMenu.astro). */
  icon?: string;
}

export const navItems: NavItem[] = [
  { label: 'nav.services', route: 'services', order: 1, icon: 'layout-template' },
  { label: 'nav.projects', route: 'projects', order: 2, icon: 'layers' },
  { label: 'nav.blog', route: 'blog', order: 3, icon: 'pen-line' },
  { label: 'nav.about', route: 'about', order: 4, icon: 'user' },
  { label: 'nav.contact', route: 'contact', order: 5, icon: 'mail' },
];

export interface HeaderAction {
  icon: string;
  href: string;
  /** Translation key or plain text (used as the accessible name) */
  label: string;
  iconOnly?: boolean;
  target?: string;
}

/** Defaults for <Header />. Props passed to Header still win. */
export const headerConfig: {
  cta?: { label: string; href: string };
  actions: HeaderAction[];
  /** Extra items shown before the nav, e.g. landing-page anchors */
  extraNav: NavItem[];
  /** Width from which the header shows the menu: 'md' (768px), 'lg' (1024px) or 'xl'. */
  breakpoint?: 'md' | 'lg' | 'xl';
} = {
  cta: { label: 'nav.letsTalk', href: '/contact' },
  // The menu, the swatches and the button fit from 1024px; narrower screens get the phone menu.
  breakpoint: 'lg',
  actions: [
    {
      icon: 'github',
      href: 'https://github.com/hansmartensdev/Astro-Rocket',
      label: 'nav.github',
      iconOnly: true,
      target: '_blank',
    },
  ],
  extraNav: [{ label: 'nav.home', route: 'home', order: 0 }],
};

/** Defaults for <Footer />. */
export const footerConfig: { extraLinks: NavItem[] } = {
  extraLinks: [
    { label: 'GitHub', href: 'https://github.com/hansmartensdev/Astro-Rocket', external: true, order: 100 },
    { label: 'License', href: 'https://github.com/hansmartensdev/Astro-Rocket/blob/main/LICENSE', external: true, order: 101 },
  ],
};

/** Navigation items sorted by order. */
export function getNavItems(): NavItem[] {
  return [...navItems].sort((a, b) => a.order - b.order);
}
