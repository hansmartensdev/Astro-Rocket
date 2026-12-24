---
title: "The Site's Colour"
description: "Astro Rocket is blue, and that one colour runs through the whole site. To change it, you change one scale."
publishedAt: 2026-11-25
author: "Hans Martens"
category: product
cover: "your colour"
icon: "palette"
tags: ["Settings", "Design"]
locale: en
---

Astro Rocket has one colour: blue, Astro Rocket 2.7's. It's set in `src/config/aurora.config.mjs`:

```js
color: 'blue',
```

## What follows the colour

Everything that has a colour on the site:

- the logo badge and the favicon
- the buttons and the links
- the hero and the closing band
- the covers the theme draws for posts and projects
- the browser's theme colour and the share images

## In dark and light mode

The colour is a scale of shades, from very light to very dark, in `src/styles/theme.css`. The site picks a shade for each place, so text keeps its contrast in dark and in light mode: white text sits on the darker shades, and coloured text on a dark page uses the lighter ones.

The hero at the top of each page stays dark in light mode too, in the site's colour.

## A colour of your own

To change the colour, change its scale in `src/styles/theme.css`, and its hue in `--rk-hue`. The favicon, the share images and the browser's theme colour can't read that file while the site builds, so they take plain values from `src/config/colors.mjs`: the scale's 500, 600, 700 and 800. Change those along with the scale, and measure the contrast again.
