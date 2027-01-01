# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Changed

- **In dark mode the heroes run into the page:** on every page but the homepage the hero's gradient goes from the brand's 500 into the page's own dark background (`--rk-page-dark` in `src/styles/theme.css`), the colour of the first section under it, in place of the 950, so the hero flows into the page without a step (`RocketHero`). The homepage's hero keeps running into black, and light mode keeps its gradients. The demo project's pictures of the components page and a post, and the README's gallery, show it.
- **In dark mode the zebra starts with the darker background:** under the hero comes the page's own, darker background, so the step from the hero's near-black foot into the page is small; the sections take turns as before, and the cards, the "On this page" box, the docs' panel, the form fields and the closing band swap with them, so each stays the other of the two from what's behind it (`html.dark .rk-section` in `src/styles/theme.css`, `ClosingCta`). Light mode keeps its order, with the tint under the hero.
- **No glow under the hero:** the soft glow along the hero's bottom edge is gone; it showed as a blue band on dark mode's darker first section (`RocketHero`).
- **The light/dark switch without an animation:** the button switches the mode at once; the new mode no longer grows as a circle out of the button, and nothing fades while the colours change, so the header doesn't flash a colour between the two modes (`src/components/layout/ThemeToggle.astro`).

### Fixed

- **Room round the gallery's buttons, and rounded pictures:** on a project's page the capsule with the gallery's buttons has the same room above and below it, 12px on a phone and up to 20px on a large screen, on every device upright and on its side; on a phone and a tablet it touched the picture, and on a phone on its side it overlapped it. Every picture in the gallery, the small ones under it too, has rounded corners (`src/components/site/ProjectCarousel.astro`). The README's picture of the gallery shows it.
- **The reading bar on the floating header again:** on a post and a docs page the bar that fills as the page is read runs along the top edge of the floating header once more, into its rounded corners at both ends, as before 3.2. Since 3.2 it ran along the top of the window, because it still looked for the full-width header of the versions in between (`src/components/site/ReadingProgress.astro`).

## [3.2.0] — 2026-12-31

3.2 brings back the hero in the site's colour on every page, with the floating glass header and the announcement bar as a capsule above it, and sets every heading in two weights, 700 for the large ones and 600 for every other title, with icons drawn in a line of 2. The site's name on the homepage and About follows a rocket, the tools run across under the homepage's buttons, the search moves into the menu on a phone, violet works as a second colour, and the light/dark switch grows as a circle out of its button.

### Added

