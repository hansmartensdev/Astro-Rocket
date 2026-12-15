---
name: add-locale
description: Change this site's language, run several languages at once, or add a language the theme doesn't have yet, with a complete translation file including the built-in UI strings, the privacy page, translated URL slugs, content and hreflang checks. Use when asked to change the language, add a language or locale, translate the site, or make the site multilingual.
---

# Change or add a language

**First, read the Project notes in `AGENTS.md`.** They describe this site's own conventions and take priority over the examples here.

The theme speaks English, Spanish, French and Dutch: each has its words in `src/i18n/translations/<code>.ts` and its privacy page in `src/i18n/privacy/<code>.astro`. A site has one language, `language` in `src/config/aurora.config.mjs`, which `src/i18n/locales.mjs` reads. Routing, the language switcher, hreflang, the sitemap, `<html lang>`, the localized 404 page and search all follow from the locale list in `locales.mjs`. Don't build any of them by hand.

Pick the case:

- **The site in another of the four languages:** step 1.
- **Several languages on one site:** step 2, then steps 5 to 8.
- **A language the theme doesn't have**, such as German: steps 3 to 8, then step 1 or 2.

## 1. Change the site's language

Set `language` in `src/config/aurora.config.mjs` to `'en'`, `'es'`, `'fr'` or `'nl'`. The menus, the pages, the forms and their emails, dates and the privacy page follow. The site's pages stay at the English paths (`/services/`, `/about/`): `nav.config.ts` drops the site's own language from each route's `slugs`.

Posts and projects are read from the folder for the language: `src/content/blog/<code>/` and `src/content/projects/<code>/`. The demo's are in English only, so move or translate the user's posts and projects into that folder (with `locale` set to the code) or the blog and projects page start empty. Then go to step 8.

## 2. Run several languages at once

In `src/i18n/locales.mjs`, replace the two exports with a list and a default, keeping their `@type` comments in step, since they define the `Locale` type:

```js
/** @type {'en' | 'es' | 'fr' | 'nl'} */
export const defaultLocale = 'en';

/** @type {readonly ('en' | 'es' | 'fr' | 'nl')[]} */
export const locales = /** @type {const} */ (['en', 'nl']);
```

- Keep `language` in `aurora.config.mjs` equal to `defaultLocale`: `nav.config.ts` leaves that language out of each route's `slugs`, and the content and emails read it.
- The default language stays at `/`, each other at `/<code>/`. Don't change the default later: that changes every existing URL.
- The routes' translated slugs in `src/config/nav.config.ts` now apply (step 5).

## 3. Choose the code for a new language

- Use a lowercase language code such as `de`, `pt` or `ja`. The region for `<html lang>` and hreflang is filled in automatically (`de` becomes `de-DE`). The E2E suite expects `<html lang>` to start with the code exactly.
- The first URL segment decides the locale, so the code must not equal any `path` or slug in `routes` in `src/config/nav.config.ts`, and no slug may equal the code.
- Right-to-left languages such as Arabic, Hebrew, Persian and Urdu need a `dir` attribute that `BaseLayout` doesn't set; tell the user before adding one, and add it in `src/layouts/BaseLayout.astro`.

## 4. Add the new language to the theme

**The type.** Add the code wherever the four languages are listed: the `@type` of `language` in `src/config/aurora.config.mjs` (and the comment above it), the two `@type` comments in `src/i18n/locales.mjs`, the `locale` enum in `src/content.config.ts`, and the `locale` enum of `projects` in `src/config/collections.ts`.

**The words.** Copy `src/i18n/translations/en.ts` to `src/i18n/translations/<code>.ts` and translate every value. Keep every key, keep `{placeholders}` such as `{minutes}` unchanged, and keep the file complete: a missing key falls back to English. Files in this folder are picked up automatically.

**Velocity's UI strings.** `src/i18n/ui.ts` holds the strings Velocity's components use (navigation, blog, forms, search, accessibility labels) and only translates `en`, `es` and `fr`. Don't add a language there: translate every key of its `en` object into the same translations file, as `nl.ts` does, and type the file with both shapes so `astro check` reports any key you missed:

```ts
import type { UIStrings } from '../ui';
import type { SiteStrings } from './en';

const de: SiteStrings & UIStrings = {
  // …every key from en.ts, translated
  // …every key from the en object in ui.ts, translated
};

export default de;
```

**The privacy page.** Copy `src/i18n/privacy/en.astro` to `src/i18n/privacy/<code>.astro` and translate it. It says what the site does with personal data; keep the facts the same, and name the data protection authority of the owner's country. Without the file the privacy page stays in English.

## 5. Translate the URLs

In `src/config/nav.config.ts`, add the language to the `slugs` of each route that should have a translated URL:

```ts
about: { path: 'about', slugs: slugs({ es: 'sobre-mi', fr: 'a-propos', nl: 'over-mij', de: 'ueber-mich' }) },
```

- A route without a slug for the language uses its `path`, so `/de/contact/` works too.
- Use lowercase ASCII kebab-case, and keep each slug unique within the language.
- `home`, `blog` and `projects` live in fixed folders under `src/pages/[lang]/`, so they can't have slugs.
- Routes marked `localized: false` (the docs and the components page) exist only in the default language.

## 6. Translate the content

- Posts go in `src/content/blog/<code>/<slug>.md` and projects in `src/content/projects/<code>/<slug>.md`, with `locale` set to the code. Use the same file name as the original, so the language switcher and hreflang link the two versions. A language with no posts shows an empty blog.
- Ask the user whether to translate the existing posts and projects or leave them empty for now.

## 7. Check that hreflang is automatic

With several languages, after `pnpm build`, open the new language's home page in the client output folder (`dist/client/<code>/index.html`) and a translated page. Each should have a `<link rel="alternate" hreflang="…">` for every enabled language plus `x-default`, and `<html lang>` with the region. If one is missing, the route or post isn't matched: check its slugs and file names. Don't add hreflang tags by hand.

## 8. Check your work

1. Run `pnpm validate`. `astro check` reports missing keys in a translations file typed as above, and `check:agent` lists keys an enabled language doesn't translate (`i18n/untranslated`).
2. Run `pnpm build && pnpm test:e2e`. `tests/e2e/i18n.spec.ts` checks every non-default language, including `<html lang>`, hreflang, nav links, the language switcher and the localized 404, and `tests/e2e/site.ts` loads every route in every enabled language. If Playwright has no browser, ask before running `pnpm exec playwright install chromium`.
3. Open the home page, a translated page, the contact form, the privacy page and the search page in the language. Look for English text that fell back, such as form errors or menu labels, and for words that no longer fit: the hero's heading and buttons on a phone.
