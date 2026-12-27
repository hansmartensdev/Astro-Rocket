---
title: "The Site's Colour"
description: "Astro Rocket comes in violet, blue or emerald, and the colour you pick runs through the whole site. To change it, you change one setting."
publishedAt: 2026-11-25
author: "Hans Martens"
category: product
cover: "your colour"
icon: "palette"
tags: ["Settings", "Design"]
locale: en
---

Astro Rocket comes in three colours: violet, Astro Aurora's, which the demo uses, blue, Astro Rocket 2.7's, and emerald. You pick one in `src/config/aurora.config.mjs`:

```js
color: 'violet', // or 'blue' or 'emerald'
```

The palette button in the header lets a visitor choose between the three as well: it opens a small panel with each colour and its name. The browser remembers the choice for the next page. Set `colorSwitch: false` to take the button away and keep the site in your own colour.

## What follows the colour

Everything that has a colour on the site:

- the logo badge and the favicon
- the buttons and the links
- the hero and the closing band
- the covers the theme draws for posts and projects
- the browser's theme colour
- the laptop picture on the homepage, which has a version for each colour
- the share images, which stay in the colour you set, also when a visitor switches

## In dark and light mode

Each colour is a scale of shades, from very light to very dark, in `src/styles/theme.css`. The site picks a shade for each place, so text keeps its contrast in dark and in light mode: white text sits on the darker shades, and coloured text on a dark page uses the lighter ones.

The hero at the top of each page stays dark in light mode too, in the site's colour.

## A colour of your own

For a colour of your own, change one of the scales in `src/styles/theme.css`, and its hue in `--rk-hue`. The favicon, the share images and the browser's theme colour can't read that file while the site builds, so they take plain values from `src/config/colors.mjs`: the scale's 500, 600, 700 and 800. Change those along with the scale, and measure the contrast again.
