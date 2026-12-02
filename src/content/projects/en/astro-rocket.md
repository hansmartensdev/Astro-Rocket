---
title: "Astro Rocket Theme"
description: "My free, open-source Astro 7 theme: a ready-made website for a freelance web designer or developer, with 70 components, three colours and four languages."
category: open-source
year: 2026
tone: violet
tags: ["Astro", "TypeScript", "Tailwind CSS", "Open Source"]
services: ["Design System", "Component Library", "Open Source"]
url: "https://astrorocket.dev"
urlLabel: "View the demo"
repo: "https://github.com/hansmartensdev/Astro-Rocket"
icon: "rocket"
# The pictures in the project page's split hero, to swipe through. A slide
# can also be a video in public/ with a poster picture:
#  - video: "/videos/demo.mp4"
#    poster: "../../../assets/projects/astro-rocket-blue.jpg"
#    alt: "What the video shows"
gallery:
  - src: "../../../assets/projects/astro-rocket-violet.jpg"
    alt: "The Astro Rocket homepage in Violet, the default, in dark mode, on a MacBook and an iPhone: the announcement bar, the header, and 'Astro Rocket — Web Designer & Developer' in the hero, with the two buttons and the row of tools"
  - src: "../../../assets/projects/astro-rocket-violet-projects.jpg"
    alt: "The 'Projects I've built' section in Violet in light mode, on a MacBook and an iPhone, with the drawn violet covers of the demo's projects"
  - src: "../../../assets/projects/astro-rocket-blue.jpg"
    alt: "The same homepage in Blue in dark mode, on a MacBook and an iPhone"
  - src: "../../../assets/projects/astro-rocket-blue-projects.jpg"
    alt: "The 'Projects I've built' section in Blue in light mode, on a MacBook and an iPhone"
featured: true
order: 0
locale: en
---

## What it is

**Astro Rocket** is my free, open-source theme, built on **Astro 7** and **Tailwind CSS v4**. It's a ready-made website for a freelance web designer or developer: a homepage, Services, Projects, a blog, About, Contact and a privacy page. You put your own name in place of "Astro Rocket" and change the text.

It's MIT-licensed, [on GitHub](https://github.com/hansmartensdev/Astro-Rocket), and listed in the [official Astro themes directory](https://astro.build/themes/details/astro-rocket/). The demo runs at [astrorocket.dev](https://astrorocket.dev).

## What changed in 3.0

Version 3.0 is a rebuild on the base of Astro Aurora, my other theme, and its components. The content of 2.7 came along: the homepage sections in the same order, the Services page, the projects and the blog. The colour selector in the header, the typed headline, the glowing orbs, the Lighthouse rings and the magnetic buttons are gone.

## One colour, set in one file

There are three colours: Violet from Astro Aurora, Blue, and Emerald, a deep green. You pick one with `color` in `src/config/aurora.config.mjs`; Violet is the default. The colour runs through the buttons, the links, the hero, the post covers and the browser's address bar on a phone, and through the letter badge that is the logo and the favicon. The badge shows the first letter of the site's name. To use your own logo instead, set `letter` to `false` in `src/config/site.config.ts` and add your own files. More in [Choose your colour](/blog/choose-your-colour/).

## The hero

Every page opens with the same dark hero in the site's colour, in light mode and in dark mode, with a soft glow under its bottom edge. The sections below take turns on two quiet backgrounds, without lines between them. Nothing moves behind it: the page stays calm.

## Light and dark

The demo opens in dark mode. The button in the header switches to light, and the browser remembers the choice. What a first visit sees is `defaultTheme` in `src/config/site.config.ts`: `'dark'`, `'light'` or `'system'`, which follows the visitor's device.

## The animations

When a page loads, the hero's badge, heading, line and buttons slide up one after another, and the header drops in. Below the hero, sections and cards rise into view as you scroll to them. With reduced motion everything is there at once, and `motion: false` in `aurora.config.mjs` turns the animations off. More in [The animations](/blog/the-animations/).

## What's in it

- **70 components** (41 UI components, plus patterns, sections, layout and SEO parts), each shown on the [components page](/components/)
- A **blog** in Markdown or MDX, with tags, an RSS feed, a table of contents beside each post, a reading bar, and comments through Giscus or Artalk when you turn them on
- **Projects**, with tags and a page for each project
- A **contact form** and a **newsletter** with double opt-in, both sent through Resend
- **Search** with Pagefind
- Structured data, a sitemap, `robots.txt`, and a share image made for every page
- **One language per site**: English, Spanish, French or Dutch, set with `language` in `aurora.config.mjs`
- Lucide icons through one `Icon` component
- Deploys to **Vercel, Netlify, Cloudflare** or a Node server; the build picks the adapter for the host

## Where it came from

Astro Rocket started as a fork of **[Velocity](https://github.com/southwellmedia/velocity)** by Southwell Media, an Astro boilerplate with a design system underneath it, and full credit to them for that foundation. On top of that fork I set out to build my own website, [hansmartens.dev](https://hansmartens.dev), and before that site was finished, I realised what I was building could be useful to more people than me. So I released a version of it, with demo content, as a theme of its own. Astro Aurora, the base of 3.0, is built on Velocity too.

Since the release, users have opened issues with ideas and bug reports, and contributors are credited in the commits.

## Free, and on GitHub

It's free, it's [on GitHub](https://github.com/hansmartensdev/Astro-Rocket), and if it saves you a week of setup, a star is the nicest way to say thanks.
