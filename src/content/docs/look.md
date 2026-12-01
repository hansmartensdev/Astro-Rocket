---
title: Colour, fonts and logo
description: The two colours, the typefaces, and the letter logo or your own.
group: Make it yours
order: 2
---

## The colour

`color` in `src/config/aurora.config.mjs` picks one of two colours: `'violet'` (the default), Astro Aurora's violet, or `'blue'`. It colours the whole site: the buttons, the links, the hero, the moving light, the post covers, the logo and the favicon. With `colorSwitch: true`, two dots in the footer let a visitor choose violet or blue. The browser keeps the choice and the privacy page says so; the favicon and the share images stay in the colour of `color`. `colorSwitch: false`, as in the demo, keeps one colour.

Each colour is a scale, `--brand-50` to `--brand-900`, in `src/styles/theme.css`, under `[data-color="violet"]` and `[data-color="blue"]`. `src/config/colors.mjs` holds the 600 and 800 shades of each as hex, for what can't read CSS: the browser's toolbar colour, the share images and the favicon. Change them together with the scale.

In dark mode the light never gets brighter than `MAX_LUM` in `src/components/fx/LightField.astro`, so grey text keeps 4.5:1 over it. Measure the contrast after changing a scale.

## The fonts

Astro Rocket uses Manrope for text, Outfit for headings and JetBrains Mono for code, served from the site itself. They're registered in `fonts` in `astro.config.mjs`, and `src/styles/themes/default.css` maps them (`--theme-font-sans`, `--theme-font-display`, `--theme-font-mono`).

For another font: install its `@fontsource-variable` package, register it in `astro.config.mjs`, and point the theme variable at it. Don't `@import` font CSS.

## The logo

With `letter: true` under `branding.logo` in `site.config.ts`, the logo is the first letter of your `name` in a badge in the site's colour, and the build writes the favicon with the same letter and colour. While `name` is still the theme's own, "Astro Rocket", the badge and the favicon show a rocket instead; put in your own name and they show its first letter.

For your own logo, set `letter` to `false` and put your files in `src/assets/branding/`:

| File | Where |
|------|-------|
| `logo-full.svg` | Your logo with your name, on light backgrounds |
| `logo-full-dark.svg` | The same, on dark backgrounds |
| `logomark.svg`, `logomark-dark.svg` | The mark alone; the share images use it |

Your own favicon goes in `public/favicon.svg`; with `letter: false` the build leaves it alone.
