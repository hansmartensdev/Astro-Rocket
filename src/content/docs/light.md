---
title: The light and the animations
description: Aurora's moving light and dots, the glass cards, and Astro Rocket's animations, and how they stay light on a phone.
group: The theme
order: 1
---

## The moving light

Behind the whole page runs a slow, moving light: bands of the site's colour, drawn with a small WebGL shader by `src/components/fx/LightField.astro`, under a fine grid of dots. The bands drift on their own, scrolling moves where the light is brightest, and a soft glow follows the pointer. In dark mode the light is bright; in light mode it's pale.

The hero has a light of its own, drawn the same way, so it looks the same in dark and light mode. The sections let the page's light through, and the second background, `--rk-alt` in `src/styles/theme.css`, is a see-through tint, so the light shows across the whole page.

The light is kept light:

- it runs only on a device with a graphics chip (`src/scripts/gpu.ts`). Without one, and in Lighthouse, the page shows a still light instead and draws nothing;
- it draws at half the screen's resolution, at most 30 frames a second, and only while the tab is visible;
- under reduced motion it draws one still frame.

Keep the graphics-chip check and the reduced-motion rule if you change it. In dark mode the light never gets brighter than `MAX_LUM`, so grey text keeps 4.5:1 over it.

## The glass cards

Elements with `data-spot` are glass: a little see-through, with the light behind them blurred. `src/components/fx/Spotlight.astro` adds a soft light that follows the pointer across them. The tiles and cards on every page have it.

## The animations

The animations are Astro Rocket 2.7's, in `src/components/fx/Motion.astro`:

- when a page loads, the hero's badge, heading, line and buttons slide up one after another, and the header drops in;
- below the hero, sections, tiles and cards rise into view as you scroll to them, once. Tiles in a row come in one after another.

In your own markup:

| Attribute | What it does |
|-----------|--------------|
| `data-reveal` | Rises into view. `left`, `right`, `down` or `scale` set the direction. |
| `data-reveal-delay="1"` to `"4"` | Comes in 100ms to 400ms later, for tiles in a row |
| `data-reveal-children` | Its children come in one after another |
| `data-no-reveal` | Never hidden or moved |

Under reduced motion nothing is hidden or moved, and a jump to an anchor shows the section at once. `motion: false` in the settings turns the animations off.
