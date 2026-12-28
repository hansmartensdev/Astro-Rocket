---
title: The page, the cards and the animations
description: The calm page, the hero, the buttons, the cards and Astro Rocket's animations.
group: The theme
order: 1
---

## A calm page

Behind the page is its own plain background, set by `src/components/fx/LightField.astro`. Nothing moves or glows behind it: the moving light, its still glow and the dot pattern are gone, so the page is calm. The rhythm comes from the sections, which take turns on two backgrounds (the zebra): a `default` section is the page's own background, a `secondary` one the second background, `--rk-alt` in `src/styles/theme.css`, a quiet solid shade with a hint of the site's colour, in both modes.

Every page opens with the same hero, the same in light and dark mode: near-black with a trace of the site's colour, with three still layers. Horizon is the site's colour as a soft wash from the hero's top edge, fading out towards the sides. Over it are faint white dots that fade out towards the foot and the sides; on the homepage they stop just below the heading. And a soft glow in the site's colour: on the homepage behind the buttons and the laptop, on the other pages at the hero's foot, on every screen (`glow={false}` on `RocketHero` removes it). The homepage's hero holds the site's homepage in a browser on a laptop: its lid comes up on its hinge and the laptop zooms in a little as it scrolls into view, while the keyboard, which fades into the hero below the keys, stays still (on a phone held upright it sits still on a deep panel in the site's colour instead), and the tools under it. A blog post's and a project's hero (`entry`) has the breadcrumbs above the pill and a smaller heading sized for a title of a few lines; a post's cover is pulled up over the hero's foot (`overlap`).

The hero's words step down from its heading, which is a near-white silver with a trace of the site's colour; on the homepage and About the heading's second line is set the same way. The pill above the heading is an outline with its words in the mono font: the homepage's starts with a dot that pulses like a light, every other page's with its icon. The blog's and projects' tags in their heroes are outlines too; the chosen tag is filled in the site's colour. All of it keeps 4.5:1.

## No lines between the parts

There are no lines between the parts of a page. The hero, the sections, the closing band and the footer each have their own background, and the change of background marks the border.

In dark mode the page's own background, the darker half of the zebra, is a dark grey with a hint of the site's colour rather than near-black, so the page doesn't feel heavy; the second background and the cards stay a step lighter.

## The buttons

A page has two kinds of button. The primary one is a solid fill in the site's colour with white text, in light and dark mode and in the hero and the header too; on hover it turns a step deeper in light mode and a step lighter in dark mode. The secondary one is an outline in the site's colour, the same edge as the cards, with the page's own text, and the edge a step stronger on hover. Every pill, the tags and the page numbers have the same edge. Both have a 1px border (the primary's is transparent), so a pair is exactly the same size. The closing band keeps its own: a silver first button with dark text and a light outline.

On every button or link, a right arrow slides a little to the right on hover or focus, as the announcement bar's.

## The cards

Cards and tiles (elements with `data-spot`) have an edge in the site's colour, so they stand out from both backgrounds. Their background is always the other of the two backgrounds from what's behind them, in both modes: the second background on the page's own background, the page's own background in a section on the second one, and the other way round again for a card inside a card. The "On this page" box follows it too. Grey text on them keeps at least 4.8:1. `src/components/fx/Spotlight.astro` adds a soft light that follows the pointer across them.

A post's card ends in "Read the post" and a project's card in "View the project", with an arrow that moves a little on hover. The whole card is one link.

The covers the theme draws for posts and projects (`src/components/fx/ProjectCover.astro`) run from the site's bright 500 at the top into its 900 at the foot, or a post's category's colour in the same steps, with a grid of fine light lines that fades out towards the edges, four corner marks, the word and the icon, the same in light and dark mode.

The call to action before the footer (`src/components/fx/ClosingCta.astro`) is a rounded card on the page in the same colours: the site's 500 into its 900, with the same grid, except on a phone held upright, where the band is narrow and the lines would crowd the words. In light mode a deep shadow lifts it off the page.

## The animations

The animations are Astro Rocket 2.7's, in `src/components/fx/Motion.astro`:

- when a page loads, the hero's badge, heading, line and buttons slide up one after another, and the header drops in when a visitor arrives from elsewhere (not when moving between the site's own pages);
- below the hero, every piece of a page rises into view as it's scrolled to, once: each heading, paragraph, list and picture of a post or project, each card and tile, each link and line. Pieces that come into view together, such as cards side by side, follow one another 100ms apart. What's already on the top three-quarters of the first screen fades in and rises just after the hero, one piece after another. Moving to another page, the new page shows at once and its parts come in the same way, as on a first visit.

In your own markup:

| Attribute | What it does |
|-----------|--------------|
| `data-reveal` | Rises into view. `left`, `right`, `down` or `scale` set the direction. |
| `data-reveal-delay="1"` to `"4"` | Comes in 100ms to 400ms later, for tiles in a row |
| `data-reveal-children` | Its children come in one after another |
| `data-no-reveal` | Never hidden or moved |

Rows of tags, in the blog's and the projects' heroes, on the search page and under a post, stay still. Under reduced motion nothing is hidden or moved, and a jump to an anchor shows the section at once. `motion: false` in the settings turns the animations off.
