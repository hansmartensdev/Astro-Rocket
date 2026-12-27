import { SITE_URL, GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION } from 'astro:env/server';
import { aurora } from './aurora.config.mjs';
import { colorHex } from './colors.mjs';

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: string;
  email: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  socialLinks: string[];
  twitter?: {
    site: string;
    creator: string;
  };
  verification?: {
    google?: string;
    bing?: string;
  };
  /**
   * Branding configuration
   * Logo files: Replace SVGs in src/assets/branding/
   * Favicon: Replace in public/favicon.svg
   */
  /**
   * Theme for visitors who haven't chosen one with the toggle: 'system' follows
   * their operating system (the default), 'light' or 'dark' fixes it.
   */
  defaultTheme?: 'system' | 'light' | 'dark';
  /**
   * Prerender a same-site page in Chromium when a visitor hovers or presses a
   * link to it (speculation rules), so it opens instantly. Off by default:
   * prerendered pages run their scripts before anyone sees them. Google
   * Analytics and Tag Manager wait until the page is shown, but other
   * analytics, ad pixels and call-tracking tags may count a visit that never
   * happened. Check the tags your site loads before turning this on. Astro's
   * hover prefetch stays on either way. Mark a link with data-no-prerender to
   * leave it out.
   */
  speculation?: 'off' | 'prerender';
  branding: {
    /** Logo alt text for accessibility */
    logo: {
      alt: string;
      /** true: the first letter of `name` in a badge (logo and favicon); a
       *  rocket while `name` is still "Astro Rocket".
       *  false: your own logo files from src/assets/branding/ and your own
       *  public/favicon.svg. */
      letter: boolean;
    };
    /** Favicon path (lives in public/) */
    favicon: {
      svg: string;
    };
    /** Theme colors for manifest and browser UI */
    colors: {
      /** Browser toolbar color (hex) */
      themeColor: string;
      /** PWA splash screen background (hex) */
      backgroundColor: string;
    };
  };
}

const siteConfig: SiteConfig = {
  name: 'Astro Rocket',
  description: 'A free, lightning-fast, production-ready Astro 7 theme for web designers and developers.',
  url: SITE_URL || 'https://astrorocket.dev',
  // The demo opens in dark mode; visitors can still switch with the toggle
  defaultTheme: 'dark',
  // The demo's author is the theme's maker, who wrote its posts; put your own name here
  author: 'Hans Martens',
  // Shown on the contact and privacy pages, and where contact messages go.
  // The demo's is a placeholder; use your own
  email: 'hello@example.com',
  // Your profiles (GitHub, LinkedIn, …): used for schema.org sameAs and the
  // contact page. The demo links to the sites themselves, with no profile
  socialLinks: ['https://github.com/', 'https://www.linkedin.com/'],
  // Twitter metadata - update with your actual handles or remove
  // twitter: {
  //   site: '@yourhandle',
  //   creator: '@yourhandle',
  // },
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
    bing: BING_SITE_VERIFICATION,
  },
  // Branding. The logo is the first letter of `name` in a badge in the
  // site's colour, and so is the favicon (drawn when the site builds).
  // While `name` is still "Astro Rocket" the badge shows a rocket instead. For
  // your own logo: set `letter` to false, put your SVG files in
  // src/assets/branding/ (logo-full.svg and logo-full-dark.svg, with the
  // name in them) and your own icon in public/favicon.svg.
  branding: {
    logo: {
      alt: 'Astro Rocket',
      letter: true,
    },
    favicon: {
      svg: '/favicon.svg',
    },
    colors: {
      // The site's colour (aurora.config.mjs → color), for the browser and the share images.
      themeColor: colorHex[aurora.color][600],
      backgroundColor: '#ffffff',
    },
  },
};

export default siteConfig;
