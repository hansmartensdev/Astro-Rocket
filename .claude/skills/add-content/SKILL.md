---
name: add-content
description: Add content to this site, either a blog post or a project with valid frontmatter, or a new content collection (Content Layer, glob loader, Zod schema) with its own pages, URLs, search indexing and share images. Use when asked to write or publish a post, add a project, case study or piece of work, add team members or other structured content, or create a collection.
---

# Add content

**First, read the Project notes in `AGENTS.md`.** They describe this site's own conventions and take priority over the examples here.

Decide what's needed:

- **A blog post:** follow "Add a blog post". The blog already has its pages, tags, feed, search and share images.
- **A project:** follow "Add a project". The projects already have their overview, tag pages and a page per project.
- **A new kind of content**, such as talks or a team: follow "Add a collection".
- **A one-off page** such as Pricing: use the `add-page` skill instead.

Write only facts the user gave. A post or project about the user's work needs their words, dates, links and pictures; where one is missing, write `[[placeholder: …]]` and list it.

## Add a blog post

Create `src/content/blog/<language>/<slug>.md`, or `.mdx` with components. The folder is the site's language (`language` in `src/config/aurora.config.mjs`). The file name becomes the URL slug, so use kebab-case.

The schema is the `blog` collection in `src/content.config.ts`, with the theme's fields from `blogFields` in `src/config/collections.ts`:

```yaml
---
title: "Rebuilding a studio's site in Astro"   # required, at most 100 characters
description: "One sentence for cards, search results and the meta description." # required, at most 200
publishedAt: 2026-11-07                      # required
updatedAt: 2026-11-20                        # optional
author: "Jane Doe"                           # the user's name; without it the post says "Team"
category: engineering                        # product (the site's colour), engineering (emerald) or writing (magenta)
cover: "studio rebuild"                      # optional: the word on the drawn cover, at most 30 characters; without it, the category's name
icon: "brand-astro"                          # optional: a Lucide name or a brand mark; without it, the category's icon
tags: ["Astro", "Performance"]               # defaults to []; each tag has its own page
featured: false                              # featured posts lead the blog page
draft: false                                 # true shows the post in dev only
comments: false                              # optional: hides the comments on this post
image: ../../../assets/blog/studio.jpg       # optional: a picture in place of the drawn cover, and the share image
imageAlt: "The studio's new homepage"        # required whenever image is set
locale: en                                   # match the folder
---
```

- The layout renders `title` as the page's `<h1>`, so start the body at `##` and don't skip heading levels. The `##` and `###` headings make the post's table of contents.
- The theme draws each post's cover from `cover`, `icon` and `category` (`ProjectCover`, `src/lib/post-tone.ts`). An `image` is optional.
- A post's screenshots stay in its text: put them in `src/assets/` so Astro optimizes them, and give every image alt text.
- In MDX, import components by file path, such as `import Badge from '@/components/ui/data-display/Badge/Badge.astro';`. Check that the file exists first. A component used inside a post must not carry an inline `<style>` block: posts render after the page's Content Security Policy is made (`deferRender`), so the block's hash can be missing and the browser blocks it. Put its styles in a stylesheet the layout imports, or use Tailwind classes.
- The post gets its URL, the blog list, its tag pages, the RSS feed, search, its share image and E2E coverage automatically.

Link to posts only through `src/lib/blog.ts`: `getPosts(locale)` for lists, which excludes drafts in production and sorts newest first, and `getPostUrl(post)` for links. Never build `/blog/...` URLs by hand, because the locale prefix and slug rules live there.

## Add a project

Create `src/content/projects/<language>/<slug>.md`. The schema is the `projects` collection in `src/config/collections.ts`, where every field is explained:

