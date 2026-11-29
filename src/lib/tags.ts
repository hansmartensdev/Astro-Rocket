/**
 * Tag addresses for the blog: /blog/tag/<slug>/. A tag's slug is its name in
 * lowercase, with anything but letters and digits turned into dashes.
 */
export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
