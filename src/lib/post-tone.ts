/**
 * A post's colour by category, for the cover the theme draws: product is in
 * the site's colour (the `violet` tone is the brand's 500 shade), engineering
 * emerald, writing magenta.
 */
export type PostCategory = 'product' | 'engineering' | 'writing';

const tones = { product: 'violet', engineering: 'emerald', writing: 'magenta' } as const;

export const toneFor = (category: PostCategory = 'product') => tones[category] ?? 'violet';

/** The icon on a post's drawn cover: its own `icon`, or the category's. */
const icons = { product: 'sparkles', engineering: 'code-xml', writing: 'pen-line' } as const;

export const iconFor = (category: PostCategory = 'product', icon?: string) => icon ?? icons[category] ?? 'file-text';
