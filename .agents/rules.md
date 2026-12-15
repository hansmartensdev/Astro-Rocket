# Project rules

The rules that keep a change in line with the theme and with Velocity, which it's built on. The theme's own notes are in `AGENTS.md`.

## Stack

Astro 7 · Tailwind CSS v4 · TypeScript (strict) · React 19 islands · Node ≥22.23.4 · pnpm 10

## Commands

The project uses pnpm (`pnpm-lock.yaml`).

| Task | Command |
|------|---------|
| Dev server (background, safe for agents) | `pnpm dev:bg`, then `pnpm astro dev status`, `pnpm astro dev logs`, `pnpm astro dev stop` |
| Health check | `GET http://localhost:<port>/_astro/status` |
| Full validation | `pnpm validate` (lint → check → unit tests → build → agent-ready check) |
| Agent-ready check | `pnpm check:agent` after a build; `pnpm check:agent --json` for machine-readable output |
| Unit tests | `pnpm test` |
| E2E + a11y | `pnpm build && pnpm test:e2e` |

Get the port from the `dev:bg` output or `pnpm astro dev status`. If 4321 is taken, Astro uses the next free port, and a request to 4321 may be answered by a different site.

A lockfile prevents duplicate dev servers. Use `astro dev --ignore-lock` only if you deliberately need a second one.

## Where things live

- `src/config/aurora.config.mjs`: the theme's switches. `src/config/site.config.ts`: the site's name, author, email, social links, URL and metadata, the logo, and `defaultTheme` ('system', 'light' or 'dark') for visitors who haven't used the theme toggle.
- `src/config/nav.config.ts`: routes (with translated slugs), nav items, and header defaults.
- `src/components/site/`: this site's `SiteHeader` and `SiteFooter`, `RocketHero`, and the shared parts every page is built from (`Section`, `SectionHead`, `ProofTile`). Every layout renders the header and footer from here, so change them here, never in `src/layouts/` or `src/components/layout/`.
- `src/components/fx/`: the theme's effects (`LightField`, `Spotlight`, `Ticker`, `ProjectCover`, `PostToc`, `CountUp`, `AnnounceBar`, `ClosingBand`, `ClosingCta`, `Motion`).
- `src/styles/theme.css`: imports Velocity's `midnight.css` theme from `src/styles/themes/`, then sets the site's colour scale (`--brand-50` to `--brand-950` and `--rk-hue`) and the theme's own rules. It loads last, so it can override any token. The scale is set step by step, so Velocity's `--brand-hue` has no effect here.
- `src/views/`: page content. `src/pages/*.astro` are thin wrappers that render a view with a locale, and `src/pages/[lang]/` holds the localized wrappers. The 404 page's content is `src/views/NotFoundView.astro`, so customize it there, not in `src/pages/404.astro`.
- `src/components/ui/`: Velocity's design-system primitives, one folder per component with a `*.variants.ts` file using CVA. Read `.agents/components.md` before using or building a component: it lists every component Velocity ships with its purpose, props, variants, an example and what to use instead.
- **Icons** are Lucide: `<Icon name="…" />` takes any name from https://lucide.dev/icons. Don't hand-draw SVGs, copy icon paths into a wrapper, or add another icon set. In a React island, import the icon from `lucide-react` by name.
- `src/components/patterns/`: compositions of primitives, such as `SearchInput`, `ContactForm` and `MediaSlot`.
- `src/components/blocks/`: Velocity's page sections (`PageHero`, `FeatureGrid`, `FeatureSplit`, `Pricing`, `StatsBand`, `LogoCloud`, `Team`, `Timeline`, `ContactSection`, `CtaBand`, `Faq`, `Steps`, `Testimonials`, `Hours`) and the `Band` they sit in. Pages below the hero are built from the theme's shared parts (see Pages in `AGENTS.md`); a block can go inside a `Section` where it fits, with its copy passed in as props.
- `src/i18n/`: enabled locales (`locales.mjs`), the site's words (`translations/<locale>.ts`), the privacy page's text (`privacy/<locale>.astro`), and helpers (`useTranslations`, `getLocale`, `localizeRoute`, `localizePath`).
- `src/content/`: posts (`blog/<locale>/`), projects (`projects/<locale>/`), the docs (`docs/`), authors and FAQs.
- `src/lib/blog.ts`: the only place that maps posts to URLs (`getPosts`, `getPostUrl`); `src/lib/projects.ts` does the same for projects.
- `src/lib/schema.ts`: structured data for search engines (schema.org JSON-LD). One helper per kind of thing: `createLocalBusinessSchema`, `createProductSchema`, `createOrganizationSchema`, `createBlogPostSchema`, `createBreadcrumbSchema`, `createFAQSchema`. Render the result with `<JsonLd schema={...} />` from `src/components/seo/JsonLd.astro`.
- `src/content.config.ts`: Velocity's content collections (Content Layer, `glob()` loaders, Zod from `astro/zod`). The theme's own collections (`projects`, `docs`, in `siteCollections`) and extra blog frontmatter fields (`blogFields`) are in `src/config/collections.ts`, which is merged in; add yours there. Don't edit `content.config.ts` to change the blog schema.
- `src/styles/tokens/` and `src/styles/themes/`: Velocity's design tokens (OKLCH).
- `integrations/`: local Astro integrations: the deploy target, the Pagefind search index, the share images, the favicon and the layout's CSP hashes.
- `component-registry.json`: the list of the components Velocity ships, all of them installed here, with a description and an example each. The components page (`/components`) reads it. You don't need to add your own components to it.

