# Agent Guide

Instructions for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this project.

This project is built on [Velocity](https://github.com/southwellmedia/velocity). Read and follow @.agents/velocity.md before changing code. Velocity upgrades keep that file current, so put your own rules here instead.

Step-by-step skills for common tasks are in `.agents/skills/`: `velocity-start-site` (set up or rebuild the whole site from a brief), `velocity-add-page`, `velocity-add-component`, `velocity-add-content`, `velocity-add-locale`, `velocity-connect-forms` and `velocity-rebrand`. If your tool doesn't load skills automatically, read the matching `SKILL.md` before starting the task.

## Project notes

<!-- This file is yours. Upgrades won't change it. Add project-specific rules here. -->

This project is Astro Rocket 3.0, a theme by Hans Martens on Velocity 2.7.4. `README.md` describes it for people; these notes are the rules that keep a change in line with it.

### Settings

- The theme's switches are in `src/config/rocket.config.mjs`: `language`, `font`, `color`, `colorSwitch`, `announcement`, `comments`, `effects` and `showcase`, each explained there. It's plain JavaScript because `astro.config.mjs` reads it (the fonts depend on `font`); keep it that way, with the JSDoc type above `rocket` in step.
- A setting that turns a page off removes its route from `routes` in `nav.config.ts` and its links, and the page builds nothing (`getStaticPaths` returns `[]`), as `showcase` does. Follow that for a new switch.
- Old addresses go in `src/config/redirects.mjs`; `tests/e2e/redirects.spec.ts` checks each one lands on a page that exists.

### Languages

- A site has one language, `rocket.language`; `src/i18n/locales.mjs` reads it. The words are in `src/i18n/translations/<language>.ts` (en, fr, es, nl). A new key goes in all four files; `nl.ts` also carries Velocity's `ui.ts` strings, which ship for en, es and fr only. Arrays keep the English length: views map over `en`'s arrays by index.
- Headings built from parts (`title` + accent word, the hero's `title` + typed word + `typingEnd`) may have an empty part, so each language can keep its own word order. Render the parts so an empty one leaves no stray space.
- Content schemas accept all four languages (`languages` in `locales.mjs`), so English demo files don't break a build in another language; each language shows only its own folder.

### Colour and contrast

- Never write a brand shade for text or a fill whose text sits on it. Use the roles in `src/styles/themes/rocket-colors.css`, which hold for all eight colours in both modes: `--brand-text` for brand-coloured text (4.5:1 on the page and on `--background-secondary`), `--brand-fill` and `--brand-fill-hover` for a filled surface, `--brand-ink` for the text on it. A fixed shade such as `brand-600` fails in sky, cyan, teal or emerald.
- Sections take turns on the page colour and `--background-secondary` (the zebra): give a section `rk-zebra`, or Velocity's `tone="secondary"` for Steps and Faq. In dark mode, cards on a zebra band are a step lighter (`rocket.css`).
- Check a visual change in all eight colours and both modes: axe in every colour, not only the default blue.

### Pages and posts

- Posts render after the page's Content Security Policy is made (`deferRender` in `src/content.config.ts`), so a component used inside a post can't have a `<style>` block: its styles would be blocked. Use Tailwind classes or a global stylesheet (`YouTube.astro` and Velocity's `VideoEmbed` do).
- A component that loads from another host adds that host to the policy with `Astro.csp.insertScriptResource()`, and stylesheets with `Astro.csp.insertStyleResource({ resource, kind: 'element' })`: this site's policy reads stylesheets from `style-src-elem`, so a resource without `kind: 'element'` doesn't let them in. The comment components (`site/CommentsGiscus.astro`, `site/CommentsArtalk.astro`) do both.
- The homepage hero's heading must stay one `<h1>`: "Astro Rocket —" on the first line, the accent on the second. When typing is on, its phrases (`site/TypingWords.astro`) run once, in under five seconds (WCAG 2.2.2), end on the same words as `titleAccent`, and reach screen readers as a list.

### Motion

- Every effect has a switch in `rocket.config.mjs` → `effects` and stands still under reduced motion. Keep both for a new one. Motion that runs longer than five seconds needs a pause button, as the running row of tools (`site/Ticker.astro`) has.

### Forms

- The contact form and the newsletter send through Resend from the Actions in `src/actions/index.ts` (`src/lib/resend.ts`), after the rate limit in `src/lib/rate-limit.ts`. The newsletter is double opt-in: `src/pages/api/newsletter.ts` takes the click on `/newsletter/`. Keep it that way.
- Without a way to deliver, production refuses a submission. The end-to-end tests start a stand-in endpoint (`playwright.config.ts`) so the forms deliver there.

### Velocity's files

Rocket changes some files Velocity owns, on purpose, and `npm run check:agent` lists them (`ownership/edited`): `BaseLayout.astro` and `theme-script.js` (the font pair and the colour before first paint), `BlogLayout.astro` (the post in Rocket's design), `content.config.ts` (content in any of the four languages), `playwright.config.ts` (the stand-in endpoint), `vercel.json` (no deploys from `claude/*` branches; `ignoreCommand: "exit 1"` so every other push builds, whatever the Vercel dashboard's Ignored Build Step says), and accessibility fixes in `Progress`, `Toast` and the Badge's `brand` variant. A Velocity upgrade replaces them; reapply each change after one.
