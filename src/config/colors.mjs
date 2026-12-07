/**
 * The colour as plain hex values, for the places that can't read the
 * CSS scales in src/styles/theme.css: the favicon (drawn at build time) and
 * the browser's theme colour and share images (site.config.ts →
 * branding.colors.themeColor). They're the colour's --brand-500, 600, 700
 * and 800 from theme.css, converted from oklch: the badge and the favicon go
 * from the 500 to the 700, the theme colour and share images use the 600.
 * If you change the scale there, change its values here too.
 *
 * Which colour the site uses is `color` in aurora.config.mjs.
 */
export const colorHex = {
  blue: { 500: '#0083fe', 600: '#0068d6', 700: '#0054ac', 800: '#003e82' },
};
