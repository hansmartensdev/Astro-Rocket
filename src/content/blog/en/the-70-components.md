---
title: "The 70 Components"
description: "Every component that comes with Astro Rocket: where each one lives, how to use it, and what it does for you without a line of extra code."
publishedAt: 2026-12-23
author: "Hans Martens"
category: product
cover: "70 components"
icon: "blocks"
tags: ["Components", "Design"]
locale: en
---

Astro Rocket comes with 70 components from [Velocity](https://github.com/southwellmedia/velocity): buttons and form fields, cards and tables, dialogs and menus, the header and the footer, and whole page sections. They're all in your project, in the site's colour, in light and dark mode. You don't install them; you import them.

You can see every one of them live on the [components page](/components/), with the code to copy.

## Where they live

The components are grouped by what they are, in `src/components/`:

| Folder | Count | What's in it |
| --- | --- | --- |
| `ui/` | 41 | The building blocks: form fields, cards, badges, tables, dialogs, menus, tabs, alerts, the icon |
| `patterns/` | 10 | Blocks made from them: the contact form, the newsletter signup, a search field, a stat card, the page header |
| `blocks/` | 15 | Whole page sections: steps, testimonials, pricing, FAQ, a team, a timeline, opening hours |
| `layout/` | 2 | The header and the footer |
| `hero/` | 1 | A page-opening hero, centred or split |
| `seo/` | 1 | Breadcrumbs, with their structured data for search engines |

`ui/` has a folder per kind: `form/` (Button, Input, Textarea, Select, Checkbox, Radio, Switch, ToggleGroup), `data-display/` (Card, Badge, Avatar, AvatarGroup, Table, Pagination, Progress, Skeleton, Carousel, GoogleMap), `feedback/` (Alert, Toast, Tooltip, Spinner), `overlay/` (Accordion, Dialog, Sheet, Dropdown, Popover, Tabs, VerticalTabs, ConsentBanner), `content/` (CodeBlock, Kbd), `layout/` (Separator), `marketing/` (AnnouncementBar, CTA, Logo, NpmCopyButton, SocialProof, TerminalDemo, VideoEmbed) and `primitives/` (Icon).

## Using one

Import a component by its file path, and put it in a page or a view:

```astro
---
import Button from '@/components/ui/form/Button/Button.astro';
---

<Button href="/contact/" trailingIcon="arrow-right">Get in touch</Button>
<Button variant="outline" href="/projects/">See my work</Button>
```

Many components take a `variant` and a `size`. A button's variants are `primary`, `secondary`, `outline`, `ghost`, `link`, `brand` and `destructive`, in three sizes, `sm`, `md` and `lg`. It can carry an icon before or after its words (`leadingIcon`, `trailingIcon`) and show a spinner while something loads (`loading`).

The variants are written down in a file of their own beside each component, such as `button.variants.ts`. That's where to look for every option a component has.

## They take the site's colour

No component has a colour written into it. They read the theme's colour tokens, `bg-brand-600` or `text-foreground-muted` for example, so they follow the site's blue, and they switch with light and dark mode by themselves. Change the colour scale in `src/styles/theme.css`, and every button, badge and link changes with it.

Icons work the same way everywhere: `<Icon name="rocket" />` takes any name from [Lucide](https://lucide.dev/icons), and draws it in the colour of the text around it.

## Built on the browser's own parts

Where the browser already has the right element, the components use it, so they work for every visitor and need little or no script:

- **Dialog** and **Sheet** are a native `<dialog>`: the browser keeps the focus inside, and Escape or a click beside it closes it.
- **Dropdown** and **Popover** use the `popover` attribute: they open in the top layer, anchored to their button, and close on Escape or a click outside.
- **Accordion** is built on `<details>` and `<summary>`, so it opens and closes without JavaScript.
- **ToggleGroup**, the Monthly / Yearly switch, is a row of radio buttons: it works without JavaScript and sends its choice with a form.
- **Carousel** scrolls with CSS scroll snap, so it follows a swipe, a trackpad and the arrow keys.

## Thoughtful about your visitors

A few components do more than they show:

- **VideoEmbed** shows a poster until the visitor presses play. Nothing loads from YouTube or Vimeo before that: no request, no cookies.
- **GoogleMap** waits for the visitor's consent before it loads the map, and **ConsentBanner** asks for it, when you turn consent on with `PUBLIC_CONSENT_ENABLED`.
- **MediaSlot** shows a labelled placeholder until your photo is in `src/assets/photos/`, so a page never shows a broken picture while you're building it.
- **ContactForm** and **NewsletterForm** send through Astro Actions, and through Resend once you add your key. The newsletter is double opt-in: an address is added only after its owner clicks the link in the email.

## Whole sections in one line

The 15 sections in `blocks/` are complete parts of a page. You pass the words in as props, and the section lays them out:

```astro
---
import Steps from '@/components/blocks/Steps.astro';
---

<Steps
  eyebrow="How it works"
  title="From first talk to launch"
  items={[
    { title: 'We talk', body: 'You tell me about your business.' },
    { title: 'I design and build', body: 'You see the site take shape.' },
    { title: 'It goes live', body: 'On your own domain, in your name.' },
  ]}
/>
```

Every section takes a `tone`: `default`, `secondary`, `invert` (a dark band) or `brand` (a band in the site's colour). Text, borders and buttons inside an invert or brand band recolour themselves, so they stay readable.

## Finding the right one

- The [components page](/components/) shows all 70, live. Search by name in its hero, or use the index beside the page. Each component has a Preview and a Code tab with the example to copy.
- `component-registry.json` lists every component with a description, its files and an example.
- `.agents/components.md` is the same list written for AI assistants, with what to use instead where two components are close.

The components page is for you while you build. `showcase: false` in `src/config/aurora.config.mjs` leaves it out of your finished site; `pnpm dev` still shows it.
