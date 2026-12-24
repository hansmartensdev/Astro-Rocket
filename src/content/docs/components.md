---
title: Components
description: Velocity's 84 components, the components page, and where to find each one's description.
group: The theme
order: 4
---

Astro Rocket has Velocity's 84 components: 55 UI components, 10 patterns, 15 page sections and more. They're listed in `component-registry.json`, each with a description and an example, and `.agents/components.md` describes them for AI assistants.

The [components page](/components/) shows all 84 live, in the site's colour, in ten groups: form, data display, feedback, overlay, navigation (the navigation menu and the theme toggle), content and layout, marketing, patterns, page parts (the header, the footer, the logo, the hero, the page header, the breadcrumbs and the cookie banner) and the page sections. Find one by name with the search in the hero; on a laptop the index beside the page lists them all. Each has its description and a Preview and a Code tab with the code to copy. `showcase: false` in the settings leaves the page out of the built site; `pnpm dev` still shows it.

The theme's own parts are in `src/components/site/` (the header, the footer, the hero, `Section`, `SectionHead`, `ProofTile`, the cards) and `src/components/fx/` (the light, the animations, the covers). Each explains itself at the top of its file.

Icons are [Lucide](https://lucide.dev/icons): `<Icon name="…" />` takes any name from there, and `src/components/ui/primitives/Icon/brand-icons.ts` adds a few brand marks such as `brand-astro`.
