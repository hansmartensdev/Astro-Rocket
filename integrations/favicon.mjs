/**
 * Astro Rocket: the favicon, written after every build.
 *
 * The first letter of the site's name (or, while the name is still the
 * theme's own, Lucide's rocket: src/config/brand-mark.mjs), white on a
 * rounded square in the site's colour: the same badge as the logo in the header
 * (site/Monogram.astro). The name and the colour come from the built
 * homepage (its og:site_name and the data-color on <html>), so they are the
 * ones in site.config.ts and aurora.config.mjs, and the favicon follows them
 * without a setting of its own. With your own logo (site.config.ts →
 * branding.logo.letter: false) the page has no letter badge, and this leaves
 * your public/favicon.svg as it is.
 *
 * The letter is drawn as a shape (src/lib/favicon/svg.ts, from Rocket 2.7),
 * not as text, so it shows wherever the icon is used, also where the font
 * isn't loaded, such as search results. Beside favicon.svg it writes
 * favicon-<colour>.svg for each colour in colors.mjs, which the palette
 * button in the header (site/ColorToggle.astro) switches to. It runs in astro:build:done, which
 * is always Node, whatever the deploy target. In `astro dev`,
 * public/favicon.svg shows instead.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { colorHex } from '../src/config/colors.mjs';
import { showsRocket } from '../src/config/brand-mark.mjs';

export default function favicon() {
  return {
    name: 'rocket-favicon',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const out = fileURLToPath(dir);
        let html;
        try {
          html = await readFile(join(out, 'index.html'), 'utf8');
        } catch {
          logger.warn('no index.html in the build; the favicon stays public/favicon.svg');
          return;
        }
        if (!html.includes('data-letter-logo')) {
          logger.info('own logo: favicon.svg is public/favicon.svg');
          return;
        }
        const name = html.match(/<meta property="og:site_name" content="([^"]*)"/)?.[1] ?? '';
        const color = html.match(/<html[^>]*\sdata-color="([a-z]+)"/)?.[1] ?? 'violet';
        const hex = colorHex[color] ?? colorHex.violet;
        const letter = name.trim().charAt(0).toUpperCase() || 'A';
        const { buildFaviconSvg, buildFaviconIconSvg } = await import('../src/lib/favicon/svg.ts');
        const { Rocket } = await import('lucide');
        const draw = (h) =>
          showsRocket(name)
            ? buildFaviconIconSvg(Rocket, h[500], '#ffffff', 48, h[700])
            : buildFaviconSvg(letter, h[500], '#ffffff', 48, h[700]);
        await writeFile(join(out, 'favicon.svg'), draw(hex));
        // One per colour as well, for the palette button in the header
        // (site/ColorToggle.astro), which points the page's icon at the
        // colour the visitor chose.
        for (const [c, h] of Object.entries(colorHex)) await writeFile(join(out, `favicon-${c}.svg`), draw(h));
        logger.info(`favicon.svg: ${showsRocket(name) ? 'the rocket' : `"${letter}"`} in ${color}, and one per colour`);
      },
    },
  };
}
