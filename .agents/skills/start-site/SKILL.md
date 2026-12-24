---
name: start-site
description: Set up or rebuild this whole site for its owner, from a brief to built, written, accessible pages, replacing the demo's name, facts, testimonials, projects and posts with the owner's own. Use when asked to set up, build or start the site, make it someone's own, replace the demo, or on a first request in a project still named "Astro Rocket". For one new page use add-page; for only a new logo, colour or font use rebrand.
---

# Set up the site

**First, read the Project notes in `AGENTS.md`.** They take priority over the defaults here.

This skill turns the theme's demo into the user's own site in seven steps. Astro Rocket is a website for one freelance web designer or developer: a homepage, Services, Projects, a blog, About, Contact and a privacy page. Detail lives elsewhere: `.agents/components.md` (the components Velocity ships) and the other skills (pages, content, locales, forms, brand). Decisions go into `.agents/site.md`, the brief, so later sessions build on them.

**Rules for the whole run**
- Never invent facts: prices, phone numbers, addresses, years of experience, clients, testimonials, client logos, statistics, awards or projects. Use `[[placeholder: what goes here]]` and list it.
- Keep the theme's design: build below the hero only with `Section`, `SectionHead`, `ProofTile` and `Card` (see Pages in `AGENTS.md`), and change colours through the scale in `src/styles/theme.css`.
- Never delete files outside the demo list in step 3 without listing them and getting a yes.
- Never install packages or browsers without asking. Never commit or deploy.

## 0. Detect the starting state

Read the files; don't ask. Check in this order and take the first match.

