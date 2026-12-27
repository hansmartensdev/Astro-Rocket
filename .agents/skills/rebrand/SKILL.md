---
name: rebrand
description: Rebrand this site with a new colour, fonts, logo, favicon, site name and share-image colour, keeping the theme's contrast in light and dark mode. Use when asked to change the brand, colours, typography, logo or site name, or to make the site match a style guide. To set up or rebuild the whole site, use start-site.
---

# Rebrand the site

**First, read the Project notes in `AGENTS.md`.** They describe this site's own conventions and take priority over the examples here.

The theme has three colours, `color: 'violet'` (the default), `'blue'` or `'emerald'` in `src/config/aurora.config.mjs`, and every shade of the chosen one comes from its scale in `src/styles/theme.css`. The hero, the header over it, the buttons, the cards' edges, the closing band, the drawn covers, the logo's badge and the favicon all follow that scale. Make every change in the theme's files: `src/styles/theme.css`, `src/config/colors.mjs`, `src/config/aurora.config.mjs`, `src/config/site.config.ts`, `astro.config.mjs`, `src/assets/branding/` and `public/favicon.svg`. The tokens in `src/styles/themes/` and `src/styles/tokens/` are Velocity's; override them in `theme.css`, which loads last, instead of editing them.

## 1. Light or dark on a first visit

Set `defaultTheme` in `src/config/site.config.ts`: `'dark'` (the demo), `'light'`, or `'system'` to follow the visitor's operating system. Visitors can still switch with the toggle, and every page works in both modes.

## 2. Change the colour

The scales are the blocks under `:root, [data-color="violet"]`, `[data-color="blue"]` and `[data-color="emerald"]` near the top of `src/styles/theme.css`, each with `--rk-hue` and `--brand-50` to `--brand-950`, each an OKLCH value.

1. Convert the brand's hex colour to OKLCH and take its hue (the h value, 0 to 360).
2. Set `--rk-hue` to it, and change the hue of every `--brand-*` step to match, keeping each step's lightness and chroma. The scale is set step by step, so Velocity's `--brand-hue` has no effect here. Keep the 500 bright and the 700 to 950 deep: the band and the covers start at the 500 and run into the deep shades, and their white and silver text is measured against them. The hero's Horizon and glow are the 500 too, the pill's icons the 400, and the primary buttons the 600 with white text.
3. Convert the new 500, 600, 700 and 800 to hex and put them in `src/config/colors.mjs`. They're for what can't read CSS: the favicon (the 500 into the 700), the browser's `theme-color` and the share images (the 600, through `branding.colors.themeColor` in `site.config.ts`).

You can keep the name `'violet'`, `'blue'` or `'emerald'` for the new scale: it's only the key that links `aurora.config.mjs`, `theme.css` and `colors.mjs`. To give it its own name, rename the key in all three places, in the `color` type at the top of `aurora.config.mjs`, in the palette button's list (`src/components/site/ColorToggle.astro`), the theme script (`src/layouts/theme-script.js`), the homepage's laptop pictures (`heroShots` in `PortfolioHomeView`) and the button's words (`colourSwitch.to` in the translations). With a single brand colour, set `colorSwitch: false`.

