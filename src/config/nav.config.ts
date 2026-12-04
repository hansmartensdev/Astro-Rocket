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

import { aurora } from './aurora.config.mjs';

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
 * A site has one language (aurora.config.mjs → language), and its pages are
 * built at `path`. So the site's own language takes no slug: its addresses
 * are /services/, /about/… whatever the language. The slugs apply when you list
 * more languages in src/i18n/locales.mjs.
 */
const slugs = (bySlug: Record<string, string>) =>
  Object.fromEntries(Object.entries(bySlug).filter(([language]) => language !== aurora.language));

export const routes = {
  home: { path: '' },
  // The portfolio, when aurora.config.mjs → projects is on.
  ...(aurora.projects ? { projects: { path: 'projects' } } : {}),
  // Astro Rocket: the Services page (views/ServicesView.astro).
  services: { path: 'services', slugs: slugs({ es: 'servicios', nl: 'diensten' }) },
  blog: { path: 'blog' },
  about: { path: 'about', slugs: slugs({ es: 'sobre-mi', fr: 'a-propos', nl: 'over-mij' }) },
  contact: { path: 'contact', slugs: slugs({ es: 'contacto' }) },
  // What the site does with personal data (views/PrivacyView.astro).
  privacy: { path: 'privacy', slugs: slugs({ es: 'privacidad', fr: 'confidentialite', nl: 'privacy' }) },
  search: { path: 'search', slugs: slugs({ es: 'buscar', fr: 'recherche' }) },
  // The docs and the components page, when aurora.config.mjs → docs and
  // showcase are on. English only, and not in the header's menu: the footer
  // and the announcement bar link to them.
  ...(aurora.docs ? { docs: { path: 'docs', localized: false } } : {}),
  ...(aurora.showcase ? { components: { path: 'components', localized: false } } : {}),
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
  /** A Lucide icon for the mobile menu (src/components/site/MobileMenu.astro). */
  icon?: string;
}

export const navItems: NavItem[] = [
  ...(aurora.projects ? [{ label: 'nav.projects', route: 'projects' as const, order: 1.5, icon: 'layers' }] : []),
  { label: 'nav.services', route: 'services', order: 1.2, icon: 'briefcase' },
  { label: 'nav.blog', route: 'blog', order: 2, icon: 'pen-line' },
  { label: 'nav.about', route: 'about', order: 3, icon: 'user' },
  { label: 'nav.contact', route: 'contact', order: 4, icon: 'mail' },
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
  /** Width where the menu replaces the phone menu: 'md' (768px), 'lg' (1024px) or 'xl'. */
  breakpoint?: 'md' | 'lg' | 'xl';
} = {
  // Seven menu items, the icons and the button fit from 1024px; narrower
  // screens get the phone menu.
  breakpoint: 'lg',
  cta: { label: 'nav.getInTouch', href: '/contact' },
  actions: [
    {
      icon: 'github',
      // The demo links to GitHub itself; put your own profile or repository here
      href: 'https://github.com/',
      label: 'nav.github',
      iconOnly: true,
      target: '_blank',
    },
  ],
  // Home first. The phone menu (site/MobileMenu.astro) adds its own Home.
  // Features, a section of the SaaS homepage, is in the footer.
  extraNav: [{ label: 'nav.home', route: 'home', order: 0 }],
};

/** Extra links for Velocity's simple and stacked footers. Astro Rocket's footer
 *  (src/components/site/SiteFooter.astro) builds its own link groups. */
export const footerConfig: { extraLinks: NavItem[] } = {
  extraLinks: [],
};

export function getNavItems(): NavItem[] {
  return [...navItems].sort((a, b) => a.order - b.order);
}
