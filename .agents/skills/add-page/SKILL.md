---
name: add-page
description: Add a new page or route to this site, with its view, locale wrappers, route, menu entry and words, built from the theme's hero and shared sections. Use when asked to create a page such as Pricing, Team or FAQ, or to add a route to the site. To set up or rebuild the whole site, use start-site.
---

# Add a page

**First, read the Project notes in `AGENTS.md`.** They describe this site's own conventions and take priority over the examples here.

Every page in this theme opens with `RocketHero`, then `Section`s that take turns on the two backgrounds, built from `SectionHead`, `ProofTile` and Velocity's `Card` with `data-spot`, and usually ends with `ClosingCta`. `LandingLayout` renders the site's header and footer from `src/components/site/`, so a new page matches the rest of the site. Look at an existing view first: `src/views/ServicesView.astro` and `src/views/AboutView.astro` show the pattern.

Before you write page content, read `.agents/components.md`. It lists every component Velocity ships, with import paths, props, variants and examples. Velocity's blocks in `src/components/blocks/` (`Faq`, `Steps`, `Pricing`, `Team`, …) can go inside a `Section` where they fit; pass their copy in as props.

A page is a view plus thin wrappers, registered in the route config. Creating only `src/pages/<slug>.astro` leaves the page without localized URLs, hreflang links, a menu entry or test coverage.

## Choose the names

For a page called "Pricing Plans":

| Name | Value | Rule |
|------|-------|------|
| Route id | `pricingPlans` | camelCase |
| Slug | `pricing-plans` | kebab-case |
| View | `PricingPlansView` | PascalCase + `View` |
| Copy namespace | `pricingPlansPage` | route id + `Page` |

Check `routes` in `src/config/nav.config.ts` first. The slug must not match an existing route or a language code (`en`, `es`, `fr`, `nl`).

## Create the files

**1. View: `src/views/PricingPlansView.astro`.** All content goes here.

```astro
---
import LandingLayout from '@/layouts/LandingLayout.astro';
import RocketHero from '@/components/site/RocketHero.astro';
import Section from '@/components/site/Section.astro';
import SectionHead from '@/components/site/SectionHead.astro';
import Card from '@/components/ui/data-display/Card/Card.astro';
import ClosingCta from '@/components/fx/ClosingCta.astro';
import { useTranslations, type Locale } from '@/i18n';

interface Props {
  locale: Locale;
}

const { locale } = Astro.props;
const t = useTranslations(locale);
---

<LandingLayout title={t('pricingPlansPage.title')} description={t('pricingPlansPage.description')}>
  <RocketHero
    icon="tag"
    size="page"
    id="pp-title"
    badge={t('pricingPlansPage.hero.badge')}
    lines={[t('pricingPlansPage.title')]}
    lead={t('pricingPlansPage.description')}
  />

  <Section tone="secondary" aria-labelledby="pp-plans">
    <SectionHead id="pp-plans" icon="list" badge={t('pricingPlansPage.plans.badge')} title={t('pricingPlansPage.plans.title')} />
    <div class="grid gap-6 md:grid-cols-3">
      <Card variant="elevated" padding="lg" data-spot data-reveal>
        <!-- … -->
      </Card>
    </div>
  </Section>

  <ClosingCta />
</LandingLayout>
```

- `RocketHero` holds the page's only `<h1>` (`lines`). A section heading is an `<h2>` (`SectionHead` draws one); don't skip heading levels.
- Sections take turns: the first after the hero is `tone="secondary"`, the next `'default'`, and so on. `ClosingCta` follows the turn by itself.
- `Section` keeps the one width, `max-w-6xl`. Don't add a width, a background or a section style of your own.
- `ClosingCta` takes its words from `closingContact` in the translations; pass `eyebrow`, `title`, `lead`, `primary` or `secondary` for the page's own.
- Don't add a `<main>`, because `BaseLayout` owns it.
- Search indexes only content inside `data-pagefind-body`, which `LandingLayout` doesn't set. If search should find the page, put the attribute on the element that holds its text.

**2. Default-locale wrapper: `src/pages/pricing-plans.astro`.**

```astro
---
import PricingPlansView from '@/views/PricingPlansView.astro';
import { defaultLocale } from '@/i18n';
---

<PricingPlansView locale={defaultLocale} />
```

**3. Localized wrapper: `src/pages/[lang]/[...pricingPlans].astro`.** Add this even on a single-language site. It generates nothing until several languages are listed in `src/i18n/locales.mjs`.

```astro
---
import PricingPlansView from '@/views/PricingPlansView.astro';
import { getLocalizedStaticPaths, type Locale } from '@/i18n';

export function getStaticPaths() {
  return getLocalizedStaticPaths('pricingPlans', 'pricingPlans');
}

const { locale } = Astro.props as { locale: Locale };
---

<PricingPlansView locale={locale} />
```

The second argument must match the rest parameter in the file name.

## Register the route

In `src/config/nav.config.ts`, add the page to `routes`:

```ts
pricingPlans: { path: 'pricing-plans', slugs: slugs({ es: 'precios', fr: 'tarifs', nl: 'prijzen' }) },
```

- `slugs()` drops the site's own language, because a site's pages are built at `path` in its own language; the slugs apply only with several languages listed in `locales.mjs`.
- Default language only: `{ path: 'pricing-plans', localized: false }`, and skip step 3.
- A page behind a setting: spread it in only when the setting is on, as `projects` and `docs` are, and make its wrappers' `getStaticPaths` return `[]` when it's off.

If the page belongs in the header's menu, add it to `navItems` with an `order` and a Lucide `icon` for the phone menu:

```ts
{ label: 'nav.pricingPlans', route: 'pricingPlans', order: 3.5, icon: 'tag' },
```

The footer's Navigation column is `pages` in `src/components/site/SiteFooter.astro`; add the page there too if it belongs in the footer.

## Add the words

Add a namespace to every file in `src/i18n/translations/` (en, es, fr, nl), and the menu label under `nav`:

```ts
nav: { /* … */ pricingPlans: 'Pricing' },
pricingPlansPage: {
  title: 'Pricing plans',
  description: 'One sentence that also serves as the meta description.',
  hero: { badge: 'Pricing' },
  plans: { badge: 'Plans', title: 'What each plan includes' },
},
```

Translate the words in the non-English files. Don't add page copy to `src/i18n/ui.ts`, which holds Velocity's component strings. The page's share image is drawn from its title.

## Link to it

Use `localizeRoute('pricingPlans', locale)` for links in code. `navItems` entries are localized automatically.

## Verify

1. Run `pnpm validate`.
2. Run `pnpm build && pnpm test:e2e`. `tests/e2e/site.ts` adds the route's default-language URL to the page checks, including axe and console errors. If Playwright has no browser, ask before running `pnpm exec playwright install chromium`.
3. `check:agent` fails if a literal key such as `t('pricingPlansPage.title')` has no English string. Keys built at runtime aren't checked, so open any page that uses them.
4. Look at the page in the dev server on a desktop and a phone width, in dark and light mode.
