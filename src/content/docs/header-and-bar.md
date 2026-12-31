---
title: The header and the bar
description: The header, the menu on a phone, and the announcement bar above them.
group: Make it yours
order: 3
---

## The header

The header floats: a rounded capsule with the page showing around it, holding the logo, the menu, the theme toggle, the search icon, the GitHub icon and the "Get in touch" button. The GitHub icon links to your own GitHub (the GitHub link in `socialLinks` in `site.config.ts`; without one there's no icon); with `showcase` on, as in the theme's demo, it links to the theme's code. The search icon opens the search page (`/search/`). At the top of the page the header has no background, over the hero's colour; once the page scrolls its capsule comes in, a dark tinted glass with the page blurred behind it, dark over the hero in both modes and, in light mode, light once the hero has scrolled away under it. The script in `src/components/site/SiteHeader.astro` only changes its classes; the browser moves it.

The theme toggle switches between light and dark with the new mode growing as a circle out of the button until it covers the page (`src/components/layout/ThemeToggle.astro`). Under reduced motion, or in a browser without view transitions, it simply switches.

From 1024px wide the header shows the menu; narrower screens get a menu button. On a phone, upright (below 640px) or on its side, the search icon and the header's button are hidden: the menu opens as a panel (`src/components/site/MobileMenu.astro`) with a search field, the pages with an icon each, and the header's button.

## The announcement bar

The bar is a capsule above the floating header, in the header's own dark glass, with the hero's colour running behind both; on a page without a hero, in light mode, it's the site's deep 700. Its text is white, each title bold, with a NEW label. It holds one or two announcements. Each is a link with an optional label such as "Demo", a title and a line. Visitors can close it, unless `closable` is `false`.

It's set in `announcement` in `src/config/aurora.config.mjs`:

```js
announcement: {
  show: true,
  mobile: true,
  closable: false,
  id: 'rocket-demo',
  items: [
    { href: 'https://github.com/hansmartensdev/Astro-Rocket', key: 'announcement.first', titleIcon: 'rocket', textIcon: 'star' },
    { href: '/docs/', key: 'announcement.docs', icon: 'book-open' },
  ],
},
```

| Field | What it does |
|-------|--------------|
| `show` | `false` removes the bar. The demo's bar is about the theme: turn it off on your own site. |
| `mobile` | `false` hides it on a phone, below 640px. |
| `closable` | `false` leaves out the close button: the bar always shows, and nothing is kept in the browser. Leave it out, or `true`, for the button. |
| `id` | A closed bar stays closed for this id. Give a new announcement a new id, so visitors who closed the last one see it. |
| `items` | One or two announcements: the link, and the key of its words in the translations (`tag`, `title` and `text`). `icon`, a Lucide name, replaces the label; `textIcon`, a Lucide name, follows the text (the demo's star); `titleIcon`, a Lucide name, comes before the title (the demo's rocket). |

On a phone only the first announcement shows, with its label and title.

## How they move together

The bar and the header are one sticky block. The bar scrolls away with the page, and the block sticks once the header reaches the top.
