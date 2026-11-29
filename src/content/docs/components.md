---
title: Components
description: Velocity's 70 components, the components page, and where to find each one's description.
group: The theme
order: 4
---

Astro Rocket has Velocity's 70 components: 41 UI components, 10 patterns, 15 page sections and more. They're listed in `component-registry.json`, each with a description and an example, and `.agents/components.md` describes them for AI assistants.

The [components page](/components/) shows each one live, in the site's colour, with its description and code. `showcase: false` in the settings leaves it out of the built site; `pnpm dev` still shows it.

The theme's own parts are in `src/components/site/` (the header, the footer, the hero, `Section`, `SectionHead`, `ProofTile`, the cards) and `src/components/fx/` (the light, the animations, the covers). Each explains itself at the top of its file.

Icons are [Lucide](https://lucide.dev/icons): `<Icon name="…" />` takes any name from there, and `src/components/ui/primitives/Icon/brand-icons.ts` adds a few brand marks such as `brand-astro`.
