---
title: Projects
description: Adding a project, its fields, its page, and the projects on the homepage.
group: Content
order: 3
---

Projects are files in `src/content/projects/<language>/`. The file name is the address: `src/content/projects/en/my-shop.md` is `/projects/my-shop/`. The text under the fields is the project's page.

## The fields

The fields are described in `src/config/collections.ts`:

| Field | What it is |
|-------|------------|
| `title` | The project's name |
| `description` | One sentence for the card, the page and search engines |
| `category` | `website`, `product` or `open-source` |
| `year` | The year |
| `tone` | The colour of the drawn cover when there's no picture: `violet` (the site's colour), `magenta` or `emerald` |
| `icon` | The icon above the name on the drawn cover: a [Lucide](https://lucide.dev/icons) name, or a brand mark such as `brand-astro`. Without it the category's icon is used: a globe for a website, a package for a product, code for open source |
| `tags` | Topics; each has its own page, `/projects/tag/<tag>/` |
| `cover`, `coverAlt` | A picture for the card, in `src/assets/`, and what it shows |
| `hero` | A picture for the project's own page when it has no `gallery` |
| `gallery` | Pictures and videos shown one at a time under the project's hero (see below) |
| `client` | The client or owner, in the facts |
| `services` | What was done, in the facts |
| `url`, `repo` | The live site and the code: the two buttons under the title |
| `urlLabel` | The words on the first button, such as `View the demo`; without it, the button says "Visit the site" in the site's language |
| `featured`, `order` | Featured projects come first, then by `order`, lower first |
| `draft` | `true` keeps it off the site |

## The gallery

A project's page opens with a hero, as every page does: the breadcrumbs, the category, the title, the description and the buttons to the site and the code. Under it is a card with the gallery at the top and the project's facts under it, then the text. Each slide is a picture in `src/assets/` or a video in `public/`:

```yaml
gallery:
  - src: ../../../assets/projects/my-shop-home.jpg
    alt: The shop's homepage
  - video: /videos/my-shop.mp4
    poster: ../../../assets/projects/my-shop-video.jpg
    alt: Ordering a product, from the basket to the payment
```

- The paths of pictures and posters are relative to the project's file; a video's path starts at `public/`.
- One large picture shows at a time, on a neutral grey panel with a faint white light from the top and from both bottom corners (a light grey in light mode), with the previous and next buttons, a count and a pause button at its foot, and a row of small pictures under it to jump to one. With one picture there are none of these.
- A visitor swipes, uses the buttons, taps a small picture, or uses the arrow keys once the gallery has focus.
- It moves on to the next picture by itself every five seconds and starts again after the last. It waits while someone uses the keyboard in it, while a video plays, while it's off the screen and while the tab is hidden; with reduced motion it doesn't move by itself.
- The first picture loads at once and the others when they're needed. A video loads nothing until it's played, shows its poster until then, and stops when the gallery moves on.
- The whole gallery fits on the screen under the header, on a phone, a tablet and a laptop.
- Without a `gallery`, the page shows the `hero` or `cover` picture, and without a picture, the drawn cover.

The demo's Astro Rocket project has a gallery of two pictures: the homepage and the projects.

## Where projects show

- The homepage shows the first three, in one row.
- `/projects/` shows them all, three to a row and twelve to a page, with the tags above.
- A project's page shows its facts, its links, its gallery or cover, its text with a table of contents, and up to three more projects, three in a row.

`projects: false` in the settings removes all of it.
