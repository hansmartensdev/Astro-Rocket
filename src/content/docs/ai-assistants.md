---
title: AI assistants
description: The files that tell Claude Code, Codex, Cursor and other assistants how the theme works.
group: The theme
order: 6
---

`AGENTS.md` and `.agents/rules.md` tell an AI coding assistant where things are in Astro Rocket and which rules keep a change in line with the theme: the settings, the shared parts every page is built from, the colour, the animations, the languages, the forms and the header. They also tell it that the demo's name, people, testimonials, projects and posts are made up, to be replaced with your own. `CLAUDE.md` points Claude Code to them, and `.claude/skills/` holds the same skills as `.agents/skills/` for Claude Code.

The skills walk an assistant through common tasks:

| Skill | For |
|-------|-----|
| `start-site` | The whole site from a brief: your name, words, projects and posts in place of the demo's |
| `add-page` | A new page, with its route and words |
| `add-component` | A new component, or a different look for one |
| `add-content` | A post, a project, or a new collection |
| `add-locale` | Another language, or several at once |
| `connect-forms` | The forms, through Resend or your own endpoint |
| `rebrand` | A new colour, font or logo |

To make the theme yours, ask your assistant to set up the site: it starts with `start-site`, asks for your facts, writes them down in `.agents/site.md` and never fills a gap with an invented one.

`pnpm validate` ends with `check:agent`, which checks the source and the build for missing words, scripts the Content Security Policy would block, broken links, placeholders and more, and says for each finding what to fix. `pnpm build && pnpm test:e2e` then checks every page for accessibility and the Content Security Policy in a real browser.
