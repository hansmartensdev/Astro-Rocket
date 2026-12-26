import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';

/**
 * Every grey, edge and fill on the site is tinted with the site's colour
 * (`--rk-hue` in src/styles/theme.css). Velocity's own theme tints them
 * violet, so a token the theme doesn't recolour shows violet next to the
 * site's blue: the header's menu, the share bar, inline code and the
 * components did, unnoticed. This opens every built page in light and dark
 * mode and fails on any tinted grey (a colour with a little chroma) whose hue
 * is far from the site's. Strong colours (the brand, code highlighting) are
 * left alone (code blocks included), and so are the status colours' own tints (success, warning,
 * error, info, destructive), which are meant to be green, amber and red.
 */

const CLIENT = path.join(process.cwd(), 'dist/client');

/** Every page in the build, as a path. */
const builtPages = (() => {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === 'index.html') {
        out.push('/' + path.relative(CLIENT, path.dirname(full)).split(path.sep).join('/'));
      }
    }
  };
  if (fs.existsSync(CLIENT)) walk(CLIENT);
  return out.map((p) => (p === '/' ? '/' : `${p.replace(/^\/+/, '/')}/`)).sort();
})();

/** How far a tinted grey's hue may stray from the site's (blue's scale itself spans 240 to 255). */
const HUE_TOLERANCE = 30;
/** Below this chroma a colour reads as plain grey, and its hue is only noise. */
const MIN_CHROMA = 0.012;
/** Above this chroma a colour is a colour, not a tinted grey. */
const MAX_CHROMA = 0.09;

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`colours in ${scheme} mode`, () => {
    test.skip(builtPages.length === 0, 'build the site first');

    for (const pagePath of builtPages) {
      test(`${pagePath} has no greys tinted in another hue`, async ({ page }) => {
        await page.addInitScript((mode) => {
          try {
            localStorage.setItem('theme', mode);
          } catch {
            /* storage may be off */
          }
        }, scheme);
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
        await page.goto(pagePath);

        const found = await page.evaluate(
          ({ tolerance, minChroma, maxChroma }) => {
            const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
            const cache = new Map<string, [number, number, number] | null>();
            // A computed colour as OKLCH, through the canvas, so every syntax
            // the browser returns (rgb, oklch, oklab, color-mix) is read alike.
            const toOklch = (css: string) => {
              if (cache.has(css)) return cache.get(css)!;
              ctx.clearRect(0, 0, 1, 1);
              ctx.fillStyle = '#000';
              ctx.fillStyle = css;
              ctx.fillRect(0, 0, 1, 1);
              const [r8, g8, b8, a8] = ctx.getImageData(0, 0, 1, 1).data;
              let result: [number, number, number] | null = null;
              if (a8 > 25) {
                const lin = (c: number) => {
                  const v = c / 255;
                  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
                };
                const [r, g, b] = [lin(r8), lin(g8), lin(b8)];
                const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
                const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
                const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
                const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
                const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
                const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
                const C = Math.hypot(A, B);
                const H = ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;
                result = [L, C, H];
              }
              cache.set(css, result);
              return result;
            };

            const root = getComputedStyle(document.documentElement);
            const hueGap = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);
            const siteHue = parseFloat(root.getPropertyValue('--rk-hue'));
            // The status colours' hues, read from their tokens.
            const statusHues = ['--success', '--warning', '--error', '--info', '--destructive']
              .map((token) => root.getPropertyValue(token).trim())
              .filter(Boolean)
              .map((css) => toOklch(css))
              .filter((c): c is [number, number, number] => !!c && c[1] > 0.05)
              .map((c) => c[2]);
            const offHue = (css: string) => {
              const c = toOklch(css);
              if (!c) return false;
              const [L, C, H] = c;
              // Very dark and very light colours carry too little colour to judge.
              if (L < 0.08 || L > 0.985 || C < minChroma || C > maxChroma) return false;
              if (statusHues.some((s) => hueGap(H, s) <= 15)) return false;
              return hueGap(H, siteHue) > tolerance;
            };

            const hits = new Set<string>();
            for (const el of document.querySelectorAll<HTMLElement>('body *')) {
              // Code highlighting (Shiki's theme) has colours of its own.
              if (el.closest('.astro-code')) continue;
              const rect = el.getBoundingClientRect();
              if (rect.width < 4 || rect.height < 4) continue;
              const cs = getComputedStyle(el);
              if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') continue;
              const name = `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${[...el.classList].slice(0, 3).join('.')}`;
              if (offHue(cs.backgroundColor)) hits.add(`background ${cs.backgroundColor} on ${name}`);
              if (el.childNodes.length && [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim()) && offHue(cs.color)) {
                hits.add(`text ${cs.color} on ${name}`);
              }
              for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const) {
                if (parseFloat(cs[`border${side}Width`]) > 0 && cs[`border${side}Style`] !== 'none' && offHue(cs[`border${side}Color`])) {
                  hits.add(`border ${cs[`border${side}Color`]} on ${name}`);
                  break;
                }
              }
            }
            return [...hits];
          },
          { tolerance: HUE_TOLERANCE, minChroma: MIN_CHROMA, maxChroma: MAX_CHROMA }
        );

        expect(found).toEqual([]);
      });
    }
  });
}
