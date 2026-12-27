---
title: Colour, fonts and logo
description: The colour, the typefaces, and the letter logo or your own.
group: Make it yours
order: 2
---

## The colour

`color` in `src/config/aurora.config.mjs` picks one of three colours: `'violet'` (Astro Aurora's, the default), `'blue'` (Astro Rocket 2.7's) or `'emerald'`. It colours the whole site: the buttons, the links, the hero, the cards' edges, the closing band, the post covers, the logo and the favicon.

Each colour is a scale, `--brand-50` to `--brand-950`, in `src/styles/theme.css`, under `[data-color="violet"]`, `[data-color="blue"]` and `[data-color="emerald"]`, with its hue in `--rk-hue`. `src/config/colors.mjs` holds the 500, 600, 700 and 800 shades of each as hex, for what can't read CSS: the browser's toolbar colour and the share images use the 600, and the favicon goes from the 500 to the 700, like the logo's badge. Change them together with the scale.

### The palette button

With `colorSwitch: true` in `aurora.config.mjs` (the demo's setting), a palette button in the header opens a small panel with the three colours, violet, blue and emerald, each with its name and the one in use ticked; a click on one switches the site to it, on every screen. Everything in the site's colour follows at once: the buttons, the pills, the hero's lights, the covers, the closing band, the logo, the browser's toolbar colour and the favicon (the build writes one per colour). The homepage's laptop picture has a version per colour too (`src/assets/hero/rocket.webp`, `rocket-blue.webp` and `rocket-emerald.webp`); only the one in the chosen colour loads. The browser keeps the choice in its local storage while it differs from `color`, and the privacy page says so. Only the share images stay in `color`. Set `colorSwitch: false` to take the button away.

Grey text keeps at least 4.5:1 on the sections and the cards in both modes. Measure the contrast after changing a scale.

The hero, the closing band and the footer stay dark in light mode too. The footer has dark mode's dark ground and its light text, so it's the same in both modes (`src/components/site/SiteFooter.astro`).

## The fonts

Astro Rocket uses Velocity's fonts: Manrope for the text, Outfit for the headings and JetBrains Mono for labels and code, served from the site itself. Headings are weight 500 with the letters a little closer together. The fonts are registered in `fonts` in `astro.config.mjs`, and `src/styles/themes/midnight.css` maps them (`--theme-font-sans`, `--theme-font-display`, `--theme-font-mono`).

For another font: install its `@fontsource-variable` package (or its `@fontsource` package, for a font without a variable version), register it in `astro.config.mjs`, and point the theme variable at it. Don't `@import` font CSS.

## The logo

With `letter: true` under `branding.logo` in `site.config.ts`, the logo is the first letter of your `name` in a badge in the site's colour, and the build writes the favicon with the same letter and colour. While `name` is still the theme's own, "Astro Rocket", the badge and the favicon show a rocket instead; put in your own name and they show its first letter.

For your own logo, set `letter` to `false` and put your files in `src/assets/branding/`:

| File | Where |
|------|-------|
| `logo-full.svg` | Your logo with your name, on light backgrounds |
| `logo-full-dark.svg` | The same, on dark backgrounds |
| `logomark.svg`, `logomark-dark.svg` | The mark alone; the share images use it |

Your own favicon goes in `public/favicon.svg`; with `letter: false` the build leaves it alone.