| State | Signals | What to do |
|---|---|---|
| Brief exists | `.agents/site.md` exists | Resume. Compare the brief with the site, then continue the Sitemap or apply what the user asked, and update the brief |
| Demo | `name` in `src/config/site.config.ts` is `'Astro Rocket'`, or `author` is `'Hans Martens'` (the theme's maker) | Interview, plan, replace the demo (step 3), build |
| Customized | none of the above | Re-target inside the existing design: keep `src/styles/theme.css` and the existing pages unless the user asks for a change. Ask before removing any page |

## 1. Interview

One message, at most seven questions, skipping any the request or brief already answers:

1. Your name (or your business's name), and what you do: designer, developer, both, something else?
2. Who is the site for: the clients you want to reach?
3. Your services, in a line each, and what a client gets with each.
4. Your facts for About and the homepage: where you're based, how long you've worked, the tools you use. Only what you want shown.
5. Projects and posts: which work to show (title, year, what you did, a link, screenshots), and whether to keep a blog. Any real testimonials, with the client's permission?
6. Contact: the email address messages go to, your social profiles, and whether the forms should send through Resend now.
7. Language (English, Spanish, French or Dutch), light or dark on a first visit, and anything about the look: your own logo, a colour other than the blue.

If the user says "just do it", or nobody is there to answer (a headless run), keep the demo's pages and design, put placeholders where facts are missing, and record every choice under Assumptions.

## 2. Write the brief

Copy `.agents/skills/start-site/brief-template.md` to `.agents/site.md` and fill every heading. Under **Design**, write down what the user said about the look. Set `Status: planned`.

Show the user the sitemap, one line per page. Wait for a go-ahead. In a headless run, continue and flag the assumptions in the handoff.

## 3. Prepare

**Settings** in `src/config/aurora.config.mjs`:
- `language`: the user's language.
- `docs: false` and `showcase: false`: the docs and the components page describe the theme, not the user's site.
- `announcement.show: false`, or new `items` with the user's own announcement and words under `announcement` in the translations.
- `projects`, `newsletter`, `comments`, `readingProgress`, `backToTop`, `motion`: as the brief says; leave them as they are when it says nothing.

**Site details** in `src/config/site.config.ts`, from facts the user gave; ask for any that are missing, never invent them:
- `name` (the logo, the favicon's letter and the hero's first line on the homepage and About), `description`, `author`, `email` (where contact messages go) and `socialLinks` (a GitHub link there is the header's GitHub icon).
- `branding.logo.alt`, and `letter: false` with the user's SVG files if they have their own logo (the `rebrand` skill).
- `defaultTheme`: `'dark'` (the demo), `'light'` or `'system'`.
- `SITE_URL` goes in `.env` and the host's build settings, not in the file.

**Remove the demo's content.** Delete exactly these, once the user's replacements are planned:
- the demo's posts: every file in `src/content/blog/en/` (they're about the theme);
- the demo's projects: every file in `src/content/projects/en/`, and `src/assets/projects/`, whose pictures only the demo's projects use;
- the picture of the demo's homepage on a laptop in the homepage hero, `src/assets/hero/rocket.webp`: once the user's site is built, replace it with their own homepage taken at 1440 × 900 in dark mode on the same laptop frame, or ask;
- Velocity's sample author and FAQ: `src/content/authors/team.json`, `src/content/faqs/general-en.json`;
- the demo's old addresses: empty the `redirects` object in `src/config/redirects.mjs`.

The homepage, the blog and the projects page build without posts or projects: their sections only show when there's something to show.

**Words.** In `src/i18n/translations/<language>.ts` every word of the demo is the demo's: `site.tagline`, `meta`, `announcement`, `portfolio` (the homepage: hero role and lead, services, work with me, testimonials, about and its figures), `servicesPage`, `about`, `contact`, `closingContact`, `blogPage` and `projectsPage`. Step 5 rewrites them. The privacy page's text is in `src/i18n/privacy/<language>.astro`; it describes what the site does with personal data, so keep it in step with the forms and settings. It takes the owner's name and email from `site.config.ts`; its complaint section names the Dutch data protection authority, so for an owner outside the Netherlands, name their country's.

**Look:** apply what the user asked for with the `rebrand` skill. Without a request, keep the blue.

**Photos:** copy the user's screenshots and photos into `src/assets/` with descriptive file names. A project's screenshots go in its `gallery` (see the `add-content` skill). Write alt text from what each picture shows; decorative pictures get `alt=""`. Never use stock or generated images unless the user asks.

## 4. Build

- The pages are already there. Keep the ones the brief keeps; to remove one, delete its view, its wrapper in `src/pages/` and `src/pages/[lang]/`, its route in `src/config/nav.config.ts` and its `navItems` entry, then search for links to it (`localizeRoute('<id>'`).
- A new page: follow `add-page`. Posts and projects: `add-content`. Another language or several at once: `add-locale`.
- Sections without facts: if the user has no testimonials, remove the testimonials section from `src/views/PortfolioHomeView.astro` and its words, rather than keep made-up quotes. Do the same for figures the user didn't give (`portfolio.about`).
- Forms: `connect-forms` if the user wants them to send now. Otherwise say that a live site refuses submissions until Resend or an endpoint is set.
- Check the menu (`navItems`), the header button (`headerConfig.cta`) and the footer (`src/components/site/SiteFooter.astro`) against the brief's pages.

## 5. Write the copy

Real, specific copy in the brief's voice, in `src/i18n/translations/<language>.ts`, in the first person ("Get in touch", "See my work"), stating plain facts. Keep every key the views read: an array the view maps over (services, steps, questions) can grow or shrink, and the page follows. No lorem ipsum. Anything you don't know is `[[placeholder: …]]`, never a plausible guess.

## 6. Verify and hand off

1. `pnpm validate` (lint, `astro check`, unit tests, build, `check:agent`). Fix every error.
2. Reread each view against the brief, and search the source for the demo's names: `grep -rn "Astro Rocket\|Hans Martens\|Alex Morgan\|Sarah Chen\|Bright Studio\|Luma Agency\|Amsterdam\|Your Client Name" src`. What's left is the theme's own code comments, the theme's credit in the footer ("Built with Astro Rocket by Hans Martens"), which stays, or a demo fact to replace.
3. Only if a Playwright browser is already installed (`pnpm exec playwright --version` works and a test run doesn't ask for a download): `pnpm build && pnpm test:e2e` for axe and CSP. Otherwise skip it and say so, with the command; `pnpm exec playwright install chromium` is a download of about 150 MB the user may choose to run.
4. Look at the homepage and one other page on a desktop and a phone width, in dark and light mode.
5. Update the brief: Sitemap statuses, Placeholders (from `check:agent`'s `content/placeholder` findings), Assumptions, Decisions log, and `Status: built`.

End with a handoff: what was built, every placeholder by page, the forms status, the assumptions to confirm, what was skipped and how to run it, and next steps (real screenshots, `SITE_URL`, connecting the forms, `pnpm check:agent --strict` before launch).
