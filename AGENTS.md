# Agent Guide

Instructions for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this project.

This project is Astro Rocket, a theme by Hans Martens: a ready-made website for a freelance web designer or developer. It's built on Astro Aurora, Hans's other theme, which is built on [Velocity](https://github.com/southwellmedia/velocity) by Southwell Media. Read and follow @.agents/velocity.md before changing code: Velocity's rules apply here too.

Don't run `create-velocity-astro upgrade` on this project: it would replace files the theme has changed.

Step-by-step skills for common tasks are in `.agents/skills/`: `velocity-start-site` (set up or rebuild the whole site from a brief), `velocity-add-page`, `velocity-add-component`, `velocity-add-content`, `velocity-add-locale`, `velocity-connect-forms` and `velocity-rebrand`. If your tool doesn't load skills automatically, read the matching `SKILL.md` before starting the task.

## Project notes

### What the site is

- The demo is a freelancer's website under the name "Astro Rocket". A user puts their own name in `site.config.ts` and changes the text. Demo text states plain facts about a freelancer's work; it doesn't sell the theme, and it has no playful extras. Keep it that way.

### Settings

- The theme's switches are in `src/config/aurora.config.mjs`: `language`, `color`, `colorSwitch`, `projects`, `docs`, `motion`, `newsletter`, `readingProgress`, `backToTop`, `comments`, `showcase` and `announcement`. It's plain JavaScript because `astro.config.mjs` reads it through `nav.config.ts`; keep it that way.
- A setting that turns a page off removes its route from `routes` in `nav.config.ts`, its menu and footer links, and its pages build nothing (`getStaticPaths` returns `[]`). Follow the same pattern for a new switch, and never call `localizeRoute` for a route that may be off without checking the setting first.

### Colour, logo and favicon

- `color` is `'violet'` (Astro Aurora's violet, hue 295, the default), `'blue'` or `'emerald'` (a deep green, hue 163). Every shade of the site's colour comes from the scale and `--rk-hue`; don't write a hue into a component. `BaseLayout` puts it on `<html data-color>`, and `src/styles/theme.css` holds a brand scale for each. `colorSwitch` (off in the demo) adds three dots in the footer (`src/components/site/ColorSwitch.astro`) for a visitor to choose: the choice goes on `<html data-color>`, the browser keeps it as `color` in localStorage, the layout's theme script reads it before the page is drawn, and the privacy pages say so when the switch is on. The favicon and share images stay in `color`.
- `src/config/colors.mjs` holds the 600 and 800 shades of each colour as hex, for what can't read CSS: the browser's `theme-color`, the share images and the favicon. Change them with the scale in `theme.css`.
- With `branding.logo.letter: true` in `site.config.ts`, the logo is the first letter of `name` in a badge (`src/components/site/Monogram.astro`), and `integrations/favicon.mjs` writes `favicon.svg` with the same letter and colour when the site builds. While `name` is still the theme's own, "Astro Rocket", the badge and the favicon show Lucide's rocket instead of the letter (`src/config/brand-mark.mjs`). With `false`, the logo is the user's SVG files in `src/assets/branding/` and the favicon is their own `public/favicon.svg`, which the build leaves alone.

### Languages

- A site has one language, `aurora.language`; `src/i18n/locales.mjs` reads it. The words are in `src/i18n/translations/<language>.ts`, and the privacy page's text in `src/i18n/privacy/<language>.astro`. A new key goes in all four files (en, es, fr, nl); `nl.ts` also carries the strings of Velocity's `ui.ts`, which only translates en, es and fr.
- The site speaks as one person: "Get in touch", "See my work", never "we" or "us", in every language.
- A site's pages are built at the English paths (`/services/`, `/about/`) in every language: `nav.config.ts` drops the site's own language from each route's `slugs`, so the menu never links to a translated address that isn't built. The slugs apply only with several languages listed in `locales.mjs`.
- Posts and projects are read from the folder for the language (`src/content/blog/<language>/`, `src/content/projects/<language>/`). The demo's content is English only.

### Pages

- `src/views/PortfolioHomeView.astro` is the homepage; its copy is under `portfolio`. Services, About, Contact, Privacy and the newsletter confirmation are views too, with their copy under `servicesPage`, `about`, `contact`, `privacy` and `newsletterPage`.
- Every page opens with `RocketHero` (`src/components/site/RocketHero.astro`): the same hero in the site's colour in light and dark mode, with a fine rim along its straight bottom edge. Every page's is a plain gradient (`ground`, 'gradient' by default), without a pattern: the brand's 700 at the top into a very dark shade of the brand (its 900 mixed half with black). Its grid of fine lines is off (`grid`, on only for `ground="band"`). `gradient` on its own fades into black instead; the demo doesn't use it. `ground="band"` gives the closing band's look instead (the brand's 900 with two glows and a grid), and `ground="light"` the near-black ground with its still glows. Its first line on the homepage and About is `siteConfig.name`. A blog post is the exception: it's built as Astro Aurora's post (`src/layouts/BlogLayout.astro`), with the breadcrumbs and the cover at the top, then the category, date and reading time, the title on the left, the description and the author, on the page's own background.
- Below the hero, a page is built only from the shared parts, as Astro Rocket 2.7 was: `Section` (`tone` 'default' or 'secondary'; sections take turns, starting with 'secondary'), `SectionHead` (centred pill, heading and line), `ProofTile` (2.7's tile) and Velocity's `Card` with `data-spot`. One width: `max-w-6xl`. Don't give a page its own section styles, widths or cards; dark and light mode stay the same layout.
- The second background, `--rk-alt` in `theme.css`, is a quiet solid shade with a hint of the site's colour, so the sections take turns (the zebra) in both modes. Nothing moves or glows behind the page or the sections. In dark mode the page's own background (the other half of the zebra, and the ground under posts and projects) is a dark blue-grey (`--background`, L 17%, in `theme.css`), not near-black. Cards (`data-spot`) have an edge in the site's colour, so they stand out from the zebra; in dark mode they're solid and one shade lighter than the sections (`theme.css`), not glass, and nothing drifts behind a row of them. A post's card ends in "Read the post" and a project's in "View the project" (`blogPage.readMore`, `projectsPage.readMore`), with an arrow; the whole card stays one link.
- Buttons: the primary is solid (in the hero, the header and dark mode's project buttons the hero's one light colour, a soft silver with a trace of the site's colour, with a soft gradient, a thin edge and dark text; the hero's heading and the announcement bar's tag are the same silver; on a light page the brand's 600) and has a transparent 1px border, so it's exactly the size of the secondary, which is an outline on a transparent ground (`button.variants.ts`). Outline buttons on the page have an edge in the site's colour in both modes, as the cards, and in light mode their text in the brand's 700 (`theme.css`); in the hero and the closing band their edge and text are light.
- A project's page is built as a blog post (`src/views/ProjectView.astro`): no hero, on the page's own background, so the screenshots never sit on the site's colour. The breadcrumbs, then the `gallery` (`ProjectCarousel`, pictures and videos) where a post has its cover (without a gallery, the `hero` or `cover` picture, or the drawn cover), then the category · year, the title, the description, the facts and the buttons to the site and the code (a solid one and an outline, `post-buttons` in `theme.css`), then the text with its table of contents.
- The blog and the projects each use one catch-all page (`src/pages/blog/[...slug].astro`, `src/pages/projects/[...slug].astro`) for the list in pages of twelve, the tag pages and the single entry; `getBlogPaths` and `getProjectsPaths` in `src/lib/` build the paths.
- The docs are the `docs` collection (`src/config/collections.ts`): one Markdown file per page in `src/content/docs/`, English only, listed by `group` and `order` (`src/lib/docs.ts`); `index` is /docs/. `src/views/DocsView.astro` draws them with RocketHero and a Section. They're linked from the footer and the announcement bar, not the header's menu. They describe the theme, so check every claim in them against the code, and update the page when you change what it describes.
- `/components` is `src/pages/components/[...slug].astro`: each component in a `Specimen`, whose name, description and code come from `component-registry.json`, then the page sections. The groups are in `src/lib/showcase.ts`.

- A post has a floating share bar (`src/components/blog/ShareBar.astro`, after deployvelocity.com): the device's share menu, copy link, X and LinkedIn. It sits outside the sections, so no later section covers it, and it stores nothing.

### Forms

- The contact form and the newsletter are Astro Actions in `src/actions/index.ts`. With `RESEND_API_KEY` they send through Resend (`src/lib/resend.ts`); with an endpoint set they forward JSON there; with neither, production refuses the submission. Keep the refusal: a form that drops a message without saying so is worse than one that shows an error.
- The newsletter signup sits under each blog post (`NewsletterSignup` in `src/components/blog/`, `newsletter` in the settings), not on every page. It's double opt-in: the signup mails a signed link, and `src/pages/api/newsletter.ts` adds the address to Resend only after the click. Keep it that way, and keep `src/i18n/privacy/` in step with what the site does with personal data.
- `src/lib/rate-limit.ts` allows five submissions a minute per address, per server instance.

### The light and the animations

- The theme's effects are in `src/components/fx/`: the page's plain background (`LightField`), the pointer light on cards (`Spotlight`, elements with `data-spot`), the `Ticker`, the `ProjectCover`, the post's table of contents (`PostToc`), `CountUp`, the `AnnounceBar`, `ClosingCta`, `Motion` and `EdgeLight`. Each explains itself at the top of its file.
- Every border between the parts of a page is a lit line that stands still (`EdgeLight`): under the hero, between sections, above the closing band and above the footer. `Section` and `ClosingCta` have it by default (`edge`, or `false` for none) and take turns on where it's brightest (`Section`'s global styles). The first section under the hero draws the hero's edge, because its background covers the hero's own line. The flash that ran over it is gone, to keep the page calm.
- `LightField` is only the page's plain background: the moving light, the still glow, the dot pattern and the sections' veils, dots and glows are gone, to keep the page calm. Don't add a moving or glowing background back without asking. The header is a glass capsule at rest and on scroll (`SiteHeader`).
- The closing band (`ClosingCta`) is centred: its eyebrow, heading, line and buttons. The covers `ProjectCover` draws have the closing band's look (a deep ground in the site's colour, or the post's tone, with two soft glows) and four corner marks, without a grid on the cards; a post's own page, and a project's page without a gallery or picture, show the cover with a grid of fine lines (`grid` on `ProjectCover`, set in `BlogLayout` and `ProjectView`).
- `Motion` (`motion` in the settings) slides the hero's parts up one after another, drops the header in when a visitor arrives (not when moving between the site's pages: `nav-within`, set by the layout's theme script from the referrer), and reveals every piece below the hero as it scrolls into view: each piece of `.prose`, each card and tile, and every other part of a section, which the script marks itself. Each piece waits for itself (a card further down a list doesn't play when the first one does), pieces that come in together follow one another 100ms apart, and what's on the first screen rises in just after the hero. A card moves as one: its title never animates on its own (`data-reveal`, `data-reveal-children`, `data-no-reveal`). Rows of tags (the blog's and the projects' heroes, the search page's topics, the tags under a post) stay still (`data-no-reveal`). It hides nothing under reduced motion, and a jump to an anchor shows the section at once. Keep both.

### The header and the announcement bar

- The bar and the floating header are one sticky block: the bar scrolls away with the page, and the block sticks once the header reaches the top (`top` is minus the bar's height, `--announce-h`, which a ResizeObserver measures). The browser moves both, so they stay joined; don't move the header with a script, which lags on a phone.
- At the top of the page the header has no background at all; its capsule comes in as soon as the page scrolls. Over the hero it is dark in both modes (`dark rk-dark-scope`); in light mode it turns light once the hero has scrolled away under it. SiteHeader's script only toggles these classes.
- The header shows its menu from 1024px (`breakpoint: 'lg'` in `headerConfig`), with Home first. Its search icon opens `/search/` (Pagefind); its GitHub icon is the GitHub link in `siteConfig.socialLinks`, and without one there's no icon.

### Post covers

- `ProjectCover` draws a post's cover from its `cover` word and `icon` (a Lucide name or a brand mark such as `brand-astro`); without an `icon` the category's comes from `src/lib/post-tone.ts`. Product posts are in the site's colour, engineering emerald, writing magenta. A project's cover is drawn the same way, from its title and `icon`; without an `icon` its category's comes from `projectIcon` in `src/lib/projects.ts`. The icon and the word scale with the cover's width (container query units).
