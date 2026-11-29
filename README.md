# Astro Rocket

A free Astro theme for a web designer's or a studio's website: services, projects, a blog and a contact page, in eight colour themes a visitor can switch between, with four font pairs to choose from, in English, French, Spanish or Dutch. Built on [Velocity](https://deployvelocity.com) 2.7 by Southwell Media.

Astro Rocket 3.0 is a new theme: a new design on a current Velocity. It keeps 2.7's name, its eight colour themes and its projects, and brings over most of its features. Coming from 2.7? The [migration guide](CHANGELOG.md#migrating-from-27) says what moves where.

## What's in it

- **Pages:** home, services, projects with a page per project, about, contact, a blog with tag pages, search, and a components page.
- **Design:** a light page with a floating pill header, accent words in italic, and cards in a bento grid; a dark mode beside it. Sections take turns on two background colours.
- **Eight colour themes** (blue, sky, cyan, teal, emerald, indigo, violet, purple), which visitors can switch with the swatches in the header. Text keeps 4.5:1 contrast in every one, light and dark.
- **Four font pairs** (Studio, Editorial, Grotesk, Geometric), served from the site itself. Only the chosen pair is built in.
- **Blog:** a featured post, covers the theme draws from a word and an icon when a post has no picture, a table of contents beside the text, share buttons, related posts, tag pages, a reading-progress bar, and comments from Giscus or Artalk.
- **Forms:** the contact form and a double opt-in newsletter, through Resend, with a rate limit.
- **Effects,** each on its own switch: a running row of tools, a pointer light on cards, a back-to-top button with a progress ring, and a hero heading that types its second line (off in the demo). All of them stand still under reduced motion.
- **Velocity's 70 components** (41 UI components, 10 patterns, 15 page sections and more), listed in `component-registry.json`. The components page shows them live, with their code.
- **Checked:** unit tests, end-to-end tests with axe accessibility checks on each page in the menu, a Content Security Policy, and Velocity's `check:agent`.

## Getting started

You need Node.js 22.23.4 or later and pnpm 10.

```bash
git clone https://github.com/hansmartensdev/Astro-Rocket.git my-site
cd my-site
pnpm install
cp .env.example .env
pnpm dev
```

The site runs at http://localhost:4321. Set `SITE_URL` in `.env` (and on your host) to your site's address: the sitemap, canonical links, share images and the newsletter's confirmation link use it.

## Settings

The theme's switches are in `src/config/rocket.config.mjs`. Each one is explained in the file.

| Setting | What it does |
|---|---|
| `language` | The site's language: `en`, `fr`, `es` or `nl` |
| `font` | The font pair: `studio`, `editorial`, `grotesk` or `geometric` |
| `color` | The colour theme visitors see first |
| `colorSwitch` | The swatches in the header; `false` fixes the site on `color` |
| `announcement` | The bar above the header: its links, its id, and whether it shows on a phone |
| `comments` | Comments under posts: `enabled`, `provider` (`'giscus'` or `'artalk'`) and its settings |
| `effects` | `typing`, `stack`, `spotlight`, `readingProgress` and `backToTop`, each `true` or `false` |
| `showcase` | The components page; `false` leaves it out of the live site |

The rest is where Velocity puts it:

- **Your name, email, links and the site's description:** `src/config/site.config.ts`. `defaultTheme` there sets light, dark or the visitor's system setting.
- **The menu, the header button and the footer:** `src/config/nav.config.ts`.
- **Every word on the pages:** `src/i18n/translations/en.ts`, grouped by page.
- **Colours and type:** `src/styles/themes/rocket.css` and `rocket-colors.css`.

## Content

- **Blog posts:** `src/content/blog/en/`, one `.md` or `.mdx` file per post. The file name is the address. Besides Velocity's fields (`title`, `description`, `publishedAt`, `tags`, `image`, `featured`, `draft`…), a post takes `cover` and `icon` for the drawn cover, and `comments: false` to hide its comments. The demo post "Writing posts" shows them all.
- **Projects:** `src/content/projects/en/`, one file per project. `placeholder: true` marks a demo entry: it shows as a card, without a page. The demo post "Adding your projects" lists the fields.
- **YouTube videos** in a post: `<YouTube id="…" title="…" />` from `@/components/patterns/YouTube.astro`. Nothing loads from YouTube until the reader presses play.
- **Old addresses:** `src/config/redirects.mjs` sends addresses your site no longer has to ones it does. It holds 2.7's old posts, tags and demo projects; remove those lines if your site never ran 2.7.

## Forms

The contact form and the newsletter send through [Resend](https://resend.com). Set these in `.env` and on your host:

| Variable | |
|---|---|
| `RESEND_API_KEY` | Your Resend key |
| `RESEND_FROM_EMAIL` | The sender, on a domain you verified in Resend; defaults to `email` in `site.config.ts` |
| `RESEND_SEGMENT_ID` | Optional: the segment confirmed subscribers go into |

Contact messages go to `email` in `site.config.ts`, with the sender as reply-to. The newsletter is double opt-in: a signup gets an email with a link to `/newsletter/`, and the address goes into Resend's contacts only after the click. Each address can send five submissions a minute.

Without Resend, `CONTACT_FORM_ENDPOINT` and `NEWSLETTER_ENDPOINT` forward each submission as JSON to your own endpoint. With neither, a live site refuses submissions rather than losing them, and `pnpm dev` logs them.

## Deploying

The forms run on a server, so the site needs a host that runs one. The adapter is picked from the host: Vercel, Netlify and Cloudflare are detected, and anything else gets Astro's Node server. Set `DEPLOY_TARGET` (`node`, `vercel`, `netlify` or `cloudflare`) to choose. Cloudflare needs its adapter first: `pnpm add @astrojs/cloudflare`.

The Docker files build the site and serve it with nginx, for a local preview of the pages: `docker compose up --build`, on http://localhost:4321. That container has no server, so the forms don't send from it.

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

## Languages

A site has one language, `language` in `rocket.config.mjs`: English, French, Spanish or Dutch. Every word on the pages, the forms and their emails comes from `src/i18n/translations/<language>.ts`. Posts and projects come from the folder for the language (`src/content/blog/<language>/`, `src/content/projects/<language>/`); the demo's posts and projects are in English, so another language starts with an empty blog and projects page.

For several languages on one site, list them in `src/i18n/locales.mjs` (Velocity's multilingual routing); the `velocity-add-locale` skill (in `.agents/skills/`) walks through it.

## Working with AI assistants

`AGENTS.md` and `.agents/velocity.md` tell an AI coding assistant (Claude Code, Codex, Cursor and others) where things are and which rules keep a change in line with the theme. The skills in `.agents/skills/` walk it through common tasks: a new page, a component, content, a language, the forms, a new brand.

## Credits and licence

Astro Rocket is made by [Hans Martens](https://hansmartens.dev). It's built on [Velocity](https://github.com/southwellmedia/velocity) by [Southwell Media](https://southwellmedia.com). MIT-licensed: see [LICENSE](LICENSE).