- **The light/dark switch grows as a circle:** the new mode spreads out of the theme toggle until it covers the page (a view transition in `ThemeToggle`); it simply switches under reduced motion.
- **A rocket before "Astro Rocket v3.2" in the announcement bar:** `titleIcon` on an announcement puts a Lucide icon before its title (`AnnounceBar`, `aurora.config.mjs`).
- **A rocket before the site's name:** on the homepage and About the heading's first line, the site's name, follows Lucide's rocket, in the heading's silver, without the dash that followed it (`markIcon` on `RocketHero`, set in `PortfolioHomeView` and `AboutView`).
- **Violet as a second colour:** `color` in `aurora.config.mjs` is `'blue'` (Astro Rocket 2.7's, the default and the demo's) or `'violet'` (Astro Aurora's). Each has its scale in `theme.css` and its hex values in `colors.mjs`; the docs, the colour post, the README and the skills describe both. For a violet site, set `color: 'violet'`.

### Fixed

- **One room under the homepage's tools:** the tools strip carried padding of its own under the hero's, so the hero ended twice as far under the row as it should; the room under the tools is now the hero's own padding alone (`PortfolioHomeView`).
- **Violet works again:** with `color: 'violet'` the site stayed blue, because blue's colours, listed after violet's, carried the same weight. Violet's selector now names `html`, so it wins (`theme.css`).
- **No gap above the stuck header:** with the bar's exact height, a browser that rounds the stuck block to whole device pixels could leave a sliver of the page showing above the header, on a phone and on posts and projects. The block now sticks 1px higher, with the header's top pixel above the screen, so neither the bar's edge nor the page can show there (`SiteHeader`).
- **A project's cover on a phone:** the drawn cover at the top of a project's page sets its word at 10% of the cover's width, as a project's card does, so a name such as "E-Commerce Store" stays on one line on a phone too (`ProjectView`).
- **No line above the stuck header:** the script that measures the announcement bar rounded its height (40.39px to 40px), so a fraction of the bar stayed above the header once it stuck to the top, a thin violet line on a high-density screen. It takes the exact height now (`SiteHeader`).
- **A heading's own weight:** a heading's own utilities lost to a forced weight and spacing in places; the two-step rule below now sets every heading (`theme.css`).

### Changed

- **The heroes, the header and the announcement bar as before 3.1's Galaxy look:** every page's hero is in the site's colour again, the brand's bright 500 at the top into its 950 at the foot (the homepage's into black), with a fine rim along its bottom edge; the header is a floating glass capsule again, and the bar a capsule above it in the header's glass, with the hero's colour running behind both. In the hero and the header the main button is the soft silver, since a blue one would disappear on the blue hero; the blog's and projects' tags in the hero are solid in the brand's 700 with the edge in the site's colour. The name block with the rocket, the pulsing dot and the Astro logo in the homepage's pill, the tools under the buttons, a post's cover over the hero's foot and the rocket before the bar's title stay (`RocketHero`, `SiteHeader`, `AnnounceBar`).
- **Headings in two steps:** 700 for the large headings (every hero's title, a section's heading and the other headings of its size, the closing band's heading, the covers' word and the large figures) and 600 for every other heading and title (card titles, the headings in a post, a project or the docs, footer column headings, names, the logo's name, a project's facts and the current link in the menus); links, tags and the ticker's words stay at 500, and bold words in a line of text, such as the announcement bar's titles, stay bold (700). A heading's weight class says the weight it shows (`theme.css` and the components).
- **Icons with a line of 2:** every line icon's line is 2, Lucide's own default, in place of 1.5, to sit with the bolder headings; the icon on the drawn covers is a step lighter, 1.75 (`Icon`, `ThemeToggle`, `ProjectCover`).
- **The search in the phone menu:** on a phone, upright or on its side, the header shows no search icon; the search field sits at the top of the phone menu (`SiteHeader`, `MobileMenu`).
- **The pictures are screenshots of the demo:** the demo project's gallery pictures are flat screenshots of the demo as it is, 2000 × 1008, without a laptop, with Astro in the middle of the homepage's row of tools (`src/assets/projects/astro-rocket-*.webp`). The README's moving picture shows them in the theme's own gallery slider, in dark mode, sliding from one page to the next (`.github/gallery.webp`).
- **The homepage hero ends with the tools:** no laptop or picture and no label over the tools: under the buttons the tools run across (46px down from 1024px, 64px on a tablet), in the ticker's own proportions, as on About (the hero had shrunk their logos and words). On an upright tablet the hero has 96px under them, as it did before. `src/assets/hero/` is gone.
- **An upright tablet is filled at once:** there the whole screen counts as the first screen, so what's on it rises in just after load; before, only the top three-quarters did, and the bottom quarter stayed empty until the reader scrolled (`Motion`).
- **Two columns of projects on an upright tablet:** the projects page and the homepage's projects show two cards a row below 1024px, three from 1024px, as the blog's posts do; three in a row made them narrow on a tablet held upright.
- **The blog's featured post on a tablet:** held upright (768px to 1023px), the featured post is the same card as the posts under it, half the width; on a phone it's stacked, its text running the card's full width from the left edge instead of sitting narrow in the middle; from 1024px it keeps its cover beside the text (`RocketPostCard`, `BlogIndexView`).
- **A finer grid on a post's cover on a phone:** the large cover at the top of a post or a project has its lines 24px apart on a phone held upright (below 640px), in place of 60px, about the cards' grid (`ProjectCover`).
- **A post's and a project's text closer together:** 19px with lines 1.4 apart (17px on a phone) in place of 18px at 1.78, 20px between paragraphs and list items in place of 24, and the headings in the text 22px with 50px above and 20px under in place of 30px with 56 and 32 (`.rk-text` in `theme.css`).
- **The hero's heading in silver again:** every hero's heading is a near-white silver with a trace of the site's colour, in place of the brand's 100, a pale lavender that read as too much colour. It follows the site's colour (`RocketHero`).
- **Every pill, tag and outline button has the edge in the site's colour:** the hero's pill and buttons (the homepage's second button loses its white ring), the brand pills above the sections' headings, the closing band's pill, the tags in the blog's and the projects' heroes and under a post, the Services page's links in its hero and the page numbers, as the secondary buttons: the brand's 300 in light mode, its 400 at 55% in dark mode and on the dark heroes, a step stronger on hover.
- **The secondary buttons have an edge in the site's colour:** the cards' edge (the brand's 300 in light mode, its 400 at 55% in dark mode), a step stronger on hover; it was grey (`theme.css`).
- **The README says what the theme is:** its list under What's in it gives the pages and features in plain words.
- **The hero's heading, its second line as the first:** on the homepage and About "Web Designer & Developer" is set as "Astro Rocket" above it, in place of the brand's colour in italic (`RocketHero`).
- **A project card's name on one line:** the word on a project card's drawn cover is 10% of the cover's width instead of 11%, so the demo's project names ("E-Commerce Store", "Freelancer Website") fit on one line (`RocketProjectCard`).
- **The README's banner is the blue one from before 3.1 again:** the same design, with "Version 3.2" (`.github/banner.webp`).

### Removed

- **The demo's Documentation Site project:** its page is gone, and its old address, `/projects/docs-site/`, goes to the projects page (`src/config/redirects.mjs`).

## [3.1.0] — 2026-12-26

3.1 gives every page Astro Galaxy's hero, with the header, the announcement bar and the buttons to match, puts a blog post and a project under a hero of their own with a new gallery on a project's page, adds a new footer with the site's name large across its foot, and brings the components to 84 on a new components page. Every grey on the site is now in the site's colour, and a colour test keeps it so.

### Added

- **A colour test** (`tests/e2e/colours.spec.ts`): it opens every built page in light and dark mode and fails on any tinted grey, edge or fill whose hue is far from the site's (`--rk-hue`). The brand, code highlighting and the status colours (success, warning, error, info) are left alone.
- **Fourteen more components from Velocity, 84 in all:** ButtonGroup, InputGroup, Combobox, CheckboxGroup, Toggle, Slider and Label (form), AlertDialog and HoverCard (overlay), NavigationMenu and ThemeToggle (a new Navigation group), ScrollArea, AspectRatio and Prose (content and layout), each in `src/components/ui/`, in `component-registry.json` and live on the components page. The combobox's words are under `form` in the four languages. Velocity's `Dialog` is brought up to date for AlertDialog (its new options change nothing for the dialogs already there). The theme toggle's sample has its own anchor (`#theme-toggle-component`), since the header's button is `#theme-toggle`.

### Fixed

- **Every grey in the site's colour:** Velocity's theme tints its greys, edges and fills violet, and Rocket recoloured only some of them, so the rest stayed violet next to the blue: the text greys, the header's highlighted menu item, the share bar, inline code and the components' previews. They take the site's hue now (`src/styles/theme.css`), at the same lightness and strength; the page's backgrounds are unchanged.
- **The components page's sections in the theme's colours:** the sample page sections showed Velocity's own violet backgrounds next to the theme's blue ones, so in dark mode the theme's sections read as green. They take turns on the theme's two backgrounds now, as the homepage's sections do, with cards and fills on the other of the two, the inverted band on the hero's near-black, and muted text in the theme's own grey, which keeps 4.5:1 on both (`src/pages/components/[...slug].astro`).
- **A jump to a heading stops under the header:** clicking a link in a post's or project's table of contents (or opening an address with `#heading`) put the heading at the very top of the window, behind the floating header. Headings in `.prose` now keep 104px above them (`scroll-margin-top`, the end of `src/styles/theme.css`), so they stop just under the header, on a desktop and a phone.
- **The page no longer slides sideways on a phone:** `overflow-x: clip` on `html` and `body` (the end of `src/styles/theme.css`). The hero's glow, the running row of tools and the gallery's slides are wider than a phone's screen and are cut off at their frame's edge, which Safari doesn't always do for a moving part.
- **A long post or project title no longer widens the page on a phone:** the hero's text took the width of the breadcrumbs, whose last one is the page's own title, so a long title made the page wider than the screen before its ellipsis could show. The text takes the hero's width now (`.rk-hero--entry .rk-hero__inner` in `RocketHero.astro`).
- **About no longer moves sideways on a phone:** the row of tools under The tools behind my work took its full laptop width (1152px) inside its section, so the page could be dragged left and right. The ticker is never wider than the space it's given now (`width: 100%` in `Ticker.astro`); on a laptop it's as before.
- **The header over the components page's hero:** the page told the layout it had no hero, so in light mode the header showed its light glass over the blue hero until the page's script ran; it's dark from the first paint now, as on every other page with a hero.
- **The section pills in light mode:** the pill above a section's heading (Velocity's brand `Badge`) had its words in the brand's 600, 4.2:1 on its tint; they're in the 700 now, 5.7:1 or more on both backgrounds. Dark mode is unchanged (`src/components/ui/data-display/Badge/badge.variants.ts`).
- **Outline buttons in brand and invert bands in light mode:** they took the page's own outline colours (the brand's 700), which fell to 2.0:1 on the brand band and 2.7:1 on the invert band; the bands recolour their own buttons again (`src/styles/theme.css`).
- **Code blocks without empty lines:** `CodeBlock` showed an empty gap above and below every line of code, because the line breaks and indents of its own template were kept inside its `<pre>`. Each line is written on one line now (`src/components/ui/content/CodeBlock/CodeBlock.astro`).
- **No line above the header:** once the page scrolls, no thin strip of the announcement bar shows above the header any more, in dark or light mode. The bar is often a fraction of a pixel taller than a whole number (40.4px), and its height was rounded down, so the header stuck just below the top of the screen with that fraction of the bar above it. It's rounded up now (`src/components/site/SiteHeader.astro`).

### Changed

- **The reading bar along the foot of the header:** on a post and a docs page the bar that fills as the page is read runs along the header's bottom edge, over its fine line, the full width of the page, as on Astro Galaxy; it ran along the header's top edge (`src/components/site/ReadingProgress.astro`).
- **Every hero as on Astro Galaxy:** near-black with a trace of the site's colour, in both modes, with Horizon (the site's colour as a soft wash from the hero's top edge), faint white dots that fade out towards the foot and the sides, and a soft glow (`src/components/site/RocketHero.astro`). On About, Contact, Projects, a post, a project and the components page the glow at the foot shows only on a desktop and a tablet on its side (`glow="wide"`). The other pages' hero ends in a fine line. The pill is an outline with its words in the mono font: the homepage's starts with a dot that pulses and ends in the Astro logo, every other page's starts with its icon. The blog's and projects' tags are outlines, the chosen one filled in the site's colour. The gradient ground and its settings (`ground`, `gradient` and `grid` on `RocketHero`) are gone; a site that passes them takes them out.
- **The homepage hero:** under the buttons is the site's homepage on a laptop that leans back and comes upright as it scrolls into view (`src/assets/hero/rocket.webp`); on a phone held upright it sits on a deep panel in the site's colour, still. Under the laptop are the tools, smaller, with a small label above them (`Ticker` gets `fit`, to run as wide as its column).
- **The header and the announcement bar as on Astro Galaxy:** the header runs the full width of the page, on the hero's dark ground at the top and see-through once the page scrolls, and the bar is a full-width strip in the site's colour above it (`src/components/site/SiteHeader.astro`, `src/components/fx/AnnounceBar.astro`). Below 640px the search icon and the header's button are in the phone menu only.
- **The buttons as on Astro Galaxy:** the primary is a solid fill in the site's colour with white text in both modes, the hero and the header included; the secondary is an outline in the stronger border colour with the page's own text (`src/styles/theme.css`). The closing band keeps its silver button. In dark mode the small labels of Velocity's page sections (`text-primary`) take the lighter 400, so they keep their contrast now that the primary is the deeper fill.
- **New pictures:** the demo project's gallery, the homepage hero's laptop and the README's banner and gallery show the new look.
- **No grid on the closing band on a phone held upright:** below 640px wide, held upright, the band is narrow and tall, and its grid of lines crowded the words; it's the plain blue there now, as on Astro Galaxy (`src/components/fx/ClosingBand.astro`). Tablets, laptops and a phone on its side keep the grid.
- **A new footer, with the site's name large across its foot:** the logo on the left, then the columns with headings in capitals: Navigation (Home, Services, Projects, Blog, About, Contact), Contact me (the email), Find me (the profiles, as icons) and, with `showcase` on, The theme (the docs, the components page, the theme on GitHub and its licence). Under them the site's name, large, in the site's colour, with room under the letters for the tails of g, j, p, q and y; under the name the copyright with the privacy page and the theme's credit with the line about Velocity (`src/components/site/SiteFooter.astro`). The line under the logo, the divider above the copyright and the Work and More headings are gone (`footer.work` and `footer.more` in the four languages); the new headings' words are under `footer` (`navigation`, `contactMe`, `findMe`). On a phone and a tablet the back-to-top button fades out once the name reaches it, wherever it would cover the name, the copyright or the credit (`src/components/site/BackToTop.astro`).
- **The demo project's gallery pictures and the README picture are redrawn** with the homepage hero as it is, without a laptop, and with the post The 84 Components (`src/assets/projects/astro-rocket-home.webp`, `astro-rocket-post.webp`, `astro-rocket-components.webp`, `.github/gallery.webp`).
- **The post about the components is The 84 Components now** (`the-84-components`; the old address, `/blog/the-70-components/`, forwards to it): the fourteen new components in their folders, a new `navigation/` folder, and what AlertDialog, NavigationMenu, HoverCard, CheckboxGroup, Slider and Combobox do with the browser's own parts.
- **The pictures of the demo are redrawn** with the new announcement bar and homepage line: the demo project's gallery (`src/assets/projects/astro-rocket-*.webp`) and the README's gallery.
- **The homepage hero's line** reads "I design and build fast, beautiful websites with Astro, from the first sketch to the day the site goes live.", in all four languages (`portfolio.hero.lead`).
- **The demo's announcement bar** reads "New · Astro Rocket v3.0 · Get it on GitHub and give the theme a star", with a star after the last word, linked to the theme on GitHub, in all four languages (`announcement.first`). An item can take an icon after its text (`textIcon` in `announcement.items`).
- **The README's line under the banner** reads "Check out my premium themes", linked to the themes page on hansmartens.dev, in place of the link to Astro Orbit.
- **The footer says what the theme is built on:** under the credit, "Astro Rocket is built on Velocity", with Velocity linked to its code on GitHub, in all four languages (`src/components/site/SiteFooter.astro`, `footer.builtOn`).
- **Two more lights on the gallery's panel:** the neutral grey panel behind the gallery's pictures (Studio) is lit from both bottom corners as well as from the top, in white, so it keeps no colour of its own and still sits with pictures of any colour (`src/components/site/ProjectCarousel.astro`).
- **The demo's author is the theme's maker:** the six posts about the theme and `author` in `site.config.ts` read Hans Martens in place of the made-up Alex Morgan. The demo's other made-up people stay.
- **The gallery's panel is a neutral grey:** the panel behind the gallery's pictures was lit in the site's colour, which clashed with pictures of the same colour. It's a neutral grey with a faint white light from the top now, a light grey in light mode, with a fine edge, so it sits with pictures of any colour (`src/components/site/ProjectCarousel.astro`).
- **The README's picture:** the homepage on the tilted laptop, without the phone, and the gallery's four pictures one after another, as on a project's page.
- **Lighter headings with room between the letters:** every heading is weight 600 instead of 700, with a little more space between the letters (the hero's -0.025em instead of -0.045em, the others -0.015em instead of -0.03em), so the letters no longer close up (`.rk-hero__title` in `RocketHero`, `--theme-heading-tracking` in `midnight.css`, a rule for `h1`, `h2` and `h3.font-display` at the end of `theme.css`).
- **The site's name at the foot of the footer:** large and centred, in the site's colour from light at the top to deeper at the foot, at weight 500 (`data-mark` on `SiteFooter`). On a phone or an upright tablet, the back-to-top button fades out where it would sit over the name, and comes back as the page scrolls up.
- **No Velocity in the components page's text:** the hero, the page's description, the sample timeline and logos, and the code examples in `component-registry.json` (and `.agents/components.md`) use neutral words in place of Velocity's name.
- **Two more pictures in the demo project's gallery:** the components page in dark mode and a blog post in light mode, on the same leaning laptop as the first two (`astro-rocket-components.webp`, `astro-rocket-post.webp`).
- **Cloudflare in the tickers:** the row of tools under the homepage's hero and on About ends with Cloudflare, with its logo (`brand-cloudflare` in `brand-icons.ts`, `p8` under `portfolio.ticker` in the four languages).
- **A floating share bar on a post:** while a post is read, a capsule at the foot of the screen offers the device's own share menu (where there is one), copy the link, X and LinkedIn (`src/components/blog/ShareBar.astro`, words under `shareBar` in the four languages). It shows once the hero has scrolled away and hides once the end of the text has risen above it. It replaces the share buttons beside the way back to the blog (`ShareButtons.astro` is gone). It stores nothing.
- **A post about the 70 components:** `the-70-components` says where they live, how to use one, how they take the site's colour, which browser parts they're built on and what a few of them do for visitors, with a drawn cover (`70 components` word, `blocks` icon).
- **A new components page:** it shows all 70 components, not 45: the contact form and the newsletter signup, a new group of page parts (the header, the footer, the logo, the hero, the page header, the breadcrumbs and the cookie banner) and 16 page sections, with the page hero, the section and the call-to-action band added. It opens with the theme's hero, with a search by name and links to the groups; on a laptop an index beside the page lists every component and lights up the one in view; each component has a row of its own with Preview and Code tabs (`src/pages/components/[...slug].astro`, `src/components/site/Specimen.astro`, `src/lib/showcase.ts`).
- **New options for the samples:** `headingLevel` on `PageHeader` and `PageHero`, `schema` on `Breadcrumbs` and `preview` on `ConsentBanner`, so these show on a page that has its own heading and structured data. Their defaults are unchanged.
- **The terminal sample types Astro Rocket's setup:** `TerminalDemo` replays the commands in the README (clone, install, copy the environment file, start the dev server) in place of Velocity's `create-velocity-astro`.
- **The maker's name in the footer is a link:** "Hans Martens" in the credit leads to hansmartens.dev (`src/components/site/SiteFooter.astro`).
- **What I do on the homepage:** the pill reads "From design to maintenance", the heading "What I do" and the line "Every project gets all four services", with a fourth card, Web Maintenance. The four cards sit two by two on a tablet and in one row on a laptop. The fourth card leads to the new maintenance section on the Services page. In all four languages.
- **Maintenance on the Services page:** a fourth section, Web maintenance, after optimisation, with its own What you get card and a button to contact; the hero names the fourth service in its heading, its line and its row of links. In all four languages.
- **Stars on the testimonials:** each card under What clients say starts with a row of stars in the site's colour, read out as "5 out of 5 stars". Each quote's `stars` (0 to 5) is set in `en.ts`, like the icons.
- **New pictures in the demo project's gallery:** the Freelancer Website project shows the homepage in dark mode and the projects in light mode on a laptop that leans back slightly, on a see-through ground (`src/assets/projects/astro-rocket-home.webp`, `astro-rocket-projects.webp`, 2880 × 1620, each screen taken at 1440 × 900).
- **The reading bar on the header:** on a blog post the reading bar runs along the top edge of the floating header instead of the top of the window, so it moves with the header, is as wide as it and runs into its rounded corners at both ends. It's the site's blue in both modes, so it also shows in dark mode, and the docs pages have it too (`src/components/site/ReadingProgress.astro`, `src/views/DocsView.astro`).
- **A hero on a post and a project:** a blog post and a project now open with the same hero as the other pages, centred: the breadcrumbs, the category in the pill, the title and the description, then for a post the author, the date and the reading time, for a project the buttons to the site and the code. A post's cover is pulled up over the hero's foot (`entry` and `overlap` on `RocketHero`, `.entry-media` in `src/styles/theme.css`, `src/layouts/BlogLayout.astro`, `src/views/ProjectView.astro`).
- **A new gallery on a project's page:** under the hero, a card with the gallery at the top and the facts under it. The gallery shows one large picture at a time on a panel lit in the site's colour, with the previous and next buttons, a count and a pause button at its foot and a row of small pictures to jump to one; it moves on by itself every five seconds (not under reduced motion), and the whole gallery fits on the screen. New words under `projectsPage.gallery` in all four languages (`src/components/site/ProjectCarousel.astro`).
- **The hero scrolls away with the page:** its words and buttons stay as they are while the page scrolls, without shrinking, sliding back, blurring or fading out (`src/components/site/RocketHero.astro`), on every page.
- **The AI kit, written for your site:** `AGENTS.md`, the rules (now `.agents/rules.md`), the seven skills (now `start-site`, `add-page`, `add-component`, `add-content`, `add-locale`, `connect-forms` and `rebrand`, without the `velocity-` prefix) and the docs page "Working with Claude Code" describe the theme as it is, for building your own site with an AI assistant. Steps and settings that weren't true of the theme are corrected, and neither the rules nor the comments in the code describe an upgrade tool.
- **`/llms.txt`:** a plain-text summary of the site for AI tools, built from `site.config.ts`, the menu, the projects and the posts (`src/pages/llms.txt.ts`).
- **The demo's experience:** the demo freelancer has ten years of experience, in all four languages (`portfolio` and `about` in `src/i18n/translations/`).
- **Notes for your site, not for the theme's making:** `AGENTS.md`, the README and the comments in the code describe the theme as it is, without the notes on how its design was chosen. Nothing in the site changes.
- **Form fields you can see in dark mode:** the contact form's fields, the newsletter's and the components page's had the page's own background and an edge barely lighter than it, so in dark mode they hardly showed. Every field now has the cards' edge in the site's colour, in both modes; in dark mode it takes the other of the two backgrounds from what's behind it, as a card does, and in light mode it's white (`src/styles/theme.css`).
- **Astro 7.5.0**, up from 7.4.13, with its add-ons: `@astrojs/mdx` 8.2.0, `@astrojs/node` 11.2.0, `@astrojs/react` 7.1.10, `@astrojs/netlify` 8.2.15, `@astrojs/sitemap` 3.7.7 and `@astrojs/vercel` 12.0.1. Nothing in the theme needed changing, and Node.js 22.23.4 is still the floor. The Vercel adapter's new major version deploys a site's functions on Node.js 26 when the build itself runs on Node.js 26; builds on Node.js 22 and 24 deploy as before.
- **No flash moving between pages:** the old page used to fade into the new one, and the new hero's heading (on Projects, its tags too) already stood on top of the old page while it faded; from the closing band, the footer or the open phone menu, the dark page fading into the bright hero read as a flash. Now the old page goes at once and the new one shows straight away with its own rise, as on a first visit. The project cards' covers no longer try to move into the project page.
- **Cards on the first screen fade in and rise as in Astro Rocket 2.7:** on a phone a card at the foot of the first screen was drawn in place, then pulled down and risen, so it seemed to come up from deeper. The parts below the hero are now hidden from the first paint, only the top three-quarters of the screen count as the first screen, and what's there fades in and rises 250ms after load, 80ms apart.
- **No grey header moving between pages in light mode:** clicking a menu item, the header on the new page showed its light-mode glass, grey over the hero, for about a third of a second before it turned dark; on a phone it also went grey on the page you left, as the menu closed. On a page with a hero the header is now dark from the first paint, as at the top of the page, and once a link to another page is clicked it keeps its colours. Dark mode was not affected.
- **No grid in the heroes:** no page's hero has the grid of fine lines over it any more (`grid` on `RocketHero` is off by default; the band's look keeps it).

- **Share buttons under a post, as in Velocity:** the floating share bar is gone (`ShareBar.astro` and its words in the four languages). Under the text, beside the way back to the blog, are Velocity's own share buttons again (`ShareButtons.astro`): X, LinkedIn and copy the link.
- **A card moves as one, also on the first screen:** a list inside a card, such as a plan's features, no longer rises in line by line when the card is already on the screen as the page opens (the Starter plan on the Pricing page, on a phone). Each card rises in as one block, one after another.
- **One primary button wherever the ground is dark:** the hero's button, the header's, the announcement bar's tag, the closing band's button and every primary button in dark mode (the contact form's, a post's) are now the same flat soft silver, with a thin edge and dark text (16.3:1), a step lighter on hover. The soft gradient is gone, and the closing band's button is no longer white. The outline buttons beside them have their text and icon in the same silver instead of white.
- **The gallery pictures on a laptop alone:** the demo's Astro Rocket project shows the theme on a larger laptop, without the phone, on a light neutral grey with a faint glow of the site's colour under it, instead of on the brand colour.
- **One colour: blue.** Violet is gone, and so is the colour switch in the footer: `color` in `src/config/aurora.config.mjs` is `'blue'`, Astro Rocket 2.7's. The browser no longer keeps a colour, and the privacy page no longer mentions one. The demo project's gallery shows the two blue pictures, and the README its blue picture and a blue banner.
- **No jump arriving on a post or a project in Safari:** moving from another page, the old page used to fade out over the new post's or project's picture and title while they rose, and the project cards' covers stayed on top of the picture for a moment; Safari showed it as a jump. Arriving on a post or a project, the old page now goes at once and the page's own rise plays on its own, as on a first visit.
- **The hero's words in grey steps again:** the heading stays the hero's silver, the line under it and the pill's words a step darker, the homepage's line and the ticker darker again, as before the lines went near-white. The pill and the blog's and projects' tags in the hero are solid in the brand's 700, so the hero's grid no longer shows through them; the chosen tag's words are the silver. Everything keeps 4.5:1 in both colours, on a desktop, a laptop and a phone.
- **Cards follow the zebra:** a card's background is always the other of the two backgrounds from what's behind it, in light and dark mode: the second background on the page's own background, the page's own background in a section on the second one, and the other way round again for a card inside a card. Before, dark mode's cards were one shade lighter than both and light mode's were see-through white, so some cards were the same colour as their section. The post's "On this page" box and the docs' "All docs pages" panel follow the rule too.
- **The other pages' heroes stay in the site's colour:** every hero but the homepage's runs from the brand's 500 into its 950 at the foot, instead of into black. The homepage keeps 2.7's hero, into black. The line under the heading is a lighter silver, so it keeps 4.5:1 over the lighter lower part.
- **The hero, the covers and the call to action as on Astro Rocket 2.7:** every page's hero runs from the site's bright 500 at the top into black at the foot. The covers the theme draws run from the 500 into the 900 with a grid of fine light lines that fades out towards the edges. The call to action before the footer is a rounded card on the page in the same colours, with a deep shadow in light mode; its eyebrow sits on a dark see-through pill. All text on them keeps 4.5:1 (3:1 for the large headings) in both colours.
- **The announcement bar is a capsule:** it sits above the floating header in the header's own dark glass, with the hero's colour running behind both, instead of on a strip of its own. The homepage's hero now reaches the bottom of the window with the bar on too, and the other pages' pill still lines up with the homepage's.
- **The announcement bar the header's colour, without a line on top:** the bar's glass has a little of the site's hue, so it comes out at the header's own colour on the hero's bright top instead of greyish-cyan, and the edge of both capsules is faint (5% white), so it no longer reads as a light line along the top.
- **The zebra is whole again, in both modes:** the closing part takes the opposite background of the section before it, and the footer is a step darker than the dark page (L 13%), so neither runs into the part above it.
- **New gallery pictures:** the demo's Astro Rocket project shows the current look, in blue and violet, on a MacBook and an iPhone.
- **A brighter logo:** the badge and the favicon go from the brand's 500 to its 700, as bright as 2.7's badge, instead of from the 600 to the 800. White on the badge keeps 4.5:1 or more in both colours.
- **Blue is the default colour again**, as on Astro Rocket 2.7; violet is the other.
- **Blue is Astro Rocket 2.7's blue again:** its scale, a brighter sky blue (hue 255), replaces Tailwind's blue; the favicon, the share images, the browser's toolbar colour and the logo files follow.
- **The hero's pill at the same height on a laptop:** on a desktop window up to about 910px high, the other pages' hero starts its pill at the same height as the homepage's (192px from the top at 800px high and lower), so it doesn't jump between pages. Taller windows and phones are unchanged.
- **The grid is back in the heroes:** every page's hero is the gradient from top to bottom again, the homepage's on every screen size, and every page but the homepage has its grid of fine lines again, only in the middle on a desktop (`grid` on `RocketHero`, on by default; the homepage sets `grid={false}`). About, Contact and Search drop the band's look.
- **The demo project's gallery:** four pictures of the theme on a MacBook and an iPhone, the homepage and the projects in Violet and in Blue, on a light ground in the same colour, so the devices stand out.
- **No lines between the sections:** the lit lines under the hero, between the sections, above the closing band and above the footer are gone, in light and dark mode. Each part has its own background, and the change of background is the border. `EdgeLight` and the `edge` prop of `Section` and `ClosingCta` are removed. The divider above the footer's copyright stays.
- **More projects:** a project's page shows the three projects that follow it, three in a row. With fewer, the cards keep that size and sit in the middle.
- **The README's banner:** violet, with "2 colours" and the two colours' dots, and without the moving light and the dots that are gone from the theme.
- **The animations post:** "The Moving Light and the Animations" is now "The Animations" at `/blog/the-animations/`, without the light, the side reveals and the scroll effects that are gone; the old address redirects (`src/config/redirects.mjs`). The Astro Rocket project's text no longer mentions the moving light or the dot grid.
- **The footer's line in light mode:** the line above the copyright in the dark footer is now dark mode's dark line in light mode too, instead of light mode's light grey (`--rk-divider` is worked out again in `.rk-dark-scope`).
- **A dark footer in both modes:** in light mode the footer is now the same as in dark mode, on the dark blue-grey of dark mode's page, with the same light text.
- **Tag rows stay still:** the tags in the blog's and the projects' heroes, the search page's topics and the tags under a post no longer slide in (`data-no-reveal`).
- **One light colour in the hero:** the heading, the main hero button, the header's button over the hero, the announcement bar's tag and the main button under a project in dark mode share one soft silver (a light grey with a trace of the site's colour). The buttons and the tag have a soft gradient, a thin edge and dark text (13.6:1), after 2.7's light button.
- **A real search page:** before anything is typed it shows the posts' and projects' topics. Results are cards with what each one is (post, project or page) and the matching words marked, with filters for posts, projects and pages; when nothing is found it says so, with the topics below. In all four languages.
- **The search field says "Search this site…"** instead of "Search articles and pages…", in all four languages.
- **An icon on every project card:** like the posts, each project's drawn cover shows an icon above its name: its own `icon`, or one for its category (`projectIcon` in `src/lib/projects.ts`: a globe for websites, a package for products, code for open source). The demo's projects each have their own icon.
- **The closing band's button on hover in light mode:** it turned the page's dark brand colour under its dark text; now it takes the band's pale tint, as in dark mode.
- **A lighter dark mode:** the page's own background, the darker half of the zebra, is a dark blue-grey (L 17%) instead of near-black. Posts and projects sit on it too; the second background and the cards stay a step lighter.
- **Solid and outline buttons:** the primary button is solid only, without the frame inside it; the secondary is an outline on a transparent ground, without tint or blur. Both have a 1px border, so a pair is exactly the same size. The Services page's buttons are plain outlines (`rk-framed` is gone).
- **Outline buttons in the site's colour:** on the page their edge is in the site's colour in both modes, and their text in light mode; in the hero and the closing band they stay light.
- **A calm page:** the moving light behind the page is gone, and so are the dots, the sections' veils and glows, and the light in the `ground="light"` hero. The sections take turns on two quiet backgrounds (the zebra) in both modes: `--rk-alt` is now a solid shade with a hint of the site's colour.
- **Cards with an edge in the site's colour,** so they stand out from the zebra. In dark mode they're solid and one shade lighter than the sections instead of glass, and the drifting glow behind a row of cards is gone. Grey text on them keeps at least 6.9:1.
- **Still border lines:** the lit lines between the parts of a page no longer have a flash running over them. `delay` on `EdgeLight`, and in `edge` on `Section` and `ClosingCta`, is gone.
- **The closing band is centred:** its eyebrow, heading, line and buttons.
- **"Read the post" and "View the project"** with an arrow at the foot of every post and project card, in all four languages.
- **Softer whites in the hero:** the heading is the brand's 100 instead of near-white; the light button in the hero and the header, and the announcement bar's tag, are the brand's 100 with brand text (the 50 on hover); the ticker's words and logos in the hero are the grey of the text under the heading.
- **A darker announcement bar:** the brand's 900 at the sides and 800 in the middle, with a soft glow, so it stands apart from the hero's 700 top.
- **No black buttons in light mode:** the primary colour is the brand's 600 in light mode (white text, the 700 on hover), so primary buttons and the labels that use the colour are in the site's colour. "Back to blog" under a post is an outline button, as "All projects" under a project.
- **Framed buttons on the Services page:** the button under each service has the frame of a project's hero buttons (`rk-framed` in `theme.css`): glass with a tint of the site's colour in dark mode, white with brand text in light mode.
- **The phone menu follows the page's mode:** opened over the hero in light mode it's light, as the header further down the page; closed, the header is dark over the hero again.
- **A project's page is built as a blog post:** no hero, on the page's own background, so the screenshots never sit on the site's colour. Under the breadcrumbs comes the gallery, where a post has its cover (the drawn cover without one), then the category and year, the title, the description, the facts and the buttons, then the text. The carousel's buttons and dots get a light look in light mode.
- **The search field** on the search page is the brand's 900 with a soft edge in the site's colour, a lighter placeholder (7:1) and light text and clear button in both modes.
- **No grid in the heroes:** every hero is a plain gradient; `grid` on `RocketHero` (off by default, on for the band's look) adds the grid of fine lines.
- **A rocket in the logo:** while `name` in `site.config.ts` is still "Astro Rocket", the badge in the header and the footer and the favicon show Lucide's rocket; with your own name they show its first letter (`src/config/brand-mark.mjs`).
- **The site name in the brand colour in light mode**, beside the badge in the header and the footer.
- **Smaller project cards, three to a row:** the homepage shows three projects in one row, and the projects page three to a row.
- **The demo has no colour switch** (`colorSwitch: false`): it shows the default colour. The switch stays in the theme for sites that want it.
- **The demo's announcement bar can't be closed** (`closable: false`), so it always shows. The privacy pages only say the browser keeps a closed bar when the bar has a close button.
- **The homepage hero is a gradient again**, as in 2.7: the brand's 600 at the top through dark violet into black, with a grid of fine lines, without the highlighted line (`gradient` on `RocketHero`). The other pages keep their hero. The announcement bar is darker in violet.
- **Every card is glass:** tiles, cards on Services and Contact, the docs' page buttons, the newsletter card and the components page's cards. `ProofTile` is glass unless `glass={false}`.
- **Buttons have rounded corners again** (Velocity's own radius) instead of being round, so they sit next to the highlighted heading without competing with it.
- **A calmer design in dark mode, after deployvelocity.com:** a near-black page with one calm light in two tints, a dark veil over each section and a darker reading veil on posts and project pages; the hero's own ribbon of light that slowly bends, darker at the sides, with the dots and a grid of lines; the homepage heading's last line highlighted; glass cards and a glass header at rest and on scroll. Light mode keeps its look, with frosted glass cards.
- **A search icon in the header** opens the search page. Before, only the phone menu led to search.
- **The newsletter signup moved from above the footer to under each blog post**, as a card (`src/components/blog/NewsletterSignup.astro`). `newsletter: false` still removes it.
- **The flash on the section borders runs in dark mode only.** In light mode the lines stand still.

## [3.0.0] — 2026-11-30

3.0 is a rebuild. Astro Rocket now runs on the base of Astro Aurora, a theme by the same author, which is built on Velocity by Southwell Media. It keeps 2.7's name, its purpose (a website for a freelance web designer or developer), the order of its homepage sections, its Services page, its projects and its blog. Nearly every file changed, so it isn't an update to merge into a 2.7 site: start from 3.0 and move your settings and content across, as [Migrating from 2.7](#migrating-from-27) describes.

### Added

- **Aurora's moving light and dots** behind the whole page, and a dark hero in the site's colour on every page, the same in light and dark mode, with a light of its own. The light runs only on a device with a graphics chip and stands still under reduced motion.
- **Shared parts for every page:** `Section`, `SectionHead` and `ProofTile` (2.7's tile), so every page has 2.7's spacing, headings, tiles and width, with the sections taking turns on two backgrounds.
- **One settings file,** `src/config/aurora.config.mjs`: the language, the colour, the projects, the animations, the newsletter, the reading bar, comments, the components page and the announcement bar.
- **Docs** at `/docs/`: fourteen pages on setting up the theme and making it yours, linked from the footer and the demo's announcement bar. `docs: false` in `aurora.config.mjs` removes them.
- **The back-to-top button** from 2.7, with its progress ring, on every page. `backToTop: false` removes it.
- **Redirects** from 2.7's blog posts to the blog, in `src/config/redirects.mjs`.
- **A letter logo:** the first letter of the site's name in a badge in the site's colour, in the header, the footer and the favicon, which the build writes. `letter: false` in `site.config.ts` uses your own logo files.
- **An About page about a person,** a **privacy page** in four languages, and a newsletter confirmation page.
- **Spanish and French** beside English and Dutch: `language` sets the whole site, including the forms' emails and the privacy page.
- **A double opt-in newsletter** in the footer: a signup gets an email with a link, and the address goes into Resend's contacts only after the click.
- **An announcement bar** above the header, which visitors can close; `closable: false` leaves out the close button.
- **Lit borders:** every border between the parts of a page is a line in the site's colour with a flash of light running over it, after deployvelocity.com (`EdgeLight`).
- **The project page's split hero from 2.7,** with its gallery: the title, the facts and the buttons to the site and the code on the left, pictures and videos to swipe through on the right (`gallery` in a project's fields). `urlLabel` sets the words on the first button.
- **A colour switch in the footer** for the demo (`colorSwitch` in `aurora.config.mjs`): two dots, blue and violet. The browser keeps the choice, and the privacy page says so when it's on. Off, a site keeps the one colour of `color`.
- **A floating share bar under each post,** after deployvelocity.com: the device's own share menu (on a phone), copy the link, X and LinkedIn. It stores nothing.
- **Five new demo posts** on setting up the theme, with covers the theme draws from a word and an icon.

### Changed

- **The design:** 2.7's layout, rebuilt on the new base with Aurora's light, glass cards and a header with no background at the top of the page.
- **Colour:** two colours, Blue and Violet, set with `color` in `aurora.config.mjs`. Blue is the default and moves to a truer blue; Violet is Astro Aurora's.
- **The buttons** are round. The homepage hero's two buttons each have an icon and are the same size; on a phone held upright they stack and fill the width.
- **The hero's pill** has a pulsing light on the homepage and an icon on every other page.
- **A blog post** is laid out as in Astro Aurora: the breadcrumbs and the cover at the top, then the category, date and reading time, the title, the description and the author, the text with its table of contents, and the related posts under it.
- **Light and dark:** a button in the header switches between them. `defaultTheme` in `site.config.ts` sets the first visit: `'dark'` in the demo, `'light'` or `'system'`.
- **The animations:** the hero's parts slide up one after another, the header drops in when a visitor arrives, the top of a post slides in the same way, and sections and cards rise into view as they're scrolled to, each card as a whole. `motion: false` turns them off.
- **The forms** are Astro Actions that send through Resend's REST API. 2.7's limit of five submissions a minute per address came along. Without a way to deliver, a live site refuses a submission instead of losing it.
- **The newsletter's Resend setting** is `RESEND_SEGMENT_ID`: Resend has renamed audiences to segments.
- **Comments** come from Giscus or Artalk, set in `aurora.config.mjs` → `comments`.
- **Velocity's components:** 70 (41 UI components, 10 patterns, 15 page sections and more), shown on the components page with their description and code.

### Removed

- **The colour selector** in the header, and six of the eight colours: Indigo, Teal, Emerald, Cyan, Sky and Purple.
- **The typed headline,** the Lighthouse score blocks, the cursor trail, and the hero's grid, beam and scroll indicator.
- **Several languages on one site with a language switcher,** as 2.7 offered for English and Dutch. A 3.0 site has one language; Velocity's `velocity-add-locale` skill sets up several.
- **Cusdis comments** and **Umami analytics.** Velocity's Google Analytics and Tag Manager settings remain.
- **The Docker files** and the nginx preview container.
- **2.7's 25 blog posts.** Their addresses redirect to the blog (`src/config/redirects.mjs`).
- **The components** `TypingEffect`, `PostLink`, `Counter`, `LetterGlitch`, `LighthouseScores` and `YouTube`, and the Simple Icons set. Velocity's `VideoEmbed` plays a YouTube video; icons are Lucide, plus the brand marks in `brand-icons.ts`.

### Migrating from 2.7

1. **Start from 3.0:** clone it into a new folder, `pnpm install`, `cp .env.example .env`.
2. **Who you are:** copy your name, description, email and social links from 2.7's `src/config/site.config.ts` into 3.0's. Your GitHub link there becomes the GitHub icon in the header.
3. **Colour:** 2.7 set the first colour in `src/layouts/BaseLayout.astro` (`data-theme="blue"`). In 3.0 it's `color` in `aurora.config.mjs`, and it's `'blue'`, 2.7's blue. 2.7's other colours (Indigo, Teal, Emerald, Cyan, Sky, Purple and Violet) don't exist in 3.0; for another colour, change the blue scale in `src/styles/theme.css` and its values in `src/config/colors.mjs`.
4. **Logo:** keep the letter badge, or set `letter: false` and put your `logo-full.svg`, `logo-full-dark.svg` and `public/favicon.svg` in place.
5. **Projects:** copy them into `src/content/projects/en/`. Rename `image` to `cover` and `imageAlt` to `coverAlt`, and add a `category` (`website`, `product` or `open-source`) and a `year`, which 3.0 requires. `icon` and `gallery` work as in 2.7; `meta`, `role`, `placeholder` and `toc` are no longer read.
6. **Blog posts:** copy them into `src/content/blog/en/`. Give each a `category` (`product`, `engineering` or `writing`), and if you like a `cover` word and an `icon`. `svgSlug`, `faqs` and `toc` are no longer read; a post that still has them builds. An `.mdx` post that imports a removed component has to lose that import.
7. **Comments:** move 2.7's `articleFeatures.comments` from `site.config.ts` to `comments` in `aurora.config.mjs`. A post's `comments: false` works as before.
8. **Forms:** `RESEND_API_KEY` and `RESEND_FROM_EMAIL` keep their names. `RESEND_AUDIENCE_ID` becomes `RESEND_SEGMENT_ID`; the ID is in Resend's dashboard under Segments. New signups confirm by email; existing contacts are untouched. Set `SITE_URL`, which the confirmation link uses.
9. **Settings that no longer exist:** `DEMO_DARK_MODE`, `PUBLIC_UMAMI_WEBSITE_ID` and `PUBLIC_UMAMI_SRC`. Remove them from your host's settings.
10. **Words:** set `language` in `aurora.config.mjs`. Your page text goes in `src/i18n/translations/<language>.ts`, grouped by page. A 2.7 site in Dutch moves its posts to `src/content/blog/nl/` and its projects to `src/content/projects/nl/`.
11. **Old addresses:** `src/config/redirects.mjs` sends 2.7's demo posts to the blog. Remove those lines for posts you bring across, and add your own old addresses there.
12. **Check:** `pnpm validate`, then `pnpm build && pnpm test:e2e`.

## 2.7, after 2.7.0 — never released

These changes were on 2.7's main branch after 2.7.0 and were never released. 3.0 replaced the code they describe; the rate limit and reading the Resend settings at request time came along.

### Changed

- **Deploying to Netlify or Cloudflare needs its adapter installed first.** Run `pnpm add -D @astrojs/netlify` or `pnpm add -D @astrojs/cloudflare`, then build as before. **A site already deploying to either platform will fail its first build after merging this until that package is added.** The build stops and names the package to install, rather than falling back to the Vercel adapter and writing output for the wrong platform. The README's deployment section carries the command in the Netlify and Cloudflare instructions.
- **Only the Vercel adapter ships as a dependency.** All three were imported at the top of `astro.config.mjs` and listed in `dependencies`, so every clone installed all three — and with them the whole of two platforms' build toolchains, whichever platform the site was going to. A production install goes from 1,154 packages to 673, and `pnpm audit --prod` from 206 findings to 118, of which the high findings fall from 101 to 55. The two critical findings do not go: both are the same node-tar advisory, reached through Vercel's own adapter and through `astro-icon`, and both are build-time tools that no deployed site runs. `resolveAdapter()` now loads the target's adapter with a dynamic import, so a build reads only the adapter it is building for.

### Added

- **The two public form endpoints count requests per address.** `/api/contact` and `/api/newsletter` allow five per address a minute and answer `429` with `Retry-After` past that, checked before the request body is read. Both routes are unauthenticated and spend the site owner's Resend account — one sends mail from their domain, the other writes into their audience — and validation and the honeypot stop a bot that fills every field, not somebody who reads the form once and posts it in a loop. The count lives in each server instance's memory, so it stops one client hammering one warm instance; it cannot stop a request spread across many addresses, and on a serverless host the ceiling is five times however many instances are warm, with a cold start beginning again at zero. A limiter in front of the site — Vercel's firewall, Cloudflare's rate limiting, Netlify's — sees the request before any of this runs and holds one count for every instance, and is what a site facing real pressure should use. When no client address can be read the request is allowed: a contact form that refuses real enquiries is a worse failure than one that is occasionally spammed. The map of tracked addresses is swept on write and capped at 10,000, so rotating addresses cannot grow it without limit.
- **The local preview container sends the security headers.** The three deploy targets each send five, from `vercel.json`, `netlify.toml` and `public/_headers`; the container sent none and named its exact nginx version in every response. It now sends four from `nginx-security-headers.conf`, with `server_tokens off`. `Strict-Transport-Security` is the one left out: the container serves plain HTTP on localhost, where a browser ignores the header, and `localhost` is one host shared by every project on a machine, so a browser that did honour it would force HTTPS on every other local server. The headers sit in their own file because a location block that sets any header of its own stops inheriting the server block's list, and both locations here set `Cache-Control`.
- **Dependabot covers npm and the workflow's action pins**, monthly and grouped. Astro, its adapters and its integrations move together, because mixing versions across them breaks a build in a way the error does not explain. Majors arrive on their own, each needing the build, the three deploy targets and the preview container checked by hand.
- **CI reads the new behaviour back.** The container job asserts all four headers on four kinds of response — a page, a 404, the `501` from `/api/`, and a hashed asset — each of which is a way nginx drops a header with no configuration error to see, and asserts that the `Server` header carries no version. The Vercel matrix leg asserts that a build for an absent adapter stops and names the package; the Netlify and Cloudflare legs install their adapter first, so those legs run the command the README gives. The quality job reports `pnpm audit` into the run summary for the production tree and the whole tree separately, and never blocks on it.
- **`src/fonts/` gives the share images a font for other scripts.** sharp draws the cards with the fonts installed on the machine running the build, and whether that machine has Chinese, Japanese or Arabic letters is up to the host. A letter no installed font has comes out as a box. A `.ttf`, `.otf`, `.ttc` or `.woff` in `src/fonts/` is added to what fontconfig searches, from the top of `astro.config.mjs`, before anything is drawn; the machine's own fonts stay in. A build whose card has letters outside the Latin alphabet, with nothing in `src/fonts/`, says so in the log. This works where fontconfig keeps its settings in `/etc/fonts`, as Linux does; it was tried on a Linux machine with its Chinese fonts hidden, not yet on a hosted builder.

### Removed

- **`NEWSLETTER_API_KEY` is gone from the env schema.** It was declared as a server secret and read nowhere, while `.env.example` described it as "used by the /api/newsletter endpoint" — so anyone following that file would set a key believing it guarded the route. It never did. `/api/newsletter` is guarded by schema validation, the honeypot and the per-address rate limit. Setting the variable now has no effect and no error; remove it from your `.env` when convenient.

### Security

- **The workflow token is restricted to `contents: read`.** There was no `permissions` block, so each job ran with the default token, which on a push to this repository can write to it. The three jobs check out the code, build it and read the output back, so an action or a package install script was running with push rights it has no use for.
- **Each action in the workflow is pinned to a commit** rather than a version tag, with the version in a comment beside it. A tag is a moving reference: whoever publishes an action can repoint `v7` at any commit, and that commit then runs with the repository checked out. `pnpm/action-setup` makes the point — its `v6` tag is its own commit, shared with none of its v6.x releases, so what `@v6` resolved to was already a question only the publisher could answer. Each pin is the commit its tag resolved to at the time, so nothing about what runs has changed. Dependabot raises the same updates against commit pins as against tags.
- **A pull request's additions to the dependency tree are reviewed before it merges.** `dependency-review-action` compares the base and the head and fails the pull request on a new high-severity advisory. It complements the audit step in the quality job, which reports the whole tree and blocks nothing: that number is mostly build tooling and mostly unpatchable, while an advisory a pull request is about to add is worth declining while the change is still a proposal. The threshold is `high` rather than the default `low`, because a theme carries a long tail of transitive moderates with no patch, and a gate that fires on those blocks Dependabot's own updates and teaches everyone to merge past it.
- **The Resend secrets are read at request time, not written into the build.** `/api/contact` and `/api/newsletter` read `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `RESEND_AUDIENCE_ID` through `import.meta.env`, which substitutes each value when the bundle is built; the keys ended up inside the built server chunks. They import from `astro:env/server` now, so each is a lookup when the request arrives. **This changes what a key change on your host does:** before, the deployed function held the value it was built with, and editing the variable in a platform dashboard did nothing until the next build — which looks exactly like a rotation that worked. It takes effect now without rebuilding. `src/lib/email.ts` already read the same variables this way; `secret-reads.test.ts` fails if either spelling comes back, because the two behave identically everywhere except in the build output.

### Fixed

- **A tag in Chinese, Japanese, Korean, Russian, Greek or Arabic no longer stops the build.** `tagToSlug` kept only `a-z` and `0-9`, so a tag written only in another script became an empty slug, and the build failed at `/blog/tag/` with "Missing parameter: tag". A tag that mixed scripts lost its other letters: "Astro 中文" became `astro`, the same page as "Astro". Slugs now keep the letters of every script (`中文`, `привет-мир`). Latin tags give the same slugs as before, accents still dropped, so no existing tag address changes.
- **A share image's title wraps in Chinese, Japanese and Korean.** The layout broke lines only at spaces and counted every character as half a font size wide. A title in these scripts has no spaces and characters twice that width, so it ran off the right edge of the card, and so did the description under it. Wide characters now count double and a line may break between them, never before closing punctuation such as `，` or `。`. Latin titles are measured as before, and the 73 cards of the demo are byte-identical.

- **Three of the four descriptions of the newsletter signup were out of date.** The form moved into the brand column of the `columns` footer and switched on by default, and only the blog post documenting it said so. The README placed it in the "follow along" section of the blog index and every post and called it off by default; the type comment in `site.config.ts` repeated both errors, opening "Off by default, and deliberately so" above a value of `true`. `BlogIndexView.astro` and `BlogLayout.astro` each kept a comment introducing a signup with no code under it, left behind when the form moved.
- **Four files named Node 22.12.0 as the floor**, which `engines` raised to 22.23.4 in 2.7.0: the contributing guide, the getting-started post, the bug-report template and a comment in the Dockerfile. Each told a reader a version `pnpm install` would then refuse. The README was already correct because a test compared it against `engines`; `readme-claims.test.ts` now reads the other four as well.

## [2.7.0] — 2026-11-18

### Changed

- **Astro 7.4.12**, up from 7.3.1. Nothing in the theme needed changing and no API moved, but this release carries one requirement that does reach every site built on it, so it is a minor rather than a patch. Astro publishes upgrade guides for major versions only, so there is none to follow for 7.4; the 7.4.0 to 7.4.12 changelog entries are the migration record.
- **Node.js 22.23.4 is the new floor**, up from 22.12.0, and a site on Node 22.12 through 22.22 that merges this will not build until its runtime moves. The floor rose twice inside the 7.4 line: 7.4.0 took it to 22.22.0, and 7.4.2 took it to 22.23.4 to pick up the fixes from the October 2026 Node.js security releases. That second move is why a requirement changed in a patch release at all — Astro's support policy lets the core team raise the Maintenance LTS minimum in a patch when a disclosed and fixed Node.js security flaw affects Astro, and an older Node 22 is one running without those fixes. The README's prerequisite and the `engines` field both follow, and `readme-claims.test.ts` compares the two.
- **7.4 replaces the bundler.** `esbuild` leaves the dependency tree and `rolldown` enters it, Vite moves from ^8.0.13 to ^8.3.6, and `@astrojs/compiler-rs` from ^0.4.0 to ^0.5.2. `@astrojs/runtime` and `@astrojs/vite-plugin-astro` are new; `clsx`, `common-ancestor-path`, `find-proc`, `js-yaml`, `semver` and `yargs-parser` are gone. The lockfile grows from 1297 resolutions to 1364.
- **No integration needed upgrading.** Astro's `peerDependencies` are unchanged between 7.3.1 and 7.4.12, so `@astrojs/mdx` 8.0.0, the Vercel, Netlify and Cloudflare adapters, `@astrojs/react`, `@astrojs/sitemap` and `@astrojs/check` all stay where they are.
- **The built bytes change on every page, and the rendering does not.** Two causes, both from the new compiler and bundler. Whitespace between an HTML comment and the element after it is no longer emitted — 1173 occurrences across the site's 89 pages — and the minifier rewrites inline scripts differently, turning `!r||!s||(…)` into `r&&s&&(…)` and the like. Anyone who diffs their built output against a previous build will see it move everywhere; nothing about what a visitor sees moves with it.
- Verified by building the site on both versions and comparing the rendered pages pixel for pixel, in both colour modes: every page is identical apart from the component showcase, where comparing 7.3.1 against *itself* produces differences of the same size, because that page animates. Build output is 88 pages either way, `astro check` reports 0 errors and 0 warnings, and all 168 tests pass.


## [2.6.0] — 2026-09-03

### Changed

- **Astro 7.3.1**, up from 7.2.0 — nothing is deprecated and no migration is required, so a site built on this theme needs no changes when it merges this. 7.3.1 rather than 7.3.0: 7.3.0 carried an error that stopped projects using `astro:assets` from starting or building, and this theme uses `astro:assets` in four places. What 7.3 adds is opt-in or for authors of custom services — an `--ignore-lock` flag for `astro preview` so several preview servers can run at once, and a `logger` argument for custom image services and for cache providers, so their messages go through the configured logger and respect the log level instead of going straight to the console. Astro's own Sharp service and `memoryCache()` now use it; this theme defines neither a custom image service nor a cache provider.
- Two of 7.3's fixes reach this theme: Astro's remaining internal warnings and errors now go through the configured logger rather than the console, and build performance improves for sites with many pages drawn from many modules. Three do not — the server-island fix for styles, links and scripts missing from content-collection entries, the `experimental.incrementalBuild` concurrency work, and the `memoryCache()` fix for `Vary: Cookie` — because the theme uses none of those. One is worth knowing for anyone who turns i18n on with a fallback: a page such as `src/pages/en/enterprise.astro` under `fallback: { es: 'en' }` used to generate `/es/esterprise`, since the locale code was rewritten wherever it appeared rather than only at the front. The theme ships i18n without a `fallback`, so it was never affected; a site that adds one was.
- **`@astrojs/mdx` 8.0.0**, up from 7.0.3. The major moves MDX file processing into the Markdown processors, and upstream's migration note is short: a project that has not explicitly installed a Markdown processor needs to do nothing. This theme sets `markdown.shikiConfig` and no `processor`, so it falls through to Sätteri and the requirement that applies is `@astrojs/markdown-satteri` 0.4.0 or later — which Astro 7.3.1 already brings. A fork that has configured `processor: unified()` needs `@astrojs/markdown-remark` 7.3.0 or later; both packages declare that one as an optional peer, required only when `unified()` is in use.
- The upgrade takes weight out rather than adding it. mdx no longer carries its own processing chain: the install removed 117 packages, the lockfile went from 1420 resolutions to 1297, `@astrojs/markdown-remark` leaves the tree altogether — it was present only because mdx 7.0.3 pinned it at 7.2.1 — and `@astrojs/markdown-satteri` collapses from two copies to one. Neither of mdx 8's two patch fixes applies here: this theme does not set `extendMarkdownConfig`, and it configures no `remarkPlugins`, `rehypePlugins`, `recmaPlugins` or `remarkRehype`.
- Verified by rendering the whole site on both versions and comparing all 90 pages: every one is identical apart from Astro's per-build random component ids and the generator meta tag. Lighthouse over three runs of each build holds performance, accessibility, best practices and SEO at 100, with CLS 0 and TBT 0 on both.
- The README's Astro badge follows the pin, which `readme-claims.test.ts` enforces. Node.js 22.12.0+ is still the floor.

### Fixed

- Dark-mode contrast figure for the primary button corrected to 4.56:1 (amber, at rest). All twelve themes clear WCAG AA.
- The README and the configuration guide now point at `colourThemes` in `src/lib/themes.ts` for the list of themes.

## [2.5.3] — 2026-08-14

### Fixed

- All build-time variables now reach a Docker build. Only `SITE_URL` was passed in, so a site built with `docker compose up --build`, or exported with `docker compose run --rm export`, carried no analytics, consent banner or verification tags. Reported by [@0Ky](https://github.com/0Ky) in [#652](https://github.com/hansmartensdev/astro-rocket/issues/652).
- `PUBLIC_GOOGLE_MAPS_API_KEY` added to `.env.example`, which also now states which variables reach a Docker build.
- `AGENTS.md` gave the wrong number of colour themes.

### Changed

- A rule for accepting a feature into the theme: does a general user need it, and does the theme need it.

## [2.5.2] — 2026-08-13

### Fixed

- **`docker compose run --rm export` wrote `http://localhost:4321` into every canonical tag.** The export service builds the files people put on a host, and it was the one service in `compose.yml` with no `SITE_URL` build argument, so it took the Dockerfile's preview default. A site exported that way told search engines its canonical home was `localhost:4321`, and said so in the sitemap and `og:image` too. Nothing warned: `[site-url-check]` only speaks when `SITE_URL` is unset, and it was set — to the wrong thing — while `verify-site-url` compares the canonical against the JSON-LD, and both agreed. The service now takes `SITE_URL` the way the preview does, defaulting to empty rather than to localhost, so a build with no address falls back to the placeholder domain and warns instead of shipping a wrong one in silence. `docker compose up --build` was never affected.
- **The container CI job could not fail.** Its readiness step tried thirty times to reach the container and then ended on `sleep`, which succeeds — so a container that never served passed the step that exists to notice. It now prints the compose logs and exits 1. The job also runs through `docker compose` rather than `docker build`, so it exercises what the README documents, and it reads the canonical tag and the sitemap out of both the served preview and the exported files: the guards inside the build cannot see a wrong address, only the output can.

## [2.5.1] — 2026-08-12

### Fixed

- **The README asked for the wrong pnpm.** Its prerequisites said pnpm 9.x while `packageManager` pins 10.33.0 — the first instruction a newcomer follows, and it was wrong. The Astro and Tailwind badges named 7.0 and 4.0 against the 7.2.0 and ^4.3.1 that `package.json` declares. A test now compares the two: every `pnpm` command the README documents has to be a script that exists, the Node and pnpm versions have to match `engines` and `packageManager`, and each version badge has to match the dependency it names. `component-count.test.ts` already guarded the component figure; this covers the rest of what can be checked against the repository, and each of its six checks was confirmed to fail when the claim it guards is broken.
- **`pnpm test:e2e` had no tests to run.** The README documented it and `@playwright/test` was a dependency, but there was no Playwright configuration and no spec file anywhere in the repository, so the documented command failed with "No tests found". A starter theme handing somebody a command that errors is worse than not offering one, and what end-to-end tests would have covered is covered: 142 unit tests, and a CI job that exercises the built site over HTTP through the preview container. The script, the dependency and Playwright's output directories are gone, and every command the README documents is now a script that exists.
- **`.gitignore` named seven things that do not exist.** Six were files that have never appeared in this repository's history — two documents from the boilerplate this theme's ancestor was forked from, and four screenshots belonging to another site. They arrived with the file when the theme was cloned. The seventh was `public/pagefind/`: the search integration writes its index into whichever directory the active adapter builds into, so nothing has ever written there. A `.gitignore` is read by anyone working out how a repository is laid out, and entries pointing at absent files describe a project that is not this one.

### Added

- **Two sections at the top of the README.** "Run it" gives both ways to start in six lines — clone and `pnpm dev`, or `docker compose up --build` with nothing else installed — rather than leaving Quick Start a hundred and fifty lines below the feature table. "Good to know" names the three things people reasonably expect and do not get: there is no CMS or admin, the contact form and newsletter need a Resend key before they deliver, and search is indexed at build time so `astro dev` has none.

## [2.5.0] — 2026-08-12

### Added

- **A Docker preview of the built site.** `docker compose up --build` serves the theme on `localhost:4321` without Node, pnpm or a dependency tree on your own machine, and `docker compose run --rm export` writes the build into `./dist` instead. Two stages: the build stage installs and runs `astro build`, and the runtime image is nginx carrying the generated files and nothing else — no Node, no pnpm, no Astro. It answers two things at once. Somebody weighing up the theme can see it running with only Docker installed, and somebody wary of what a dependency tree's install scripts might read can keep that install inside a container that sees this repository and nothing else of theirs. The contact form and the newsletter are the theme's only routes that are not prerendered, so they are absent from the static build the container serves; rather than a bare 404 — which reaches the form as unparseable text and surfaces as "Failed to send message", reading like a fault in the theme — nginx answers `/api/` with a 501 and a JSON body in the shape the form already parses, so the reason appears in the form itself. pnpm comes from the `packageManager` field rather than a version pinned in the Dockerfile, and `dist/client` is served because that is what Astro writes before any adapter copies it into its own layout, so the container is not tied to one deploy target. A CI job builds the image on every push and exercises it — the home page, a nested page, a 404, and a `POST` to `/api/contact` that has to answer 501 with a parseable body — because nothing else here would notice it breaking. Proposed, with a complete working setup, by [@0Ky](https://github.com/0Ky) in [#652](https://github.com/hansmartensdev/astro-rocket/issues/652).

### Fixed

- **The LetterGlitch tutorial publishes the component the theme actually ships.** That post hands a reader two whole files to copy, and both had fallen behind. The React component was two versions old: it still read the canvas size on every frame, and it carried the off-screen animation loop and per-frame colour parsing that were reported as [#646](https://github.com/hansmartensdev/astro-rocket/issues/646) and fixed in 2.4.1. The Astro wrapper had no `maxWidth` prop and none of the shadow treatment, so anyone following the post built a near-black band with no shadow in either colour mode and no way to know what was missing. Both blocks are now the files, character for character, and the notes under the component explain the two faults rather than describing the code that had them. A note at the top tells anyone who copied the old version to copy it again.
- **A test checks every file a tutorial tells a reader to save.** The drift above went unnoticed for three months because nothing compared a published code block against the file it claimed to be. Any post that writes "Save this as `some/path`" and follows it with a code block is now making a promise the suite checks, so a new tutorial is covered the day it is written. It fails three ways, each one confirmed: the file changes and the post does not, the post names a path the theme does not have, and the phrasing drifts so nothing is found at all — the last guarding the check itself, which would otherwise pass by finding nothing.

### Changed

- **CI runs the tests.** The workflow ran the linter and the type checker and never the test suite, and neither did `validate`, so 136 tests only ran when somebody typed the command — leaving every guarantee they encode unenforced between commits, including the site-address agreement added in 2.4.0 and the tutorial check added here. A new `test:run` script is vitest without the watcher, so CI and `validate` both terminate; `validate` runs it before the build, because two seconds of tests should fail ahead of twenty seconds of building. pnpm is pinned once in `packageManager` and the workflow's own version pin is gone, so the container, CI and a developer's machine read the same value — CI had been on 9 while the lockfile was written by 10.33. The README's badge row gains the build status, which now means the tests passed rather than only the linter.

## [2.4.1] — 2026-08-11

### Fixed

- **The LetterGlitch effect no longer runs while it is off screen, and no longer parses colours on every frame.** Two faults, one visible symptom: frames long enough to make other animations stutter as scrolling revealed them. The first is that the animation loop started at mount and ran until unmount, with no pause when the canvas left the viewport — and the effect usually sits at the foot of a page, so it consumed frames for an entire visit while the reader was somewhere else. An `IntersectionObserver` now starts the loop on entry and cancels it on exit, with the glitch timer reset on restart so returning to it does not fire a burst of catch-up frames; where `IntersectionObserver` is unavailable the loop runs as before. The second is that `handleSmoothTransitions` walked the whole grid each frame to find the cells whose colour was still moving, then parsed two CSS colour strings per cell with regular expressions — and by the component's own constants around 40% of a grid is mid-transition at any moment, which on a full-width band is well over a thousand parses per frame, each one failing both hex patterns first because an interpolated colour is an `rgb()` string. The palette is now parsed once at mount into numbers, cells carry their channels alongside a cached CSS string, and interpolation is arithmetic, so no colour is parsed after mount. Cells whose colour is moving are tracked in a list rather than found by scanning. The animation is unchanged — same interpolation, same timing, same palette — so a site on this theme needs no changes. Reported with a profile trace and a screen recording by [@0Ky](https://github.com/0Ky) in [#646](https://github.com/hansmartensdev/astro-rocket/issues/646).

## [2.4.0] — 2026-08-08

> **This release can stop a build that used to succeed.** If your pages'
> canonical tags and their JSON-LD name different domains, `verify-site-url`
> now fails the build and prints both. That output was always wrong; it never
> announced itself. The usual cause is `SITE_URL` reaching one of the two and
> not the other — set it in your host's environment variables, where both read
> it, and the build passes.

### Fixed

- **`SITE_URL` in a `.env` file now reaches the whole build.** `.env.example` lists it under "Required" and tells you to copy the file to `.env`, and doing that configured half the site: the JSON-LD, share cards and footer took the value, while the canonical tags, sitemap, RSS links and robots.txt kept the `https://example.com` fallback. `astro.config.mjs` runs before Astro loads any `.env` file, so `process.env.SITE_URL` was empty there however the file was written. Nothing failed and nothing looked wrong — and search engines act on canonical tags, so a site could lose its own pages to a domain nobody owns while its author saw a green deploy. The config now loads `.env.local` and `.env` itself before reading anything, in that order, because `process.loadEnvFile` leaves an already-set variable alone and Astro gives `.env.local` precedence. Real environment variables are set before any of it runs, so a host's own configuration still wins. Reported with a full diagnosis and a working fix by [@Mohamed3nan](https://github.com/Mohamed3nan) in [#643](https://github.com/hansmartensdev/astro-rocket/issues/643).

### Added

- **The build stops when a site's pages disagree about its own address.** Two files decide it and neither can do the other's job: `astro.config.mjs` sets `site` — the canonical tags, sitemap, RSS links and robots.txt — and runs before `astro:env` exists, while `src/config/site.config.ts` sets `url` — the JSON-LD, share cards and footer — and cannot use `process.env`, because Cloudflare Workers have none at runtime. The `.env` fix above closes the case that was reported; it cannot close every case, since mode-specific files such as `.env.production` need a mode the config does not know yet. So a new `verify-site-url` integration reads the built output, compares the canonical origin against the JSON-LD origin, and fails the build with both values and where each came from. It runs in `astro:build:done` rather than in `scripts/verify-build.mjs`, where the theme's other output checks live, because that script runs on `pnpm verify` and a deploy runs `astro build`.

### Changed

- **Astro 7.2.0**, up from 7.1.0 — nothing is deprecated and no migration is required, so a site built on this theme needs no changes when it merges this. What 7.2 adds is opt-in and off until you ask for it: background preview servers, a project-relative `logger.entrypoint`, `session: false` to drop the session runtime from serverless bundles, `experimental.incrementalBuild`, and a `digest` property on content entries. The bump also carries the 7.1.1–7.1.6 fixes, three of which reach this theme — duplicate CSS emitted in hybrid mode, stale CSS after a component edit, and scoped styles going missing inside `client:only` islands. Every `@astrojs/*` integration here declares `astro: ^7.0.0`, so none of them moved. Node.js 22.12.0+ is still the floor.

## [2.3.0] — 2026-08-03

> **The footer changes on every page.** All five layouts now use the `columns`
> footer instead of `centered`. Nothing breaks and nothing needs configuring,
> but the foot of your site will look different after this update. To keep the
> old one, pass `layout="centered"` to `<Footer>` in whichever layouts you use
> — they are in `src/layouts/`.

### Added

- **The columns footer fills itself** — it used to render a logo and empty space, because `linkGroups` defaulted to an empty array and nothing supplied one. With nothing configured it now derives three columns from the site it is on: **Site** from `footerNavItems`, **Topics** from the six most-used blog tags, and **Projects** from the visible projects. Each column is dropped when it is empty, so a new site with no posts and no projects shows the Site column alone — close to the old single-row footer — and fills out as the site grows. The grid counts what is actually there rather than a fixed number, unless a caller passes `columns`.
- **`footerLinkGroups` in `nav.config.ts`** — adds a column the theme cannot work out, such as support or a second product. Added to the derived columns rather than replacing them; `titleKey` translates the heading through the locale files and internal hrefs go through the same resolver the nav uses. Passing `linkGroups` to `<Footer>` still replaces the derived set entirely.
- **Projects with no page are listed without a link** — an entry marked `placeholder: true` has no detail route, which `ProjectCard` already knew on the projects index. The footer now agrees: the name appears as plain text. Projects that do have pages sort first, so the column leads with what can be followed.
- **A feed per locale** — there was one feed. It carried the default locale's posts and declared `<language>` to match, yet every page in every locale linked to it, so a reader on a translated page was offered a feed in a language they had not asked for, pointing at pages in that language. `src/pages/[locale]/rss.xml.ts` adds the secondary-locale feeds, `getRssUrl(locale)` joins the other URL helpers, and the XML lives in `src/lib/rss.ts` so the two routes cannot drift. Guarded by `getSecondaryLocales()`, so single-locale builds are unchanged.
- **The email forms report their own state** — `/api/contact` returned "Email service is not configured" with a 500, but only after a visitor had typed a name, an address and a message. Both forms read that state when the page renders instead. They still render in every case, so the theme looks complete out of the box: in development a line names the variables to set and says only the developer can see it, and in production without keys the submit is disabled with one plain explanation.
- **`getRoutableProjects`** in `src/lib/projects.ts` — the `!placeholder` filter was written inline in both detail routes and missing anywhere else. One copy now, used by the routes and the footer.
- **`NewsletterForm` on the components page** — the patterns section showed `SearchInput` but not the newsletter form, which left the component hard to find. Both layouts are shown: the default, which puts the field and button side by side from `sm` up, and the stacked one for narrow columns.
- **A large-site footer on the components page** — the Columns showcase was three short link groups and a tagline, which is not what the layout can do. A second showcase arranges the same components at the size a medium or large site needs.
- **`RESEND_AUDIENCE_ID` in the environment schema** — the newsletter endpoint read it through `import.meta.env`, skipping the typing and validation every other secret gets. It is now declared in `astro.config.mjs` alongside `RESEND_API_KEY`.

### Changed

- **The columns footer is the default** — see the note above. It carries the newsletter signup in its brand column, the link groups beside it, and a bottom bar with the copyright, the credit line, the feed and the social icons.
- **The newsletter ships on** — `newsletter.enabled` defaults to `true`. The form knows whether it has keys and says so itself, so a theme cloned on a Friday looks finished rather than half-configured. Set it to `false` to drop the block; the footer then shows the logo and tagline in that column.
- **The blog closes with a CTA rather than "Follow along"** — that block offered RSS, the social accounts, an email link and a signup form, every one of which now sits in the footer on every page. It was repeating what a reader already had a screen below it. The closing block asks for something instead, using the about page's wording, from `blog.cta` in the locale files.
- **Every blog surface carries the same closing block** — it lived inline in three files as five copies and had drifted: `/blog/page/2` had no desktop band and no newsletter form, and `/blog/tag/…` had nothing at all. Which options a reader was offered depended on how they had arrived. One component now serves the index, a post, the paginated pages and the tag pages.
- **The table of contents now sits on the right** — `articleFeatures.toc.sidebarPosition` ships as `'right'`, the usual side for an article and the side the layouts already fell back to when the setting was omitted. Set it back to `'left'` in `site.config.ts` to keep the previous placement.
- **Blog posts and project pages have a framed reading surface** — the article sits in a card with a neutral border, matching the TOC card beside it. The border stays neutral rather than brand-tinted: an accent suits a small card, while the same tint around a full-length article reads as decoration. The frame starts at the `sm` breakpoint, so a phone held upright keeps the full screen width for the text.
- **`NewsletterForm` redesigned to sit anywhere** — a mail icon in the field, a button that goes full width on a phone and keeps its natural width from `sm` up, and a reserved line for the status message so nothing below the form jumps when it appears. New optional `heading`, `description` and `note` props make it a complete block on its own; `size` and `layout` (`'auto'` or `'stacked'`) cover narrow columns and footers, and `buttonClass` lets a section pass the theme's `cta-btn-brand` / `hero-btn-brand` so the submit button matches the other actions around it in both colour modes. The field now carries an accessible name, and the status line is announced with `role="status"`.
- **`llms.txt` lists the pages your nav lists** — the Pages section was five hardcoded lines under a comment claiming nothing in the file needed updating by hand. It had drifted: it named Home, About, Projects, Blog and Contact while the nav also carried Services, and it never mentioned the components page, so an assistant asked about this theme could not learn that the page documenting every component exists. It comes from `getNavItems` now, and names `/components` separately, guarded so a site that deletes that page drops the link with it.

### Fixed

- **The footer's social icons were unreachable** — `socialLinks` is a prop defaulting to an empty array, and no layout ever passed it, so that markup could not render in any of the five layouts. It falls back to `siteConfig.socialLinks`, which is where they are already configured and where every other component reads them from.
- **The theme credit only appeared on one layout** — `footer.credit` was wired into `centered` alone, so any site using another layout lost it without anything saying so. Every layout renders it now.
- **The demo's LinkedIn link pointed at linkedin.com** — the site's homepage rather than a profile, live in the footer and on every blog page.
- **Two i18n tests described content that no longer existed** — the nav test expected five Dutch hrefs after `navItems` gained a Home entry, and the `tData()` test read `pages.about.intro.facts` after the about page was restructured, so a correct `undefined` was read as a broken helper. The second asserts the shape of an entry rather than its wording, so rewording the page cannot fail it again.
- **Light screenshots in a project hero had no visible edge** — the hero frame's light-mode ring was 5% black, which against a white page is close to invisible. A screenshot of a light interface therefore ended where its shadow began, and the shadow read as the outline rather than as depth. The ring now uses the standard border colour. Dark screenshots and dark mode are unchanged, and the shadow itself was not touched.
- **The newsletter honeypot never ran** — the form rendered no hidden field, and the endpoint read `website` while the contact endpoint uses `honeypot`. The form now carries a `honeypot` field and the endpoint reads that name, so the bot check happens before validation as it was meant to.
- **Cloudflare deploy secrets** — the deployment section named `NEWSLETTER_API_KEY`, which nothing in the theme reads. It now names `RESEND_AUDIENCE_ID`, which is what the newsletter endpoint actually needs.

## [2.2.0] — 2026-07-27

### Added

- **Umami analytics, built in** — Umami joins Google Analytics 4 and Google Tag Manager as a supported provider. Set `PUBLIC_UMAMI_WEBSITE_ID` and the tracking script loads itself; `PUBLIC_UMAMI_SRC` defaults to Umami Cloud and can point at a self-hosted instance instead. Umami sets no cookies, so it loads directly and is not gated by the cookie-consent flow.
- **`/llms.txt`** — a short, plain-Markdown map of the site for language models, following the [llmstxt.org](https://llmstxt.org) proposal. Generated at build time from `site.config.ts` and the content collections, so it describes the site you built and never drifts from the real pages. `robots.txt` points at it.
- **`AGENTS.md`** — documentation of this codebase for an AI agent helping someone build a site on the theme: where settings, content and interface text live, that page copy sits in the locale files rather than the page files, the conventions worth keeping, and the mistakes that are easy to make.
- **`SECURITY.md`** — supported versions and a private route for reporting vulnerabilities, through GitHub Security Advisories or email rather than a public issue.
- **A Security section in the README** — the theme's static-by-design attack surface, how the contact and newsletter endpoints handle input, and why `pnpm audit` reports advisories that live only in the deploy adapters' build tooling and never reach the deployed site.
- **"Work with me" homepage section** — a new four-card section (custom design, a lightning-fast website, found by Google and AI, zero maintenance) between the services cards and the portfolio, closing with a "Read my services page" button. Driven by new `pages.home.workWithMe` keys in `en.json`/`nl.json`. The homepage zebra rebalances around it: the sections below flip shade and the landing footer returns to the default background.
- **Questions & answers on the services page** — a two-card FAQ accordion with ten buying questions (pricing, timelines, ownership, maintenance) between the process and the closing CTA, in the same pattern as the About page FAQ. New `pages.services.faq` keys in both locale files, and the services footer flips to `secondary` to keep the page's alternation intact.
- **Two guides on the theme blog** — one on the Umami integration, and one on updating the theme without losing your content (the git-based upstream-remote workflow, which folders hold your own content, and how to read a merge conflict).

### Fixed

- **Single project images are no longer cropped** — a project hero with one image renders at its natural aspect ratio instead of being cut to a fixed 16:9 frame, so nothing important, such as the browser header of a screenshot, is sliced off. Video slides and multi-image galleries keep the uniform 16:9 frame for consistent swiping.
- **About-teaser tiles invisible in light mode on secondary sections** — the light-mode surface swap (tertiary tiles turn page-white inside secondary sections) also fired for tiles nested inside an elevated card, leaving white tiles on the card's white surface. A scoped exception keeps the tertiary tint one nesting level deeper, verified across all 13 colour themes in both modes.
- **The services Design section animated off-screen** — it carried `data-reveal-eager`, which reveals shortly after load regardless of scroll position. On mobile the tall hero pushes the section below the fold, so the animation played unseen and the section looked dead once reached. It now reveals on entering the viewport, like the sections below it, and its two blocks stagger left-to-right to match them.
- **Services hero bottom spacing** — the hero ends with three jump buttons, which carry no trailing margin, leaving it around 32px tighter than heroes that end with a description. It now lines up with the contact, blog, projects and about heroes at every width.

### Changed

- **The demo speaks as a complete freelance business** — the services page and the homepage services cards are rewritten with the full content of a real freelance Astro practice: three service deep-dives with concrete "what you get" lists, a four-step project process with fixed-price framing, and honest buying answers. All copy ships in English and Dutch. Sites pulling this update should take the view files and the locale dictionaries together, since the views read the new keys.

### Security

- **Contact form email escaping** — user-submitted name, email, and message are now HTML-escaped before they're placed in the notification email, preventing injected markup (links, tracking pixels, spoofed content) from rendering in the site owner's inbox.

## [2.1.0] — 2026-07-16

### Added

- **Community showcase in the README** — a new **Showcase** section listing real sites built and shipped with Astro Rocket, opening with [LinkPress](https://linkpress.app/) by Mithun A. Sridharan. Submissions come in through a new structured issue form (`.github/ISSUE_TEMPLATE/showcase_submission.yml` — live URL, project description, credit line, and opt-in checkboxes for screenshot/testimonial use). The showcase deliberately lives in the README only: no `/showcase` page ships in the theme, so user sites are completely unaffected.
- **About page → showcase button** — the "Built in the open" section gained an optional second button ("See what others built") next to "View on GitHub", pointing at the README's Showcase anchor on GitHub. Driven by a new `pages.about.openSource.showcaseButton` key in `en.json`/`nl.json`; the button only renders when the key exists, so removing the key hides it with no template edit.
- **Artalk comment provider** — the pluggable blog-comments system gained a third option alongside Giscus and Cusdis: [Artalk](https://artalk.js.org), a self-hosted comment system, wired with the same care as the existing providers and hardened in a follow-up pass. Existing sites are unaffected; the provider defaults stay unchanged.
- **Cloudflare as a first-class deploy target** — alongside Vercel (default) and Netlify, the theme now ships a Cloudflare deploy path via `@astrojs/cloudflare`.
- **Built-in i18n for the main pages** — the home, About, Services, and Contact pages moved their copy into the locale dictionaries, the remaining hardcoded chrome strings and blog/projects UI strings were localized, and blog/article dates now follow the active locale.
- **Brand-outline button variant** — a new `Button` variant with a brand border and brand text on a transparent fill, used for secondary actions across the demo. Text shades chosen to hold WCAG AA in both modes.
- **Section pill icons** — every section badge pill across the demo pages now carries a matching icon.
- **Theme-picker curation flag** — `src/lib/themes.ts` now single-sources the picker list for both the swatch row and the dropdown. A `showInSelector` flag per theme lets a site offer a subset of the pickers while all twelve palettes keep shipping (and keep working for visitors who saved one earlier).
- **Official design variants as archive branches** — two documented, frozen branches now accompany `main`: `archive/original-design` (the design before the #551 consistency system) and `archive/brand-consistency-design` (the full #551 brand look). Each carries a `DESIGN-ARCHIVE.md` explaining what it holds and how to build on it.
- **Configurable consent-banner aria-labels** — the cookie-consent banner's accessibility labels are now driven from config.

### Changed

- **Updated to Astro 7.1.0** — `astro` `7.0.0` → `7.1.0` (a purely additive minor release: opt-in `deferRender` for large collections, experimental chunked collection storage, finer-grained CSP directives, a `format()` option for `paginate`, plus the 7.0.1–7.0.9 patch fixes in between). Integrations updated alongside: `@astrojs/mdx` `7.0.0` → `7.0.3`, `@astrojs/react` `6.0.0` → `6.0.1`. No breaking changes; the full site builds clean and key pages were smoke-tested in a rendered build.
- **Deeper card elevation** — cards drop the brand ring for a cleaner `shadow-lg` resting state with a `shadow-xl` hover; blog hero images and project screenshots float on a new media shadow; the stack marquee cards and the LetterGlitch band received matching treatments (including a dark-mode brand glow for the band, where grey shadows can't register).
- **Primary buttons read brand** — the primary button uses a brand-600 fill in light mode (the four cooler hues — cyan, emerald, sky, teal — sit on brand-700/800 so white label text keeps WCAG AA), and the project hero's live-site button and the mobile menu CTA are solid brand in dark mode too.
- **Unified tag pills** — project-card, blog-card, and archive tags share one pill design.
- **Services page rebalance** — restructured sections with five points per service card and the per-section CTA buttons removed in favour of one closing CTA.
- **Sharper positioning and the true origin story** — the theme copy settles on "a lightning-fast Astro 7 starter theme to build anything on", Velocity is credited as the fork origin the theme evolved beyond, and the demo's own project page now tells the full story: the fork became a personal website first, the theme split off before that site was finished, and the two evolved side by side.
- **The #551 design-consistency round trip** — the brand-consistency system proposed in #551 (thank you @Dixin) shipped as the default, and after user feedback the default returned to the original look the same day the feedback arrived. The system lives on in full as the `archive/brand-consistency-design` variant. Kept in the default permanently: the hand cursor on every enabled control and the centered footer on project pages.
- **Footer refinements** — the designer credit merged into the copyright line, and the footer menu and legal links settled on muted grey with a foreground hover.

### Fixed

- **Build crash when the default locale is not `"en"`** — the build no longer assumes an English default locale.
- **Blog reading time** — computed from the real post body, counts CJK text correctly, and the label is localized.
- **Doubled site name in page titles** — page titles no longer repeat the site name; the About page keeps a descriptive title.
- **Light hairline on the LetterGlitch band** — the band showed a 1px line of the page background through its transparent border in light mode; it now paints its own background.

## [2.0.0] — 2026-06-22

### Changed

- **Upgraded to Astro 7.0** — bumped `astro` from `6.4.4` to `7.0.0`, the new major release. Astro 7 ships the **Rust compiler** as the default (and only) compiler — faster builds and stricter, spec-compliant HTML parsing — and moves the build pipeline to **Vite 8** (now bundling with the Rust-based Rolldown). This theme's templates are all valid HTML, so the stricter compiler needed no markup changes: the full site builds clean on both the Vercel (default) and Netlify (`DEPLOY_TARGET=netlify`) targets, `astro check` reports 0 errors, ESLint is clean, and all 78 Vitest unit tests pass. The rendered HTML was diffed page-by-page against the 6.4.4 output and is equivalent — the only differences are cosmetic (the Rust compiler emits HTML entities and scoped-style hashes differently, e.g. `&#39;`↔`'` and `&lt;`↔`&#x3C;` inside code blocks, which render identically).
- **Astro integrations updated for v7** — `@astrojs/mdx` `6.0.2` → `7.0.0`, `@astrojs/react` `5.0.7` → `6.0.0`, `@astrojs/vercel` `^10.0.8` → `^11.0.0`, and `@astrojs/netlify` `^7.0.12` → `^8.0.0` (each declares Astro 7 as its peer). `@astrojs/sitemap` (`^3.7.3`) and `@astrojs/check` (`0.9.9`) were already current. `eslint-plugin-astro` stays on `^1.3.0` — its v2 line requires ESLint 10, a separate upgrade out of scope here, and the `.astro` template syntax is unchanged, so linting is clean on v7.
- **Tailwind bumped to v4.3.1 for Vite 8** — `@tailwindcss/vite` and `tailwindcss` `^4.0.0` → `^4.3.1`, the first 4.x to list Vite 8 in its peer range, clearing the sole install-time peer warning. The newer Tailwind/Lightning CSS reorders a few CSS declarations and adds its standard license banner to the inlined stylesheet — both cosmetic.
- **`compressHTML` pinned to `true`** — Astro 7 changed the `compressHTML` default to `'jsx'`, which strips whitespace between inline elements the way React does (`<span>a</span> <em>b</em>` → `<span>a</span><em>b</em>`). Pinning it back to `true` in `astro.config.mjs` keeps this theme's v6 whitespace rendering unchanged.
- **Markdown stays on Shiki + `github-dark`** — Astro 7 makes the Rust-based **Sätteri** processor the default Markdown engine, replacing the bundled remark/rehype `unified()` pipeline that 1.5.0 kept. Sätteri honours the existing `markdown.shikiConfig` (`theme: 'github-dark'`, `wrap: true`), so every code block still renders with the same Shiki theme, the same `.astro-code github-dark` markup, and the same soft-wrapping — verified against the 6.4.4 build (identical token spans, identical smart-quote and em-dash output). No remark/rehype plugins were in use, so the faster default engine is kept and `@astrojs/markdown-remark` is not needed.

### Fixed

- **Post hero SVGs no longer render as `[object Module]`** — `BlogImageSVG.astro` inlined each post's hero illustration with `import.meta.glob('…/*.svg', { as: 'raw', eager: true })`. Vite 8 (new in Astro 7) **removed** the deprecated `as: 'raw'` glob option, so the import resolved to a module object instead of a string and `set:html` stringified it to the literal text `[object Module]` on every blog post, card, and tag page (185 occurrences). Switched to the Vite 8 replacement — `{ query: '?raw', import: 'default', eager: true }` — restoring the inlined SVG markup. Caught by diffing the v7 build against 6.4.4.
- **ESLint now ignores the Netlify adapter's build output** — `eslint.config.js` excluded the Vercel adapter's `.vercel/` directory but not Netlify's `.netlify/`, so running `pnpm lint`/`pnpm validate` after a local `DEPLOY_TARGET=netlify pnpm build` flagged hundreds of false positives in the generated SSR bundle. Added `.netlify/` alongside `.vercel/` in the ignore list. CI was unaffected (it builds the default Vercel target), but the local Netlify path — now on `@astrojs/netlify` v8 — lints clean.

## [1.8.0] — 2026-06-21

### Added

- **Blog comments are now pluggable — added a [Cusdis](https://cusdis.com) provider alongside Giscus** — `articleFeatures.comments` gained a `provider` switch (`'giscus' | 'cusdis'`) and a `cusdis` config block (`appId`, optional `host` for self-hosting, `theme`, `lang`). Cusdis is a lightweight, privacy-friendly, optionally self-hosted comment system; it's wired with the same care as the existing Giscus integration — server-rendered placeholder with reserved height (no CLS), **lazy-loaded** on scroll so readers who don't reach the comments pay zero network cost, and theme/locale that follow the site by default. The `Comments` component is now a thin dispatcher that renders one of `CommentsGiscus`/`CommentsCusdis`, so only the selected provider's client script ships, and `BaseLayout`'s `preconnect` points at the active provider's host. Existing sites are unaffected: `provider` defaults to `'giscus'`. Note: Cusdis has no live theme API (unlike Giscus's `postMessage`), so in adaptive mode a light/dark toggle re-renders the thread (a brief reload) — set `theme` to `'auto'`/`'light'`/`'dark'` to opt out. Requested in #423. (#423)
- **Header social icons are now toggleable from config** — the `<Header>` has always supported a `showSocialLinks` prop that renders an icon link (GitHub, X, LinkedIn, etc., inferred from the URL) for each entry in `siteConfig.socialLinks`, but it was off by default and only changeable by editing a layout. A new `siteConfig.header.showSocialLinks` option drives that default, so enabling the top-right GitHub/social icons is now a one-line config change rather than a layout edit. Defaults to `false`, so existing sites are visually unchanged; an explicit `<Header showSocialLinks>` prop still overrides per-usage. (#423)
- **Localized blog routing for non-default locales** — with i18n enabled, every secondary locale now gets its own fully-functional blog: the index (`/<locale>/blog`), individual posts (`/<locale>/blog/<slug>`), pagination (`/<locale>/blog/page/N`), and tag archives (`/<locale>/blog/tag/<tag>`) are all generated, and every in-locale link (post cards, tag chips, pagination, breadcrumbs, related posts) now resolves **within** that locale instead of falling back to the default-locale URL — fixing post links that previously rendered as `/blog/<locale>/<slug>` and 404'd. The `defaultLocale` keeps its prefix-free URLs, and the new `src/pages/[locale]/blog/*` routes emit nothing when i18n is off, so single-locale and default-locale output stays byte-for-byte unchanged. The index, pagination, and tag-archive bodies were extracted into shared views (`src/components/blog/views/`) so the default and locale-prefixed routes can't drift apart, and URL construction is centralised in new `lib/blog` helpers (`getBlogBaseUrl`, `getBlogPageUrl`, `getTagUrl`, `getSecondaryLocales`) with unit tests in `src/__tests__/blog-urls.test.ts` and `blog-urls-i18n.test.ts`. A locale with no posts yet still renders a `/<locale>/blog` index (empty state) so the `LanguageSwitcher` never lands on a 404. All build-time only — no client JS. Builds on the locale-centralisation from #419. (#422)
- **Localized project routing for non-default locales** — projects now have the same built-in locale support the blog got in #422: with i18n enabled, every secondary locale gets its own fully-functional projects section — the index (`/<locale>/projects`), individual projects (`/<locale>/projects/<slug>`), pagination (`/<locale>/projects/page/N`), and tag archives (`/<locale>/projects/tag/<tag>`) — and every in-locale link (project cards, tag chips, pagination, breadcrumbs, related projects, the `LanguageSwitcher`, and `hreflang`) resolves **within** that locale. The `projects` collection gained a `locale` field (validated against `i18n.config.ts` like every other collection) and content now lives under a per-locale folder (`src/content/projects/<locale>/`), mirroring `src/content/blog/<locale>/` — the bundled projects moved to `src/content/projects/en/`. The index, pagination, and tag-archive bodies were extracted into shared views (`src/components/projects/views/`) so the default and locale-prefixed routes can't drift apart, and URL construction is centralised in new `lib/projects` helpers (`getProjectUrl`, `getProjectsBaseUrl`, `getProjectsPageUrl`, `getProjectTagUrl`, `getSecondaryLocales`, `getProjectTranslations`) with unit tests in `src/__tests__/projects-urls-i18n.test.ts`. The build-time slug-collision guard now covers projects too. Projects share one slug across locales (same filename per locale folder), so translations are matched by slug rather than the blog's canonical `uid`. The new `src/pages/[locale]/projects/*` routes emit nothing when i18n is off, so single-locale and default-locale output stays byte-for-byte unchanged. All build-time only — no client JS. (#437)
- **Localized header & footer navigation, legal links, and logo** — with i18n enabled, the header nav, footer nav, legal links, and the logo now keep visitors **inside** their locale instead of always pointing at the default-locale URLs. Each link is still written once in `nav.config.ts`; the Header and Footer localize it for the active locale at render time — the `href` is locale-prefixed via `localizedPath` (`/blog` → `/<locale>/blog`, while external, `mailto:`/`tel:`, and `#anchor` hrefs are left untouched) and the `label` is translated when the item carries a `labelKey` into `src/i18n/<locale>.json` (resolved with `t()`). The bundled `navItems`/`footerNavItems` now ship `labelKey`s, with `nav.items.*` strings added to `en.json` and `nl.json`, and the logo links to the locale home (`/` or `/<locale>`). For the rare case of a structurally different label or path per locale (e.g. a localized slug), items accept an optional `locales` override map. The header's active-link highlighting now works on secondary locales too (it previously compared against unprefixed hrefs). This is the chrome-link counterpart to the localized blog (#422) and project (#437) routing — written the theme's way (existing `localizedPath`/`t()` helpers, dictionary-backed labels) rather than as duplicated per-locale config. With i18n off (the default), `localizedPath` is a no-op and `t()` returns the default-locale string, so output is byte-for-byte unchanged. Resolution is unit-tested in `src/__tests__/nav-i18n.test.ts`. Requested in #438. (#438)

### Fixed

- **Cross-locale links on blog posts now resolve to the real translation, with accurate `hreflang`** — the `LanguageSwitcher` and the SEO `hreflang`/`x-default` tags previously swapped the locale segment of the current URL, which 404'd whenever a translated post used a different slug (`/blog/hello` → `/nl/blog/hello` when the Dutch post is actually `/nl/blog/hallo`) and advertised `hreflang` alternates for locales that had no translation at all. Blog posts now resolve their true per-locale URLs at build time — matched by canonical `uid` when present (so a translation can live at a different slug), otherwise by an identical slug — via the new `getPostTranslations()` helper in `src/lib/post-links.ts` (unit-tested in `src/__tests__/post-translations.test.ts`). `hreflang` lists only locales that actually have the post; the `LanguageSwitcher` still shows every locale but sends those without a translation to that locale's blog index rather than a dead URL. `SEO`, `BaseLayout`, `Header`, and `LanguageSwitcher` gained optional alternates props; non-blog pages keep the path-swap behaviour (correct when slugs match) and single-locale output is unchanged. (#422)

### Changed

- **Post & project tags now sit directly below the abstract** — the tag chips previously rendered *above* the title on a blog post, and *below* the meta line on a project page; both detail heroes (`ArticleHero` and `ProjectHero`) now place the `TagList` immediately beneath the intro/abstract paragraph (above the meta row), so the single-post and single-project pages share one consistent layout. Purely presentational. (#423)
- **Global UI chrome now uses the i18n dictionary instead of hard-coded English** — the always-on, server-rendered chrome that appears on every page across locales now reads its strings from `src/i18n/<locale>.json` via `t()` rather than literal English: the skip-to-content link and back-to-top button (`BaseLayout`), the blog `Pagination` aria-labels, the "Related Posts" heading (`RelatedPosts`), the `ShareButtons` label and per-network share/copy aria-labels, and the Footer's "Follow us on …" social aria-label. New keys (`blog.relatedPosts`, `blog.share`, `blog.shareOn`, `blog.copyLink`, `pagination.label`, `footer.followOn`) were added to both `en.json` and `nl.json`, so default-locale output is byte-for-byte unchanged while translated locales now get localized chrome. This is the first pass of #414 (building on the locale-aware footer copyright from #413); the client-JS-driven strings (the contact/newsletter forms' submit + status text, search-modal results, theme mode/selector live states) and the unused-key audit are tracked as a follow-up. (#414)
- **Contact & newsletter forms are now localized** — `ContactForm` and `NewsletterForm` read their field labels, submit/placeholder text, and client-side status messages (sending/subscribing, success, and error states) from the i18n dictionary. Server-rendered strings use `t()` directly; the strings the submit handler needs are passed through `data-*` attributes (extending the form's existing `data-success-message` pattern) and read at runtime, so no dictionary ships to the browser. The `contact.*` / `newsletter.*` values were aligned to the forms' previous English text (and `genericError` keys added) in both `en.json` and `nl.json`, so default-locale output is unchanged. Second pass of #414; the search-modal results, theme mode/selector live states, the 404 copy, and the unused-key prune remain. (#414)
- **404 page is now localized** — the visible copy on the 404 page (the "404 — page not found" badge, the "Page not found." heading, the lead paragraph, the "Back to home" / "Browse the blog" buttons, the "Try one of these instead" heading, and the three recovery cards) now comes from the i18n dictionary via `t()`, with new `errors.*` keys added to `en.json` and `nl.json`. The page's `<title>`/meta `description` are deliberately left for a separate, site-wide meta-title pass. Default-locale output is byte-for-byte unchanged. This wraps the high-value surface of #414; the theme-mode/selector and search-modal **client-side** live strings and an unused-key prune are intentionally out of scope (low-traffic, JS-only, and — for a distributed theme — removing dictionary keys is mildly breaking). (#414)
- **Listing config consolidated into `siteConfig`, and the duplicated tag-cloud limit removed** — the per-page and tag-cloud counts that were hard-coded across `lib/` and the route files are now tunable in one place: `siteConfig.blog.postsPerPage` / `blog.tagCloudLimit` and `siteConfig.projects.perPage` / `projects.tagCloudLimit` (defaults 12 / 10, so existing sites render identically). `lib/blog.ts` and `lib/projects.ts` source their constants from config, and the blog tag-cloud limit — previously copy-pasted into four files (both tag routes plus `BlogIndexView` and `BlogPageView`) — is now a single exported `BLOG_TAG_CLOUD_LIMIT`; the projects tag route likewise stops re-inlining its own copy and uses `PROJECT_TAG_CLOUD_LIMIT`. The dead `TAG_POSTS_PER_PAGE` constant was removed. The existing `blogImageOverlay` / `articleFeatures` keys are intentionally left where they are (folding them under `blog` is a breaking rename better suited to a major), and client-only knobs like the search modal's result cap are deferred. A `vitest` alias stubs `astro:env/server` so the config-importing libs stay unit-testable. (#421)

## [1.7.0] — 2026-06-16

### Added

- **Video slides in project galleries** — a gallery slide can now be a self-hosted video (`video: "/videos/demo.mp4"` + required `poster` image + `alt`) alongside image slides, in both the frontmatter hero carousel (`ProjectCarousel.astro`) and the in-body `<ProjectGallery>` component (where videos also play inside the lightbox). Built to be Lighthouse-neutral: `preload="none"` means zero video bytes until the visitor presses play, the poster goes through the `astro:assets` pipeline like any other slide, there is no autoplay, and swiping away from a playing video pauses it. The slide union is validated in `src/content.config.ts`, the shared `GallerySlide` type lives in the new `src/lib/gallery.ts`, and YouTube/Vimeo embeds are deliberately out of scope. Documented in the README and in a new blog post (`src/content/blog/en/project-gallery-video-slides.mdx`). (#396)

- **Header search powered by Pagefind** — a search button in the header (next to the colour-mode pill, on by default, `showSearch={false}` to hide) opens a ⌘K / Ctrl+K command-palette modal (`src/components/layout/SearchModal.astro`). The static index is generated automatically at the end of every `astro build` by a new `pagefind()` hook in `astro.config.mjs`, which indexes the actual output directory on every deploy target (Vercel, Netlify, Cloudflare). The Pagefind bundle is lazy-loaded on first open, so initial page loads ship zero extra JavaScript; under `astro dev` (where no index exists) the modal explains how to build one instead of failing. Header and Footer now carry `data-pagefind-ignore` so navigation chrome stays out of results. The `pagefind` and `@pagefind/default-ui` packages were already dependencies — this wires the long-advertised feature up for real. (#395)
- **Project gallery documentation + living example** — the multi-image project features were undocumented: the README now covers both the `gallery: [{ src, alt }]` frontmatter array (hero carousel, added in 1.4.0) and the in-body `<ProjectGallery>` MDX component with its click-to-zoom lightbox. `src/content/projects/ecommerce-store.mdx` demonstrates both in one file, with three placeholder storefront wireframes in `src/assets/projects/`. (#396)

### Changed

- **Removed `@pagefind/default-ui` dependency** — the search modal is a theme-native UI on the Pagefind JS API, so the prebuilt widget package is no longer needed.

### Fixed

- **Blog now follows the configured locale instead of a hard-coded `en`** — the blog index, pagination, individual posts, tag archives, RSS feed, dynamic OG images, and the homepage "from the blog" section now read `defaultLocale` from `src/config/i18n.config.ts` rather than the literal `'en'`, and slug generation strips each post's own locale folder. Setting `defaultLocale` to a non-English locale (and moving content into the matching folder) now renders that locale's blog at the site root instead of 404ing. The locale/slug logic is centralised in `src/lib/blog.ts` so the routes can't drift apart again. All resolution is build-time only — no client JS and no change to the shipped payload for the default (English) site. (#419)
- **Adding a locale no longer breaks the build** — the `locale` field on the blog, pages, and faqs collections is now validated against the `locales` list in `src/config/i18n.config.ts` instead of a hard-coded `z.enum(['en', 'es', 'fr'])`, so any locale you register in the i18n config is accepted by the content schema automatically. (#418)

---

## [1.6.0] — 2026-06-07

### Added

- **Durable internal links via `<PostLink>` (canonical ids)** — blog posts can declare an optional, stable `uid` in frontmatter (lowercase kebab-case, format-validated in `src/content.config.ts`) and reference one another by that id with the new `<PostLink>` component (`src/components/blog/PostLink.astro`), available globally in blog MDX — e.g. `<PostLink uid="configuration-guide">…</PostLink>` (a `post:` prefix is also accepted). The id resolves to the correct locale-aware URL at build time and **a broken reference fails the build** instead of shipping a silent 404, so renaming a post (and its slug) never breaks inbound links. Index/resolution helpers and an `assertValidPostUids()` guard — which also rejects duplicate canonical ids within a locale — live in `src/lib/post-links.ts`, with unit tests in `src/__tests__/post-links.test.ts`. When no link text is given, the target post's title is used. All resolution is build-time only — no client JS and no change to the shipped payload. (#377, point #5)
- **Build-time duplicate-slug validation** — `astro build` now fails with an actionable error if any two pieces of content resolve to the same URL within a locale (checked across blog posts and pages), catching a silent content bug where one entry quietly shadows another. The pure, unit-tested helpers (`findSlugCollisions`, `formatSlugCollisions`) and the `assertNoSlugCollisions()` build guard live in `src/lib/content-validation.ts` (tests in `src/__tests__/content-validation.test.ts`), wired into the blog route's `getStaticPaths`. (#377, point #4)

---

## [1.5.0] — 2026-06-06

### Changed

- **Upgraded to Astro 6.4.4** — bumped `astro` from `6.0.0` to the latest `6.4.4`, picking up the new pluggable Markdown pipeline, resilient island hydration, finer-grained image-optimization controls, and the bug fixes and security/performance work shipped across the 6.1–6.4 minor releases. These minor releases contain no breaking changes, so the upgrade is drop-in for this theme and required no code changes.
- **Astro integrations updated to latest** — `@astrojs/mdx` `5.0.0` → `6.0.2`, `@astrojs/react` `5.0.0` → `5.0.7`, `@astrojs/sitemap` `^3.7.1` → `^3.7.3`, `@astrojs/vercel` `^10.0.0` → `^10.0.8`, `@astrojs/netlify` `^7.0.2` → `^7.0.12`, and `@astrojs/check` `0.9.7` → `0.9.9`. Both the Vercel (default) and Netlify (`DEPLOY_TARGET=netlify`) build paths were verified.
- **`@astrojs/mdx` v6 note** — v6 adds an *optional* Rust-based Markdown processor (`@astrojs/markdown-satteri`) and deprecates the top-level `markdown.remarkPlugins` / `markdown.rehypePlugins` config. This theme uses neither, so the optional Rust engine is not installed, the default `unified()` processor stays in use, and rendered output is unchanged.

---

## [1.4.1] — 2026-05-20

### Fixed

- **i18n: `<html lang>` and related-posts locale no longer hardcoded to `en`** — `src/layouts/BaseLayout.astro` and `src/layouts/BlogLayout.astro` now resolve the active locale from the URL via `getLocaleFromPath(Astro.url.pathname)`, so sites with i18n enabled emit the correct `lang` attribute and pull related posts from the matching content folder. Thanks @vespeng for the report (#323).

### Added

- **i18n README note** — clarified that `defaultLocale` is a routing label and that the content folder name under `src/content/blog/` must match for the root URL to serve a different default language.
- **i18n blog post update** — added a matching caveat to the 1.3.0 i18n launch post (`src/content/blog/en/i18n-in-astro-rocket.mdx`) so the `defaultLocale` vs content-folder distinction is documented in two places.
- **i18n tests** — added unit-test coverage for `getLocaleFromPath`, `stripLocaleFromPath`, and `swapLocaleInPath` to prevent regressions on locale resolution.

---

## [1.4.0] — 2026-05-19

### Added

- **Services page** — new top-level `/services` route (`src/pages/services.astro`) with three anchored sections (`#design`, `#development`, `#performance`), brand-coloured hero badges, bullet lists, and scroll-reveal animations. Added to both the header `navItems` and `footerNavItems` in `src/config/nav.config.ts` (now ordered Services → Projects → Blog → About → Contact). The mobile dropdown uses the `sparkles` icon. Homepage service cards link to the matching anchors on the Services page.
- **Project gallery + carousel** — `ProjectCarousel.astro` swipeable image carousel that replaces the single `image` in `ProjectHero` when a `gallery: [{ src, alt }]` array is present in project frontmatter. Schema added in `src/content.config.ts`.
- **Project `meta` tagline** — optional `meta: string[]` array in project frontmatter renders as a single line under the hero description with brand-coloured dot separators.
- **Project `placeholder` flag** — `placeholder: true` in frontmatter renders a branded SVG placeholder in the project hero instead of an image, for image-less starter project cards.
- **Per-project TOC override** — `toc: false` in project frontmatter, mirroring the existing blog post override.
- **Blog FAQ schema** — optional `faqs: [{ question, answer }]` array in blog frontmatter emits an additional FAQ JSON-LD block alongside the existing `BlogPosting` schema.
- **Blog pagination, tag archives, and dynamic OG images** — new routes `blog/page/[page].astro` and `blog/tag/[tag].astro`, plus dynamic OG image endpoints `og/blog/[slug].svg.ts`, `og/blog/tag/[tag].svg.ts`, and `og/projects/[slug].svg.ts`. New `Pagination.astro`, `TagList.astro`, and `ShareButtons.astro` components, with shared helpers in `src/lib/blog.ts` and `src/lib/og.ts`.
- **`Callout.astro` pattern** — new pattern component for pull-quotes and inline callouts; the existing pull-quote icon now lives inside the Callout card.
- **Global arrow-slide hover pattern** — `arrow-right` / `arrow-left` icons now slide on hover everywhere via a standardised CSS pattern in `src/styles/global.css`.
- **New project + blog content** — `src/content/projects/hans-martens.mdx`, expanded `astro-rocket.mdx` with a multi-image gallery, and a new post `src/content/blog/en/i18n-in-astro-rocket.mdx`.

### Changed

- **Header rework** (`src/components/layout/Header.astro`) — desktop breakpoint raised from `md` to `lg` to prevent tablet squeeze; theme-mode (light/dark) toggle promoted from the mobile menu to the header itself at every breakpoint; brand-coloured chrome neutralised in light mode so the header reads as neutral while keeping brand accents on hover/active states.
- **Project hero redesign** (`ProjectHero.astro`, `ProjectLayout.astro`) — cleaner meta line, brand placeholder fallback, back-nav button, optional FAQ schema, and dropped brand glow.
- **Project cards aligned with homepage selected-work layout** — image-less grid restored as the default, `arrow-up-right` icon now shows on every card (not just hover-active), and related-project cards on `projects/[slug]` are equalised in height with three cards instead of two.
- **Blog index + post pages** — refreshed `ArticleHero`, `BlogCard`, `BlogImageSVG`, `TableOfContents`, and the new "Follow along" section now matches between the blog index and individual posts.
- **Layout max-width** — single project pages, blog post pages, and the projects index now share the same `max-w-7xl` section width as the rest of the site.
- **Contact copy** — homepage CTA + contact hero clarified to scope work to new builds only; contact form heading "Send a message" → "Project details".
- **Homepage projects section** — replaced placeholder projects with Astro Rocket + Hans Martens Dev; redesigned section to mirror the projects-index layout 1:1.
- **`global.css` + all 12 theme tokens** (`amber`, `blue`, `cyan`, `emerald`, `green`, `indigo`, `lime`, `magenta`, `orange`, `purple`, `sky`, `teal`, `violet`) received small token tweaks for header neutrality and the new arrow-slide pattern.
- **404 page rewritten** with the same hero pattern as the rest of the marketing pages.

### Fixed

- **Reveal-animation overshoot** on contact-page slide-ins and other horizontal slide reveals — animations no longer overshoot their resting position.
- **Services-card 3-column grid** — moved the responsive snap point from `md` to `lg` so the three service cards no longer squeeze on tablet widths. `components.astro` showcase grids reverted to their original breakpoints.
- **Services "Web Development" card reveal direction** corrected to slide in from the matching side as its siblings.
- **LCP on the homepage hero** — `scrollHeight` reads deferred off the LCP critical path in `BaseLayout`; H1 opacity animation kept after a brief revert experiment.
- **Long tag titles** wrap correctly on narrow mobile screens on the `blog/tag/[tag]` page.
- **Mobile project-card images** — tightened the `sizes` hint to avoid downloading desktop-resolution images on phones.

### Removed

- **Brand glow** removed from project hero, project carousel, and blog article hero (a dark-mode hero halo was added then reverted).
- **Lighthouse score section** removed from the README in favour of pointing at the live demo.

### Upgrade notes

- **Navigation order changed** — `Services` was inserted as the first item in both `navItems` and `footerNavItems`, pushing Blog from order 1 to order 3. If you've customised `src/config/nav.config.ts`, re-apply your overrides on top of the new defaults rather than copying the file verbatim.
- **Project frontmatter additions are all optional** — existing `.mdx` projects continue to work unchanged. To opt into the new features, add `gallery: [...]`, `meta: [...]`, `placeholder: true`, or `toc: false` as needed (see `src/content/projects/astro-rocket.mdx` for examples).
- **Blog `faqs` frontmatter is optional** — set `faqs: [{ question, answer }]` to emit FAQ JSON-LD; existing posts emit only `BlogPosting` as before.
- **Header desktop breakpoint raised to `lg`** — if you've customised `Header.astro` or `header.variants.ts` against the previous `md` breakpoint, expect the desktop layout to engage one breakpoint later than before.

---

## [1.3.0] — 2026-05-11

### Added

- **Native opt-in i18n** — internationalization is now built into the theme itself, no upstream CLI required. Locale-prefixed routes, a `LanguageSwitcher` dropdown in the header and mobile menu, `hreflang` alternates emitted from the SEO component, and a `t()` translation helper backed by JSON dictionaries (`src/i18n/<locale>.json`). English and Dutch ship out of the box; add more locales by editing `src/config/i18n.config.ts` and creating `src/i18n/<code>.json`. Resolves [#207](https://github.com/hansmartensdev/Astro-Rocket/issues/207).
- **`src/i18n/` module** with `t()`, `localizedPath()`, `swapLocaleInPath()`, `stripLocaleFromPath()`, `getLocaleFromPath()`, `isEnabled()`, and locale helpers. `t()` supports `{name}` placeholder interpolation and falls back to the default locale, then to the key itself, so partial translations are visible but non-fatal.
- **`src/config/i18n.config.ts`** — new config file with master switch (`enabled`), `defaultLocale`, `locales[]`, `localeNames`, and `detectBrowserLocale`. Lives separately from `site.config.ts` so the i18n module can be unit-tested without pulling in `astro:env/server`.
- **`LanguageSwitcher.astro`** — accessible pill dropdown with a globe icon, BCP 47 locale code, and full locale names. Pure HTML `<a hreflang lang>` links built via `swapLocaleInPath()` — no framework hydration, ~1 KB of inline JS for open/close. Renders nothing when i18n is disabled.
- 10 new unit tests covering `t()` lookup, fallback, interpolation, locale validation, and `localizedPath()`.

### Changed

- `Header` now shows `LanguageSwitcher` by default when i18n is enabled (the existing `showLanguageSwitcher` prop now defaults to `i18nIsEnabled()` instead of `undefined`, so it auto-shows on multi-locale sites).
- `MarketingLayout` drops the hardcoded `showLanguageSwitcher={false}` override so it inherits the new smart default.
- `astro.config.mjs` conditionally enables Astro's native `i18n` option only when the flag is on and at least two locales are configured. Default routing matches existing behavior (`prefixDefaultLocale: false`).
- README's i18n section rewritten: the Velocity CLI is no longer the recommended path. The warning that it overwrites existing directories remains, as a footnote for anyone who still wants to try it.

### Performance

Verified zero output-size delta with i18n disabled (the default):

|                | i18n off (1.3.0)  | i18n off (1.2.1)  |
|----------------|-------------------|-------------------|
| `dist/` size   | 12 M              | 12 M              |
| Files          | 80                | 80                |
| `hreflang`     | 0                 | 0 (didn't exist)  |
| LanguageSwitcher | 0 instances     | n/a               |

The new code paths are gated on `i18nIsEnabled()`, which returns `false` whenever the flag is off OR `locales.length === 1`. When that returns false, the LanguageSwitcher wrapping `<div>` is skipped, the `hreflang` block compiles to an empty fragment, and `astro.config.mjs` omits the `i18n` option entirely.

---

## [1.2.1] — 2026-05-10

### Fixed

Six rounds of mobile Lighthouse forced-reflow fixes. The 1.2.0 release introduced the table-of-contents sidebar layout, but mobile performance dropped from 100 to 90-95 due to several layout-read sources surfacing under throttled mobile CPU. Each of the following sources was identified by Lighthouse Insights and addressed:

- **TOC scroll-spy** — replaced `entry.target.getBoundingClientRect()` inside the `IntersectionObserver` callback with the cached `entry.boundingClientRect`, which the entry already exposes. Eliminated ~200ms of forced reflow on blog post pages. (#258)
- **Hero H1 font-swap CLS** — added explicit `@font-face` declarations after the `@fontsource-variable` imports overriding `font-display` to `optional`. With the existing `<link rel="preload">` in `BaseLayout` the font usually arrives in the 100ms block window; otherwise the fallback stays for the page lifetime, eliminating the swap-induced shift. Reduced CLS from 0.197 → near zero on the homepage H1. (#258)
- **Back-to-top progress ring** — cached `docMaxScrollY` instead of reading `document.documentElement.scrollHeight` on every scroll frame. (#258, #259)
- **LetterGlitch CTA** — cached canvas width/height in a ref instead of calling `getBoundingClientRect()` on every animation frame. Removed ~215ms of per-frame reflow. (#260)
- **`docMaxScrollY` cache strategy** — initial round wrapped the `ResizeObserver`-driven read in `requestAnimationFrame` (#261), then dropped the `ResizeObserver` entirely (#262) once it became clear that other scripts queue layout writes between the observer firing and rAF execution. resize + load events are sufficient.
- **Initial `scrollHeight` read at script init** — deferred to `DOMContentLoaded` instead of running during HTML parsing, when the document hasn't been fully laid out and the read forces a synchronous layout for the partial DOM. (#263)

After all six fixes the mobile Lighthouse score returns to **100** (with normal 92-100 run-to-run variance from CPU throttling); desktop stays at a steady **100/100/100/100**.

---

## [1.2.0] — 2026-05-09

### Added

- **Table of contents layout option** — `articleFeatures.toc.layout` accepts `'inline'` (current default — card at top of article), `'sidebar'` (sticky sidebar to the right on `xl+` viewports, hidden below), or `'auto'` (sidebar on `xl+`, inline card below `xl`). The article column stays at `max-w-4xl` in every layout, so reading width never changes when the sidebar appears or disappears. Per-post `toc: false` override and `IntersectionObserver` scroll-spy work identically across all three layouts. Default stays `'inline'` so existing sites are unchanged on upgrade. See [Table of Contents — Reading Anchors for Long Posts](src/content/blog/en/table-of-contents.mdx) for setup. The Astro Rocket demo site uses `'auto'`.
- Conditional `<link rel="preconnect" href="https://giscus.app">` in `BaseLayout` when `articleFeatures.comments.enabled` is `true` — warms the DNS+TLS handshake before the lazy-loaded Giscus iframe fires.

### Changed

- **Brand accent shifted from `brand-700` to `brand-600` in light mode** for the blog SVG hero background and the mobile hamburger / close icon — completes the 1.1.0 brand-color refresh that previously covered header + footer site name, hero H1, and primary button. Dark mode unchanged.
- Header scroll behaviour and scroll-progress bar are now driven by a single `requestAnimationFrame` callback. All layout reads (`window.scrollY`, etc.) happen before any DOM writes, and `docMaxScrollY` is cached via `ResizeObserver` so the scroll path never reads `scrollHeight` after attribute writes.

### Fixed

- **Forced reflow (~537 ms)** in `Header.astro` flagged by Lighthouse Insights. Two scroll scripts (header scroll-watcher + scroll-progress bar) were running on the same frame: the first wrote attributes, the second then read `scrollHeight` and forced a synchronous layout recompute. Merging the scripts and caching `docMaxScrollY` eliminates the reflow. After the fix the live demo scores 100/100/100/100 on both mobile and desktop.
- **TOC scroll-spy + duplicate `id` in `'auto'` layout** — when both the inline and sidebar TOC are mounted (one hidden via CSS per breakpoint), the scroll-spy script previously bound to the first instance only, leaving the visible TOC without active-section highlighting on desktop. The script now iterates all `[data-toc]` instances and each instance gets a unique `aria-labelledby` heading id.

### Removed

- **Dead `morphToBar` code path.** The prop on `<Header>` and `<LandingLayout>` defaulted to `false` everywhere and was never set to `true`; the entire `initNavMorph` script (~30 lines) ran on every page load only to bail on a failing `querySelector`. Removed the prop from both components, the `data-morph-to-bar` attribute, the `initNavMorph` script + `astro:transitions/client` import, and two associated CSS rules. After removal the Header script bundle is small enough that Astro inlines it directly into the HTML, eliminating the 1.3 s critical-path fetch Lighthouse previously flagged for `Header.astro_ast_…js`.

### Upgrade notes

`articleFeatures.toc.layout` is an additive setting — existing sites pick up the default (`'inline'`) and render exactly as before. To try the new sidebar mode, set `layout: 'sidebar'` (desktop only) or `layout: 'auto'` (sidebar on `xl+`, inline card on phones/tablets) in `site.config.ts`. The brand-color tweaks are visible in light mode on blog index / post pages and the mobile menu — review the diff if you've customized either area.

---

## [1.1.0] — 2026-05-09

### Added

- **Table of contents** on blog posts — auto-generated from MDX headings, with scroll-spy that highlights the active section. Off by default; enable via `articleFeatures.toc.enabled` in `site.config.ts`. Per-post override with `toc: false` in frontmatter. See [Table of Contents — Reading Anchors for Long Posts](src/content/blog/en/table-of-contents.mdx)
- **Comments on blog posts** powered by [Giscus](https://giscus.app) and GitHub Discussions. Off by default; enable via `articleFeatures.comments.enabled` plus four IDs from giscus.app. Lazy-loaded with an IntersectionObserver — readers who don't scroll to the comments pay zero network cost. Per-post override with `comments: false` in frontmatter. See [Comments on Blog Posts — Giscus, Lazy-Loaded](src/content/blog/en/giscus-comments.mdx)
- **Independent footer menu** — `nav.config.ts` now exports `footerNavItems` and `legalLinks` separately from the header `navItems`, so the footer can show different links (Privacy, Imprint, etc.) without touching the main nav. Defaults mirror the existing nav, so existing sites are unchanged. See [Independent Footer Menu — Different Links in Header and Footer](src/content/blog/en/independent-footer-menu.mdx)
- "View all projects" outline button below the project cards on the homepage
- Arrow-right icon on the "More about me" button (homepage about section)

### Changed

- **Brand accent shifted from `brand-700` to `brand-600` in light mode** across header site name, footer site name, hero H1, and the primary button. Header and footer logo backgrounds now use `bg-brand-600` in both light and dark mode. Primary button hover shifted from `brand-800` to `brand-700` to keep the one-step-darker progression.
- Floating header (homepage) nav links now render at full opacity instead of `opacity-80` with a hover bump.
- Homepage Blog section header is now centered (matching Services, Testimonials, etc.); the inline desktop "View all posts" link was removed and replaced with a single always-visible "View all posts" outline button below the blog cards.
- "Read the full story" button on the About page is now an outline button.

### Removed

- "My Stack" section on the homepage. The `TechStack` component itself is still available for users who want to drop it into their own pages. The four sections that followed (Lighthouse, About Teaser, Blog, CTA) had their backgrounds flipped so the alternating zebra pattern continues unbroken.

### Upgrade notes

The brand-color refresh and homepage layout changes are visible after upgrading. If you've customized either, review the diff before merging — the new opt-in features (TOC, comments, footer config) are all off by default and won't change anything until you flip the switch in `site.config.ts`.

---

## [1.0.0] — 2026-04-04

Initial public release of Astro Rocket.

### Added

- Production-ready Astro 6 starter theme built on Tailwind CSS v4 and TypeScript
- 57 UI and pattern components (buttons, forms, cards, badges, inputs, selects, etc.)
- 12 live colour themes (Orange, Amber, Lime, Emerald, Teal, Cyan, Sky, Blue, Indigo, Violet, Purple, Magenta) switchable at runtime without a rebuild
- Full blog with MDX support, syntax highlighting (Shiki), and RSS feed
- Auto-generated SVG favicon and monogram logo badge from `site.config.ts`
- Unified `Icon` component via Iconify (350+ Lucide icons + 3000+ Simple Icons)
- Animated typing effect in hero section
- Contact form with Zod validation, honeypot bot detection, and Resend integration
- Newsletter signup form with Resend Audiences integration
- Cookie consent banner with Google Consent Mode v2 support
- Google Analytics 4 and Google Tag Manager integration (consent-aware)
- Built-in SEO layer: JSON-LD structured data, Open Graph, sitemap, robots.txt
- Dark mode via `sessionStorage` (resets to dark on each new session)
- Search powered by Pagefind
- Multiple deployment targets: Vercel, Netlify, Cloudflare Pages
- Security headers configured for all deployment targets
- GitHub Actions CI/CD workflow (lint, type-check, build)
- Vitest unit tests for API endpoint validation schemas

### Changed (from Velocity)

- Forked and extended [Velocity](https://github.com/southwellmedia/velocity) by Southwell Media
- Added theme switching, 12 colour themes, typed logo badge, auto favicon
- Replaced localStorage with sessionStorage for dark mode preference
- Added blog image gradients that update with the active theme
- Upgraded icon system to Iconify
- Targeted at complete, ready-to-launch sites rather than a bare boilerplate
