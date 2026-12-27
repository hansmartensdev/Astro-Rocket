---
title: "The Site's Colour"
description: "Astro Rocket comes in violet or blue, and the colour you pick runs through the whole site. To change it, you change one setting."
publishedAt: 2026-11-25
author: "Hans Martens"
category: product
cover: "your colour"
icon: "palette"
tags: ["Settings", "Design"]
locale: en
---

Astro Rocket comes in two colours: violet, Astro Aurora's, which the demo uses, and blue, Astro Rocket 2.7's. You pick one in `src/config/aurora.config.mjs`:

```js
color: 'violet', // or 'blue'
```

## What follows the colour

Everything that has a colour on the site:

- the logo badge and the favicon
- the buttons and the links
- the hero and the closing band
- the covers the theme draws for posts and projects
- the browser's theme colour and the share images
- the laptop picture on the homepage, which has a version for each colour

## In dark and light mode

Each colour is a scale of shades, from very light to very dark, in `src/styles/theme.css`. The site picks a shade for each place, so text keeps its contrast in dark and in light mode: white text sits on the darker shades, and coloured text on a dark page uses the lighter ones.

The hero at the top of each page stays dark in light mode too, in the site's colour.

## A colour of your own

For a colour of your own, change one of the scales in `src/styles/theme.css`, and its hue in `--rk-hue`. The favicon, the share images and the browser's theme colour can't read that file while the site builds, so they take plain values from `src/config/colors.mjs`: the scale's 500, 600, 700 and 800. Change those along with the scale, and measure the contrast again.