## The site brief

If `.agents/site.md` exists, read it before changing pages, copy or styles: it records what the site is, the look the user asked for, the facts the user gave, and what's still a placeholder. When you change the site, update its Sitemap, Placeholders and Decisions log. The `start-site` skill creates it.

## Velocity's files

These folders hold Velocity's code, which the theme uses as it is: `src/components/ui/`, `src/components/blocks/`, `src/components/layout/`, `src/layouts/`, `src/lib/`, `src/styles/tokens/`, `src/styles/themes/`, `src/styles/global.css`, `src/i18n/ui.ts`, `src/content.config.ts` and `integrations/`. You may change them when a task needs it: no upgrade will replace anything, because the project isn't upgraded with `create-velocity-astro`. Prefer the theme's own files where they do the job, since a change to Velocity's code reaches every page that uses it. `pnpm check:agent` leaves hardcoded text in these folders to Velocity.

The theme's own work is in `src/components/fx/`, `src/components/site/`, `src/views/`, `src/i18n/translations/`, `src/i18n/privacy/`, `src/config/` and `src/styles/theme.css`.

## Before you say you're done

If the site has a brief, every placeholder `check:agent` lists must be in its Placeholders section. Run `pnpm validate`, which ends with `check:agent`, then `pnpm build && pnpm test:e2e` for accessibility and CSP in a real browser. `check:agent` scans the source and the build for raw translation keys, inline scripts and handlers that CSP blocks, broken internal links and anchors, pages that exist in only one language on a multilingual site, forms still on their stubs, hardcoded user-facing text, remaining placeholders, the scaffold's default identity, and pages with more than one `<h1>`; once `pnpm check:agent --write-baseline` has recorded Velocity's files in `.velocity/baseline.json`, it also lists those that changed since. Each finding prints the file, the rule below that it breaks, and the fix. Errors fail; warnings are worth fixing or explaining to the user, and notices are information only. A file that is deliberately single-language can opt out of the hardcoded-text warning with a `velocity-allow-hardcoded` comment, and a page in `src/pages/` can opt out of the one-language-only warning with a `velocity-single-language` comment.

For a change you can see, look at the page on a desktop and a phone width, in dark and in light mode.

## Rules

