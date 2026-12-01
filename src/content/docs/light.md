---
title: The light and the animations
description: Aurora's moving light and dots, the glass cards, and Astro Rocket's animations, and how they stay light on a phone.
group: The theme
order: 1
---

## The moving light

Behind the whole page runs a slow, moving light, drawn with a small WebGL shader by `src/components/fx/LightField.astro`. In dark mode it's calm, after deployvelocity.com: a near-black ground with a wide band and a thin, light beam in two tints of the site's colour, lit in one place at a time; scrolling turns the bands and moves where the light is, and a soft glow follows the pointer. Each section lies over it as a dark veil, posts and project write-ups on a darker reading veil, so text stays readable. In light mode the light is a pale wash.

Every page but the homepage opens with a hero in the closing band's look (`ground="band"`, the default on `RocketHero`): the site's deep colour with a glow at the top right and the bottom left and a grid of fine lines. With `ground="light"` the hero draws its own light instead: one soft ribbon and a lighter beam that drift through each other and slowly bend, on a near-black ground darker at the sides, with the dots high in the middle, a grid of lines lower down and a tinted strip under the tools. Its heading can end in a highlighted line (`highlight` on `RocketHero`). The demo's homepage uses `gradient` instead, as Astro Rocket 2.7's hero: the brand's 600 shade at the top through dark violet into black, with a grid of fine lines and no moving light.

The hero has a light of its own, drawn the same way, so it looks the same in dark and light mode. The sections let the page's light through, and the second background, `--rk-alt` in `src/styles/theme.css`, is a see-through tint, so the light shows across the whole page.

The light is kept light:

- it runs only on a device with a graphics chip (`src/scripts/gpu.ts`). Without one, and in Lighthouse, the page shows a still light instead and draws nothing;
- it draws at half the screen's resolution, at most 30 frames a second, and only while the tab is visible;
- under reduced motion it draws one still frame.

Keep the graphics-chip check and the reduced-motion rule if you change it. In dark mode the light never gets brighter than `MAX_LUM`, so grey text keeps 4.5:1 over it.

## The lit borders

Every border between the parts of a page, under the hero, between sections, above the closing band and above the footer, is a lit line in the site's colour, brightest in one place, with a short flash of light that runs over it every seven seconds in dark mode. In light mode the line stands still. `src/components/fx/EdgeLight.astro` draws it. The borders take turns on where the line is brightest and when it flashes, so they don't flash together. `edge={false}` on a `Section` or on `ClosingCta` leaves a border plain. Under reduced motion the line stands still.

## The glass cards

Elements with `data-spot` are glass: a little see-through, with the light behind them blurred. `src/components/fx/Spotlight.astro` adds a soft light that follows the pointer across them. The tiles and cards on every page have it.

## The animations

The animations are Astro Rocket 2.7's, in `src/components/fx/Motion.astro`:

- when a page loads, the hero's badge, heading, line and buttons slide up one after another, and the header drops in when a visitor arrives from elsewhere (not when moving between the site's own pages);
- below the hero, every piece of a page rises into view as it's scrolled to, once: each heading, paragraph, list and picture of a post or project, each card and tile, each link and line. Pieces that come into view together, such as cards side by side, follow one another 100ms apart. What's already on the first screen rises in just after the hero.

In your own markup:

| Attribute | What it does |
|-----------|--------------|
| `data-reveal` | Rises into view. `left`, `right`, `down` or `scale` set the direction. |
| `data-reveal-delay="1"` to `"4"` | Comes in 100ms to 400ms later, for tiles in a row |
| `data-reveal-children` | Its children come in one after another |
| `data-no-reveal` | Never hidden or moved |

Under reduced motion nothing is hidden or moved, and a jump to an anchor shows the section at once. `motion: false` in the settings turns the animations off.