- Yellow, lime and cyan hues (about 85 to 200) look much lighter at the same OKLCH lightness, so white text on them loses contrast.
- Where `AGENTS.md` says a contrast was measured (the hero's words, the pill, the closing band's eyebrow and line, the covers' words, the announcement bar), measure it again in the new colour, on a desktop and a phone, in light and dark mode. Every text needs 4.5:1. Adjust the steps' lightness, not the components.
- The second background (`--rk-alt`), dark mode's page (`--background`) and the footer mix in `--rk-hue`, so they follow by themselves.

## 3. Change the fonts

The theme uses Velocity's `midnight.css` font tokens: Manrope for text (`--theme-font-sans`), Outfit for headings (`--theme-font-display`) and JetBrains Mono for labels and code (`--theme-font-mono`). They're registered in `fonts` in `astro.config.mjs` with the `fontsourceVariable()` helper, which self-hosts an installed `@fontsource-variable/*` package. `BaseLayout` renders every registered family and preloads the first two (the text and heading fonts), so put the body font first and the heading font second.

1. Ask before installing a package, then install it: `pnpm add @fontsource-variable/inter`. The helper only reads variable packages. For a family with no variable build, use `fontProviders.fontsource()` or `fontProviders.google()`, as the comment above the helper describes.
2. Register it, copying the weight range from `font-weight` in the package's `index.css`:

   ```js
   fonts: [
     fontsourceVariable({ name: 'Inter', pkg: 'inter', cssVariable: '--font-inter', weight: '100 900', fallbacks: ['sans-serif'] }),
     // …the other families
   ],
   ```

3. Point the font tokens at it in `src/styles/theme.css`:

   ```css
   :root {
     --theme-font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
     --theme-font-display: var(--font-inter), var(--theme-font-sans);
   }
   ```

4. Remove any family you stop using from `fonts` and uninstall its package. Override every token that still names a removed family (`--font-manrope`, `--font-outfit`, `--font-jetbrains-mono`); otherwise that font stack becomes invalid and the text falls back to the browser default.
5. A wider font can push the hero's heading onto more lines: check the homepage hero on a phone, and the pill's height on a laptop (see Pages in `AGENTS.md`).

Don't `@import` font CSS or add `<link>` tags for font services. CSP only allows styles from the site itself, and the preload depends on the Fonts API.

## 4. The logo and favicon

**A letter badge** (`branding.logo.letter: true`, the default): the logo is the first letter of `name` in a badge in the site's colour (`src/components/site/Monogram.astro`), and the build writes `favicon.svg` with the same letter and colour (`integrations/favicon.mjs`). While `name` is still "Astro Rocket", both show a rocket instead (`src/config/brand-mark.mjs`). Nothing else to do.

**The user's own logo:** set `branding.logo.letter` to `false` and replace the files in `src/assets/branding/`, keeping their names:

| File | Used for |
|------|----------|
| `logo-full.svg`, `logo-full-dark.svg` | The logo in the header, with the name in it, on light and dark backgrounds |
| `logomark.svg`, `logomark-dark.svg` | The icon; `logomark-dark.svg` is also the logo on the generated share images |

- The SVGs are rendered inline, so they can use `currentColor` and `var(--logo-accent, #hex)` to follow the theme.
- Keep a `viewBox`, because share images read it for the aspect ratio.
- Use presentation attributes such as `fill="…"`. Remove `<style>` blocks, `<script>` and event attributes, because CSP blocks them in inline markup. Design-tool exports often contain them.
- Share images draw the logo on a dark card, so make sure `logomark-dark.svg` reads well on black.
- Put the user's icon in `public/favicon.svg` (the path is `branding.favicon.svg`); with `letter: false` the build leaves it alone.

Set `branding.logo.alt` to the brand name.

## 5. Update the site details

In `src/config/site.config.ts`:

- `name`: page titles, the logo, the hero's first line on the homepage and About, the web manifest, structured data, and the share images.
- `description`, `author`, `email`, `socialLinks` (a GitHub link there is the header's GitHub icon), and the optional `phone`, `address` and `twitter`: replace the demo's values with the user's, or leave the optional ones out.
- `branding.colors.themeColor` follows `colors.mjs`; `branding.colors.backgroundColor` (hex) is the PWA splash screen.

Then search for the demo's name: `grep -rn "Astro Rocket" src/config src/i18n/translations src/components/site`. What's left in a code comment is the theme's; anything a visitor sees is to replace.

## 6. Use semantic classes

When restyling pages or components, use semantic classes such as `bg-background`, `text-foreground-muted`, `border-border` and `bg-brand-600`. Never use raw colours such as `bg-orange-500`, `#f94c10` or `text-[oklch(…)]`, because they ignore the theme and dark mode. If the design needs a role the theme doesn't have, define a token for it in `src/styles/theme.css`, with `--rk-hue` for a tint of the site's colour, rather than hardcoding the value.

## 7. Check your work

1. Run `pnpm validate`.
2. Run `pnpm build && pnpm test:e2e`. Axe fails on colours with too little contrast in the pages it checks, and the suite fails on any CSP violation. If Playwright has no browser, ask before running `pnpm exec playwright install chromium`.
3. Start the dev server and look at the homepage, a post, a project and Contact in light and dark mode, on a desktop and a phone: the hero, the header over it and below it, the cards, the buttons, the closing band and the covers.
4. Open a generated share image from the build, such as `dist/client/og/index.png`, and the built `favicon.svg`, and check the logo and colour.