- **No hardcoded user-facing strings.** Use `const t = useTranslations(locale)` in views and `useTranslations(getLocale(Astro))` in components. Add new strings to `src/i18n/translations/<locale>.ts`, not `src/i18n/ui.ts`. Keys in translations override `ui.ts`, and missing keys fall back to English. `ui.ts` only translates en, es and fr, so for any other locale translate its keys into `translations/<locale>.ts`, as `nl.ts` does (see the `add-locale` skill). A key missing from English renders as the raw key; `pnpm check:agent` reports it with the file and line.
- **Internal links** go through `localizeRoute` or `localizePath`.
- **Placeholders:** never invent facts: prices, phone numbers, addresses, opening hours, testimonials, client logos, statistics, awards or team members. Where the user hasn't given one, write the marker `[[placeholder: what goes here]]` in the copy, and render images through `MediaSlot`, which shows a labelled placeholder until the photo exists. `check:agent` lists every remaining placeholder (`content/placeholder`) and any scaffold identity left in `site.config.ts` or an unset `SITE_URL` (`config/default-identity`). List them all in your handoff.
- **Colours:** use semantic Tailwind classes (`bg-background`, `text-foreground-muted`, `bg-brand-600`) and the theme's tokens, never raw colours. Text keeps 4.5:1 against what's behind it, in light and dark mode; where `AGENTS.md` says a contrast was measured, measure it again after a change.
- **Light and dark mode:** every page has to work in both. Dark-mode styles go under `.dark`; `dark rk-dark-scope` makes a dark island on any page.
- **One width:** the page's content sits in `max-w-6xl`, through `Section`.
- **One `<h1>` per page.** `check:agent` warns when a built page has more (`a11y/multiple-h1`).
- **Static first.** Pages are prerendered. Only Actions, and anything explicitly marked `export const prerender = false`, run on the server. Don't add `output: 'server'`.
- **Markup must be valid HTML.** Astro 7's Rust compiler errors on unclosed tags and won't fix invalid nesting such as `<div>` inside `<p>`. `BaseLayout` owns the only `<main>`.
- **Whitespace:** `compressHTML: true` is deliberate. Don't switch to `'jsx'` without auditing inline text.
- **Imports:** `z` comes from `astro/zod`, never `zod`. Use the `@/` alias for `src/`. Import components by their file path.
- **No client router.** Velocity uses native cross-document view transitions and `prefetch`. Prerendering same-site links on hover (speculation rules, `src/layouts/speculation-rules.json`) is opt-in with `speculation: 'prerender'` in `site.config.ts`; don't turn it on without asking, since analytics, ad pixels and call-tracking tags that aren't prerender-aware can count visits that never happened. When it's on, add `data-no-prerender` to a link whose page must not render early (one that changes state on load). Component scripts call `init()` directly and also listen for `astro:after-swap`, guarded against double init.
- **CSP is on.** Never add `'unsafe-inline'` to script-src or use inline event handlers such as `onclick`. Astro hashes bundled scripts but not `is:inline` ones, so render inline scripts with `<InlineScript code={...} />` (import the source with `?raw`) and pass data through `<script type="application/json">`. For third-party script hosts, call `Astro.csp.insertScriptResource()` in the component that needs them. A page rendered on demand (`prerender = false`, and the 404 on a multilingual site) sends its policy before its components have rendered, so a hash `InlineScript` adds reaches it too late. Velocity puts the hashes of the scripts `BaseLayout` renders inline in the config for you (`integrations/layout-csp.mjs`); for any other inline script on such a page, add its hash to `security.csp.scriptDirective.hashes` in `astro.config.mjs`, and list its hosts under `security.csp.scriptDirective.resources`. `pnpm test:e2e` fails on any CSP violation.
- **Overlays use the platform.** Modals and side panels are `<dialog>` opened with `showModal()` (Dialog, Sheet); menus and anchored panels are `popover` (Dropdown, Popover). Don't hand-roll focus traps, Escape handlers, `role="dialog"` on a div, or scroll locks with `overflow: hidden` on `body`.
- **Motion:** respect `prefers-reduced-motion`. The global rule in `global.css` finishes all animations instantly; a script that animates checks the media query itself, as `Motion` does.
- **Share images:** every page gets a generated card in the project's logo and `branding.colors.themeColor`, including collection pages, so don't add routes for them. A custom `image` prop must point at a real file, or the build fails.
- **Search:** only content inside `data-pagefind-body` is indexed. `BlogLayout` and `PageLayout` set it, and `ProjectView`, `DocsView` and `SearchView` mark their own content; `LandingLayout` doesn't, so mark the content of any new page or layout that search should find.
- **Structured data:** blog posts, breadcrumbs and the `Faq` block add theirs already. Add the rest where it applies, with the helpers in `src/lib/schema.ts`, never a hand-written object. A business people visit or call gets `<JsonLd schema={createLocalBusinessSchema({ type: 'ProfessionalService', openingHours })} />` on the page that shows its address and hours (pick the schema.org type that fits; contact details come from `site.config.ts`). A page that sells one thing at a stated price gets `createProductSchema`. Keep opening hours in one config file and build both the visible hours and the schema from it. State only what the page shows: no ratings or reviews unless real ones are on the page, and leave business data out while the contact details are still placeholders.
- **Fonts:** register families in `fonts` in `astro.config.mjs`. `BaseLayout` renders every registered family and preloads the first. Don't `@import` font CSS.
- **Accessibility is tested.** Routes in `src/config/nav.config.ts` are picked up by `tests/e2e/site.ts` automatically, and each must pass axe WCAG 2 A/AA with no serious or critical violations. Axe runs on each route's default-locale URL, and every route must load in every enabled locale. Every picture gets an `alt` that says what's in it; decorative pictures get `alt=""`.
- **Forms:** `ContactForm` and `NewsletterForm` submit to the Actions in `src/actions/index.ts`. With `RESEND_API_KEY` set they send through Resend (`src/lib/resend.ts`); otherwise they forward JSON to `CONTACT_FORM_ENDPOINT` / `NEWSLETTER_ENDPOINT` when set (`src/lib/form-delivery.ts`); with neither, a production build refuses the submission and the form shows an error, and the dev server logs it and discards it. That discard path carries a `// @velocity-stub contact|newsletter` line, and `pnpm check:agent` warns while it's there and the form's endpoint variable isn't set, also when Resend delivers. See the `connect-forms` skill. Never report a form as working without a real send.
- **Secrets** go through `astro:env` (`env.schema` in `astro.config.mjs`), never `import.meta.env` directly.
