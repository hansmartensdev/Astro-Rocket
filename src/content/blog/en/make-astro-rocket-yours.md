---
title: "Make Astro Rocket Yours"
description: "Your name, your text and your logo: the files that turn the demo into your website."
publishedAt: 2026-11-26
author: "Hans Martens"
category: product
cover: "make it yours"
icon: "user-pen"
tags: ["Getting Started", "Settings"]
locale: en
---

The demo is called Astro Rocket. Put your own name in its place, change the text, and the site is yours. Three files do almost all of it.

## Your name: site.config.ts

`src/config/site.config.ts` holds your name, the site's description, your email address and your social links.

```ts
name: 'Your Name',
description: 'One sentence about you, for search engines.',
email: 'you@example.com',
```

The name fills the whole site. It's the heading on the homepage ("Your Name — Web Designer & Developer"), the logo in the header and the footer, the favicon, the page titles and the share images.

## Your text: translations/en.ts

Every other line on the site is in `src/i18n/translations/en.ts`, grouped by page and section in the order they appear. A comment above each group says where it shows.

Lists grow and shrink with what you put in them. Take a service, a card, a quote or a question out of its list, and the section closes up without a gap.

The role under your name is `portfolio.hero.role`. A developer writes "Developer", a designer "Web Designer".

## Your logo

The logo is the first letter of your name, white on a rounded square in the site's colour, and the favicon is the same badge. The site draws the favicon when it builds, so it follows your name and colour by itself.

To use your own logo instead, set `letter: false` under `branding.logo` in `site.config.ts`. Then put your logo files in `src/assets/branding/` (`logo-full.svg`, and `logo-full-dark.svg` for dark mode) and your own icon in `public/favicon.svg`.

## The demo bar

The bar above the header says the site is a demo of Astro Rocket. Switch it off in `src/config/aurora.config.mjs`:

```js
announcement: {
  show: false,
```

## Your work and your posts

The projects are in `src/content/projects/en/`, the posts in `src/content/blog/en/`. [Writing Posts and Adding Projects](/blog/writing-posts-and-adding-projects/) explains their fields.
