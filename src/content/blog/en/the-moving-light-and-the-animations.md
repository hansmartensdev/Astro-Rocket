---
title: "The Moving Light and the Animations"
description: "What moves in Astro Rocket, and how it stays fast on phones, on computers without a graphics chip and for readers who ask for less motion."
publishedAt: 2026-11-23
author: "Hans Martens"
category: product
cover: "the light"
icon: "sparkles"
tags: ["Design", "Performance"]
locale: en
---

Behind every page of Astro Rocket moves a light in the site's colour, with a fine pattern of dots over it. On the homepage it rises into the hero from below.

## The light

The light is drawn by the graphics chip, with a small program called a shader. Its bands drift on their own, scrolling moves where the light is brightest, and a soft glow follows the mouse.

It's built to stay light:

- It runs only on a device with a graphics chip. A device that would have to draw it with the processor, and the test machines of Lighthouse, see a still version made with CSS.
- It draws at half the screen's resolution, at most 30 times a second, and only while the tab is visible.
- In dark mode it never gets brighter than a set limit, so grey text over it stays readable.

## What else moves

Every animation uses one easing curve, `cubic-bezier(0.16, 1, 0.3, 1)`: it starts fast and comes to rest without bouncing. The system is the one Astro Rocket 2.7 had, in `src/components/fx/Motion.astro`.

- **The hero.** The badge, the heading, the line under it and the buttons slide up 80px one after another, 90ms apart. The heading only rises and doesn't fade, so the page's largest text is there at once.
- **The header.** It drops in from above, 150ms after the hero starts, when you arrive on the site. Moving between its pages, it stays where it is.
- **Sections.** Every heading, block and link below the hero slides up 96px and fades in as it comes into view, once. What's already on the first screen rises in just after the hero. In two-column sections, such as the services, the text and the card come in from their own side; on a phone they come up from below.
- **Cards.** Each card comes in when it comes into view itself; cards that come in together, side by side, follow one another 100ms apart.
- **Posts and projects.** Paragraphs, headings, code and pictures rise 56px one by one as you read, once they're a little way up the screen; a long list comes in item by item.
- **Jumps.** A link to a section further down the page shows that section at once, instead of animating it mid-jump.

Besides these:

- A soft light follows the mouse over cards.
- The row of tools under the homepage hero runs across the screen. Its button stops it.
- On the homepage, the services pass while their heading stays in place, and the projects slide sideways while you scroll.
- In a post, a thin bar along the top of the window fills as you read.

To mark a part of your own, add `data-reveal` (or `data-reveal="left"`, `"right"`, `"down"`, `"scale"`) to it, or `data-reveal-children` to a row. `data-no-reveal` keeps a part still.

## Less motion

When a reader's device asks for reduced motion, the light stands still and everything else appears without moving. The page has the same content either way.

## Switching it off

In `src/config/aurora.config.mjs`, `motion: false` switches off the hero, header and scroll animations, and `readingProgress: false` removes the bar in posts. The light keeps moving either way.
