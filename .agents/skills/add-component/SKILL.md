---
name: add-component
description: Add or customize a UI component in this site, following its CVA variants, design tokens, i18n and the theme's shared parts. Use when asked to create a component, add a reusable UI element, or change how a component looks.
---

# Add a component

**First, read the Project notes in `AGENTS.md`.** They describe this site's own conventions and take priority over the examples here.

## 1. Check whether it already exists

Read `.agents/components.md` first, before reading component source or creating anything. It lists every component Velocity ships, with its import path, props, variants, slots, an example, and notes on which component to use instead. Search it for `## <ComponentName>`. Every component it lists is installed in this project, and the components page (`pnpm dev`, then `/components`) shows each one live.

Then look at the theme's own parts, which pages use before Velocity's:

- `src/components/site/`: `RocketHero`, `Section`, `SectionHead`, `ProofTile`, the header, the footer, the project and post cards, `ProjectCarousel`.
- `src/components/fx/`: the effects, such as `ClosingCta`, `ProjectCover`, `Ticker` and `CountUp`.

- **It exists:** use it, following its entry in `.agents/components.md` or the comment at the top of its file. Read the rest of the source only if those don't answer your question.
- **It doesn't:** build it (steps 2 onward).

Import components by file path, such as `@/components/ui/data-display/Badge/Badge.astro`.

## 2. Choose where it goes

| What you're building | Location |
|----------------------|----------|
| A part of this site's pages, built from existing components | `src/components/site/Name.astro` |
| A composition of Velocity's components for general use | `src/components/patterns/Name.astro` |
| A new standalone element with variants | `src/components/ui/<subcategory>/Name/` |
| A different look for a Velocity component | A wrapper in `site/` or `patterns/`, or a rule in `src/styles/theme.css` |

Velocity's components accept `class`, so a wrapper can usually restyle one without editing it. You may edit Velocity's files when a task needs it (see Velocity's files in `.agents/rules.md`); a change there reaches every page that uses the component, so check those pages too.

Subcategories are listed under `categories.ui.subcategories` in `component-registry.json`. You don't need to add your own components to the registry.

## 3. Write a primitive

Create these files in `src/components/ui/<subcategory>/Name/`. Add `Name.tsx` only if the component must run in a React island. Astro is the default.

The folder and component use PascalCase, and the variants file uses camelCase: `PriceTag/priceTag.variants.ts`.

`name.variants.ts`:

```ts
import { cva, type VariantProps } from 'class-variance-authority';

export const nameVariants = cva('inline-flex items-center rounded-md border', {
  variants: {
    variant: {
      default: 'bg-secondary text-secondary-foreground border-border',
      brand: 'bg-brand-600 text-background border-transparent',
    },
    size: {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
    },
  },
  defaultVariants: { variant: 'default', size: 'md' },
});

export type NameVariants = VariantProps<typeof nameVariants>;
```

`Name.astro`:

```astro
---
import type { HTMLAttributes } from 'astro/types';
import { cn } from '@/lib/cn';
import { nameVariants, type NameVariants } from './name.variants';

interface Props extends HTMLAttributes<'div'>, NameVariants {}

const { variant, size, class: className, ...attrs } = Astro.props;
---

<div class={cn(nameVariants({ variant, size }), className)} {...attrs}>
  <slot />
</div>
```

Use a `<span>` root, with `HTMLAttributes<'span'>`, for anything that can appear inside text or a `<p>`.

`index.ts`:

```ts
export { default } from './Name.astro';
export { nameVariants, type NameVariants } from './name.variants';
```

## 4. Follow the project rules

- **Styling:** use semantic classes and tokens, never raw colours; the site's colour is the `brand-*` scale. Always merge `class` through `cn()` and spread `...attrs` onto the root element. A card on a page takes `data-spot` and follows the zebra (see Pages in `AGENTS.md`).
- **Light and dark mode:** check the component in both. Text keeps 4.5:1 against its background in each.
- **Strings:** use `const t = useTranslations(getLocale(Astro))`, with `useTranslations` and `getLocale` imported from `@/i18n`. Prefer props or slots for content. Add fixed strings such as `aria-label` text to every file in `src/i18n/translations/`, not `src/i18n/ui.ts`.
- **Links:** pass internal URLs through `localizePath` or `localizeRoute`.
- **Scripts:** a bundled `<script>` is safe under CSP. Never use `onclick` or similar attributes. Guard against double init, call `init()` directly, and also listen for `astro:after-swap`.
- **Accessibility:** use native elements first. Interactive parts need an accessible name, keyboard support and a visible focus ring (`focus-visible:ring-2 focus-visible:ring-ring`).
- **Motion:** use CSS transitions and animations so the global `prefers-reduced-motion` rule covers them. Check the media query in any JavaScript animation. To have the component rise into view with the rest of the page, give it `data-reveal` (see `Motion` in `AGENTS.md`).

## 5. Verify

1. Use the component on a real page. Unused components aren't tested.
2. Run `pnpm validate`.
3. Run `pnpm build && pnpm test:e2e`, which catches axe and CSP failures. If Playwright has no browser, ask before running `pnpm exec playwright install chromium`.
4. Look at it on a desktop and a phone width, in dark and light mode.
