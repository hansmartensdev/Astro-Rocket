---
title: The page, the cards and the animations
description: The calm page, the lit borders, the cards and Astro Rocket's animations.
group: The theme
order: 1
---

## A calm page

Behind the page is its own plain background, set by `src/components/fx/LightField.astro`. Nothing moves or glows behind it: the moving light, its still glow and the dot pattern are gone, so the page is calm. The rhythm comes from the sections, which take turns on two backgrounds (the zebra): a `default` section is the page's own background, a `secondary` one the second background, `--rk-alt` in `src/styles/theme.css`, a quiet solid shade with a hint of the site's colour, in both modes.

Every page opens with the same hero (`ground="gradient"`, the default on `RocketHero`): the site's 700 shade at the top, without a pattern (`grid` on `RocketHero` adds a grid of fine lines); it fades into a very dark shade of the site's colour (its 900 mixed half with black). `gradient` on its own fades into black instead. `ground="band"` gives it the closing band's look, and `ground="light"` a near-black ground with two still glows. Its heading can end in a highlighted line (`highlight` on `RocketHero`).

## The lit borders

Every border between the parts of a page, under the hero, between sections, above the closing band and above the footer, is a lit line in the site's colour, brightest in one place. It stands still. `src/components/fx/EdgeLight.astro` draws it. The borders take turns on where the line is brightest. In dark mode a section's line grows out from its bright spot once, as the section scrolls into view; under reduced motion it's simply there. `edge={false}` on a `Section` or on `ClosingCta` leaves a border plain.

In dark mode the page's own background, the darker half of the zebra, is a dark blue-grey rather than near-black, so the page doesn't feel heavy; the second background and the cards stay a step lighter.

## The buttons

A page has two kinds of button. The primary one is solid: on a light page in the site's 600, in the hero, the header and dark mode's project buttons the hero's soft silver (a light grey with a trace of the site's colour) with a soft gradient, a thin edge and dark text. The hero's heading and the announcement bar's tag are the same silver, so the light parts of the hero match. The secondary one is an outline on a transparent ground. Both have a 1px border (the primary's is transparent), so a pair is exactly the same size. Outline buttons on the page have an edge in the site's colour in both modes, and in light mode their text too; in the hero and the closing band they're light.

## The cards

Cards and tiles (elements with `data-spot`) have an edge in the site's colour, so they stand out from both backgrounds. In dark mode they're solid and one shade lighter than the sections; grey text on them keeps at least 6.9:1. `src/components/fx/Spotlight.astro` adds a soft light that follows the pointer across them.

A post's card ends in "Read the post" and a project's card in "View the project", with an arrow that moves a little on hover. The whole card is one link.

The covers the theme draws for posts and projects (`src/components/fx/ProjectCover.astro`) have the "Let's talk" band's look, a deep ground in the site's colour with two soft glows, and four corner marks, the word and the icon. On the cards they have no grid; a post's own page, and a project's page without a gallery or picture, show the cover with a grid of fine lines. In light mode the cover is the same band two steps lighter (the ground halfway between the brand's 600 and 700), so it doesn't sit as a dark block on the light page; the word, the icon and the marks stay white.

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

Rows of tags, in the blog's and the projects' heroes, on the search page and under a post, stay still. Under reduced motion nothing is hidden or moved, and a jump to an anchor shows the section at once. `motion: false` in the settings turns the animations off.