```yaml
---
title: "Studio website"                      # required, at most 100 characters
description: "One sentence for the card, the page and the meta description." # required, at most 200
category: website                            # website, product or open-source: the filter on the overview
year: 2026                                   # required
tone: violet                                 # the drawn cover's colour: violet (the site's colour), magenta or emerald
icon: "palette"                              # optional: the icon on the drawn cover
client: "Studio Name"                        # optional: shown in the facts
services: ["Web Design", "Web Development"]  # shown in the facts
tags: ["Astro", "Client Work"]               # each tag has its own page, /projects/tag/<tag>/
url: "https://studio.example"                # optional: the live site
urlLabel: "View the site"                    # optional: the words on that button
repo: "https://github.com/…"                 # optional: the code
gallery:                                     # optional: the pictures and videos at the top of the project's page
  - src: "../../../assets/projects/studio-home.jpg"
    alt: "The studio's homepage in dark mode, on a laptop"
  - video: "/videos/studio.mp4"              # a file in public/
    poster: "../../../assets/projects/studio-video.jpg"
    alt: "What the video shows"
featured: false                              # the project shown large at the top of the overview
order: 0                                     # lower comes first
draft: false
locale: en
---
```

- A project's screenshots and videos go in its `gallery`, not in its text. Without a gallery, the page shows `hero` or `cover` (optional pictures in `src/assets/`, with `coverAlt`), and without those the cover the theme draws.
- The body is the write-up, starting at `##`; its headings make the table of contents.
- Link to projects through `src/lib/projects.ts` (`getProjects`, `getProjectUrl`), never by hand.

## Add a collection

### 1. Define it

Add the collection to `siteCollections` in `src/config/collections.ts`, which is merged into `src/content.config.ts`. Don't reuse the names `blog`, `pages`, `authors`, `faqs`, `projects` or `docs`.

```ts
const talks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/talks' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(100),
      description: z.string().max(200),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      order: z.number().default(0),
      draft: z.boolean().default(false),
      locale: z.enum(['en', 'es', 'fr', 'nl']).default(defaultLocale),
    }),
});

export const siteCollections = { projects, docs, talks };
```

- Import `z` from `astro/zod`, never from `zod`.
- Use `pattern: '**/*.json'` for data without a body, such as team members.
- Keep a `locale` field and store entries in `src/content/<collection>/<locale>/`, like the blog and the projects.
- Run `pnpm astro sync` to generate the collection's types.

If the entries only appear inside an existing page, such as a team on About, stop here. Read them in that page's view with `getCollection()`, filtered by locale.

### 2. Give it URLs in one place

Create `src/lib/<collection>.ts`, modelled on `src/lib/projects.ts`, as the only code that maps entries to URLs and builds their paths. Add the route to `routes` in `src/config/nav.config.ts`, such as `talks: { path: 'talks' }`. The entry pages live in a folder, so the route can't have translated `slugs`. If a setting turns the collection off, follow the pattern in `AGENTS.md` (Settings).

### 3. Add the pages

Model them on the projects: one catch-all page, `src/pages/talks/[...slug].astro` (and `src/pages/[lang]/talks/[...slug].astro`), for the list, the tag pages and each entry, with the views modelled on `src/views/ProjectsIndexView.astro` (RocketHero, then a Section of cards) and `src/views/ProjectView.astro` (built as a post).

- The view renders the body with `const { Content } = await render(entry);` from `astro:content`, and links with your URL helper.
- Search indexes only content inside `data-pagefind-body`, which `LandingLayout` doesn't set: mark the entry's text with it, as `ProjectView` does.
- Pass `image={entry.data.cover?.src}` to use the cover as the share image. Otherwise every page gets a generated one, so don't add share-image routes.
- Add the list page's words and a `navItems` entry as described in the `add-page` skill.

### 4. Cover the entry pages in E2E

The list route is tested automatically because it's in `routes`. Entry pages aren't. Add a spec such as `tests/e2e/<collection>.spec.ts`, modelled on `tests/e2e/projects.spec.ts`, that visits each entry URL and runs the same axe check as `tests/e2e/pages.spec.ts`.

## Check your work

1. Run `pnpm validate`. Invalid frontmatter and missing images fail the build with the entry and field named. It ends with `check:agent`, which reports raw translation keys, CSP problems, broken internal links and placeholders, with the file, the rule and the fix for each. Fix everything it reports.
2. Run `pnpm build && pnpm test:e2e` for the axe and CSP checks. If Playwright has no browser, ask before running `pnpm exec playwright install chromium`.
3. Open the new pages in the dev server, in dark and light mode, and search for a phrase from the new content on the built site (`pnpm preview`) to confirm it's indexed. Drafts are visible in dev but missing from the build.
