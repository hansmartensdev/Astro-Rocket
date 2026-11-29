---
title: AI assistants
description: The files that tell Claude Code, Codex, Cursor and other assistants how the theme works.
group: The theme
order: 6
---

`AGENTS.md` and `.agents/velocity.md` tell an AI coding assistant where things are in Astro Rocket and which rules keep a change in line with the theme: the shared parts every page is built from, the light, the languages, the forms and the header. `CLAUDE.md` points Claude Code to them.

The skills in `.agents/skills/` walk an assistant through common tasks:

| Skill | For |
|-------|-----|
| `velocity-add-page` | A new page, with its route and words |
| `velocity-add-component` | A new or restored component |
| `velocity-add-content` | A post, or a new collection |
| `velocity-add-locale` | Another language |
| `velocity-connect-forms` | The forms and a provider |
| `velocity-rebrand` | A new colour, font or logo |
| `velocity-start-site` | The whole site from a brief |

`pnpm validate` ends with `check:agent`, which checks the source and the build for missing words, scripts the Content Security Policy would block, broken links and more, and says for each finding what to fix.
