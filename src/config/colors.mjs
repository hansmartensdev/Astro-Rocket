/**
 * The four colours as plain hex values, for the places that can't read the
 * CSS scales in src/styles/theme.css: the favicon (drawn at build time) and
 * the browser's theme colour and share images (site.config.ts →
 * branding.colors.themeColor). Each is that colour's --brand-600 and
 * --brand-800 from theme.css, converted from oklch. If you change a scale
 * there, change its two values here too.
 *
 * Which colour the site uses is `color` in aurora.config.mjs.
 */
export const colorHex = {
  blue: { 600: '#275de6', 800: '#18368e' },
  indigo: { 600: '#2258e5', 800: '#153585' },
  violet: { 600: '#544dec', 800: '#303086' },
  teal: { 600: '#038b84', 800: '#00534f' },
};
