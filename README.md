<p align="center"><img src=".github/banner.webp" alt="Astro Rocket: a free Astro theme for web designers and developers. Version 3.0, 3 colours, 4 languages, MIT licence." width="100%"></p>

<p align="center">Check out <a href="https://github.com/hansmartensdev/Astro-Orbit">Astro Orbit</a>, my other theme, with a 3D hero.</p>

# Astro Rocket

A free Astro theme by [Hans Martens](https://hansmartens.dev): a ready-made website for a freelance web designer or developer. A homepage, Services, Projects, a blog, About, Contact and a privacy page, in one of three colours and one of four languages. Put your own name in place of "Astro Rocket" and change the text.

**Demo:** [astrorocket.dev](https://astrorocket.dev). The demo's name, projects and figures are examples.

Astro Rocket 3.0 is built on [Velocity](https://github.com/southwellmedia/velocity) by Southwell Media. Coming from 2.7? The [migration guide](CHANGELOG.md#migrating-from-27) says what moves where.

<p align="center"><img src=".github/colour-blue.webp" alt="The Astro Rocket demo's homepage in blue, the default, in dark mode, on a MacBook and an iPhone." width="49%"> <img src=".github/colour-violet.webp" alt="The same homepage in violet." width="49%"></p>
<p align="center"><sub>Blue and violet: the colour is one setting in <code>src/config/aurora.config.mjs</code>.</sub></p>

## What's in it

- **Astro Rocket 2.7's design, rebuilt:** every page is a hero and then sections, each with the same spacing, a centred heading with a pill above it, 2.7's tiles and cards, one width, and taking turns on two backgrounds. Dark and light mode are the same layout in different colours.
- **A calm page:** no moving light or patterns behind it. The sections take turns on two quiet backgrounds, and cards have an edge in the site's colour and always take the other background from the section they sit in, in both modes. There are no lines between the sections: each has its own background. The footer is dark in both modes.
- **A hero in the site's colour** on every page, the same in light and dark mode: a gradient from the colour's 700 into a very dark shade of it, with a grid of fine lines on every page but the homepage.
- **A floating header** with no background at the top of the page; its capsule comes in as soon as the page scrolls.
- **Three colours:** Blue (the default), Violet or Emerald, set in one file. The logo and the favicon are a badge in that colour: a rocket while the site is called Astro Rocket, the first letter of your site's name once you put in your own, or your own logo.
- **Pages:** a homepage, Services, Projects with a page per project, a blog, About, Contact, Privacy, search, and a components page.
- **Search** with Pagefind: the posts' and projects' topics before anything is typed, then results as cards with filters for posts, projects and pages.
- **Docs** at `/docs/`: how to set up the theme and make it yours, a page for each part. The footer and the demo's announcement bar link to them.
- **Blog:** tags, pages of twelve posts, covers the theme draws from a word and an icon, in the site's colour or the category's, a table of contents beside each post, a reading bar, share buttons, related posts, comments from Giscus or Artalk, and an RSS feed.
- **Projects:** tags, pages of twelve projects, and a page per project, built like a blog post: a gallery of pictures and videos at the top, then its title, facts and links, its text with a table of contents, and the three projects that follow it.
- **Forms:** a contact form and a newsletter with double opt-in under each blog post, both through Resend, with a limit of five submissions a minute per address.
- **2.7's animations:** the hero's parts slide up one after another and the header drops in when a visitor arrives; sections, tiles and cards rise into view as they're scrolled to, cards in a row one after another, and cards already on the first screen rise in just after the hero. Under reduced motion everything shows at once.
- **An announcement bar** above the header. The demo's always shows (`closable: false`); with `closable: true` visitors can close it.
- **70 components** from Velocity (41 UI components, 10 patterns, 15 page sections and more), listed in `component-registry.json` and shown live on the components page.
- From Velocity: Astro 7, Tailwind CSS 4, TypeScript, a strict Content Security Policy, light and dark mode, share images made at build time, structured data and a sitemap.

## Getting started

You need Node.js 22.23.4 or later and pnpm 10.

```bash
git clone https://github.com/hansmartensdev/Astro-Rocket.git my-site
cd my-site
pnpm install
cp .env.example .env
pnpm dev
```

The site runs at http://localhost:4321. Set `SITE_URL` in `.env` and on your host to your site's address: the canonical links, the sitemap, the share images and the newsletter's confirmation link use it.

## Make it yours

1. **Your name and details:** `name`, `description`, `email` and `socialLinks` in `src/config/site.config.ts`. The name is the logo, the favicon's letter and the first line of the hero. The GitHub link in `socialLinks` is the GitHub icon in the header.
2. **Your colour:** `color` in `src/config/aurora.config.mjs`.
3. **Your words:** every word on the pages is in `src/i18n/translations/<language>.ts`, grouped by page: `portfolio` for the homepage, `servicesPage`, `about`, `contact` and so on.
4. **Your projects and posts:** replace the demo's files in `src/content/projects/en/` and `src/content/blog/en/`.
5. **Your own logo,** if you have one: set `letter` to `false` under `branding.logo` in `site.config.ts`, put `logo-full.svg` and `logo-full-dark.svg` in `src/assets/branding/`, and your icon in `public/favicon.svg`.

The demo post "Make Astro Rocket yours" goes through the same steps.

## Settings

The theme's switches are in `src/config/aurora.config.mjs`. Each one is explained in the file.

| Setting | What it does |
|---|---|
| `language` | The site's language: `'en'`, `'es'`, `'fr'` or `'nl'` |
| `color` | The site's colour: `'violet'`, `'blue'` or `'emerald'` |
| `colorSwitch` | `true` shows three dots in the footer for visitors to choose the colour; `false` keeps one; the demo shows it |
| `projects` | `false` removes the projects pages and their menu item |
| `docs` | `false` removes the docs at `/docs/` and the links to them in the footer and the announcement bar. They're for the demo; turn them off on your own site |
| `motion` | `false` turns the animations off |
| `newsletter` | `false` removes the newsletter signup under each blog post |
| `readingProgress` | `false` removes the reading bar from blog posts |
| `backToTop` | `false` removes the back-to-top button with its progress ring |
| `comments` | Comments under posts: `enabled`, `provider` (`'giscus'` or `'artalk'`) and its settings. A post with `comments: false` has none |
| `showcase` | `false` leaves the components page out of the built site; `pnpm dev` still shows it |
| `announcement` | The bar above the header: `show`, `mobile` (`false` hides it on a phone), `closable` (`false` leaves out the close button), an `id`, and its `items`, each with a link and the key of its words in the translations. Give a new announcement a new `id`, so visitors who closed the last one see it |

The rest is where Velocity puts it:

- **The menu, the routes and the header button:** `src/config/nav.config.ts`.
- **The footer:** `src/components/site/SiteFooter.astro`.
- **Light or dark on a first visit:** `defaultTheme` in `site.config.ts`: `'dark'` (the demo), `'light'` or `'system'`.
- **The colour scales:** `src/styles/theme.css`.

## Content

**Posts** are `.md` or `.mdx` files in `src/content/blog/<language>/`; the file name is the address. Besides Velocity's fields (`title`, `description`, `publishedAt`, `author`, `tags`, `image`, `featured`, `draft`), a post takes:

- `category`: `product`, `engineering` or `writing`. It sets the colour of the drawn cover: product in the site's colour, engineering emerald, writing magenta.
- `cover`: the word on the drawn cover.
- `icon`: the icon above that word, a [Lucide](https://lucide.dev/icons) name or a brand mark such as `brand-astro`.
- `comments: false` to hide the comments on that post.

**Projects** are files in `src/content/projects/<language>/`; the file name is the address. The fields are described in `src/config/collections.ts`: `title`, `description`, `category` (`website`, `product` or `open-source`), `year`, `tone`, `tags`, `icon`, an optional `cover` picture with `coverAlt`, a `hero` picture or a `gallery` of pictures and videos for the project's own page, `client`, `services`, `url`, `urlLabel`, `repo`, `featured` and `order`.

The demo post "Writing posts and adding projects" shows both.

**Old addresses** go in `src/config/redirects.mjs`, as `'/old/': '/new/'`. It holds the 25 posts of Astro Rocket 2.7, which go to the blog; a site that never ran 2.7 can empty it.

## Forms

The contact form and the newsletter send through [Resend](https://resend.com). Set these in `.env` and on your host:

| Variable | |
|---|---|
| `RESEND_API_KEY` | Your Resend key |
| `RESEND_FROM_EMAIL` | The sender, on a domain you verified in Resend |
| `RESEND_SEGMENT_ID` | Optional: the segment confirmed subscribers go into |

Contact messages go to `email` in `site.config.ts`. The newsletter is double opt-in: a signup gets an email with a link to `/newsletter/`, and the address goes into Resend's contacts only after the click.

Without Resend, `CONTACT_FORM_ENDPOINT` and `NEWSLETTER_ENDPOINT` forward each submission as JSON to your own endpoint. With neither, a live site refuses a submission instead of losing it, and the form shows an error.

## Languages

A site has one language, `language` in `aurora.config.mjs`: English, Spanish, French or Dutch. The menus, the pages, the forms and their emails, and the privacy page come from `src/i18n/translations/<language>.ts` and `src/i18n/privacy/<language>.astro`. Posts and projects come from the folder for the language. The demo's posts and projects are in English only, so a site in another language starts with an empty blog and projects page.

For several languages on one site, list them in `src/i18n/locales.mjs` (Velocity's multilingual routing); the `velocity-add-locale` skill in `.agents/skills/` walks through it.

## Deploying

The forms run on a server, so the site needs a host that runs one. The build picks its adapter from the host: Vercel, Netlify and Cloudflare are detected, and anything else gets Astro's Node server. `DEPLOY_TARGET` (`node`, `vercel`, `netlify` or `cloudflare`) overrides it. Cloudflare needs its adapter first: `pnpm add @astrojs/cloudflare`.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | The dev server at http://localhost:4321 |
| `pnpm build` | The production build, with the search index |
| `pnpm preview` | Serves the build |
| `pnpm check` | Astro and TypeScript diagnostics |
| `pnpm lint` | ESLint |
| `pnpm test` | Unit tests |
| `pnpm test:e2e` | End-to-end and accessibility tests, after `pnpm build` |
| `pnpm validate` | Lint, check, unit tests, build and `check:agent` |

## Working with AI assistants

`AGENTS.md` and `.agents/velocity.md` tell an AI coding assistant (Claude Code, Codex, Cursor and others) where things are and which rules keep a change in line with the theme. The skills in `.agents/skills/` walk it through common tasks: a new page, a component, content, a language, the forms, a new brand.

## Credits and licence

Astro Rocket is made by [Hans Martens](https://hansmartens.dev), built with [Claude Code](https://www.anthropic.com/claude-code). It's built on [Velocity](https://github.com/southwellmedia/velocity) by [Southwell Media](https://southwellmedia.com), published under the MIT licence.

MIT licence, see [LICENSE](LICENSE).
