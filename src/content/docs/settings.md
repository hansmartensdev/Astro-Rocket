---
title: Settings
description: The theme's switches in src/config/aurora.config.mjs, and what each one turns on or off.
group: Start
order: 2
---

The theme's switches are in `src/config/aurora.config.mjs`. Each one has a comment in the file that says what it does.

| Setting | What it does |
|---------|--------------|
| `language` | `'en'`, `'es'`, `'fr'` or `'nl'`: the language of the whole site. See [Languages](/docs/languages/). |
| `color` | `'violet'` (the default), `'blue'` or `'emerald'`: the site's colour. See [Colour, fonts and logo](/docs/look/). |
| `colorSwitch` | `true` shows the palette button in the header, which lets a visitor switch the colour; `false` takes it away. |
| `projects` | `false` removes the projects pages and their menu item. |
| `docs` | `false` removes these docs and the links to them. They're for the theme's demo; turn them off on your own site. |
| `motion` | `false` turns the animations off. See [The page, the cards and the animations](/docs/light/). |
| `newsletter` | `false` removes the newsletter signup under each blog post. |
| `readingProgress` | `false` removes the reading bar from blog posts and docs pages. |
| `backToTop` | `false` removes the round button in the bottom-right corner that goes back to the top, with a ring that fills as the page scrolls. |
| `comments` | Comments under posts, from Giscus or Artalk. See [Posts](/docs/posts/). |
| `showcase` | `false` removes the [components page](/components/) and the footer's "The theme" links from the built site. `pnpm dev` still shows the page. |
| `announcement` | The bar above the header. See [The header and the bar](/docs/header-and-bar/). |

## Turning a page off

A setting that turns a page off does three things: its route leaves `routes` in `src/config/nav.config.ts`, its links leave the menu and the footer, and its page files build nothing. Nothing links to a page that isn't there.
