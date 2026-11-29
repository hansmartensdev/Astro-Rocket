/**
 * The docs (aurora.config.mjs → docs): the pages in sidebar order and their
 * addresses. `index` is /docs/; every other page is /docs/<file name>/.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Doc = CollectionEntry<'docs'>;

/** The sidebar's groups, in the order they appear. */
export const docGroups = ['Start', 'Make it yours', 'Content', 'The theme'] as const;

export async function getDocs(): Promise<Doc[]> {
  const docs = await getCollection('docs');
  return docs.sort(
    (a, b) =>
      docGroups.indexOf(a.data.group) - docGroups.indexOf(b.data.group) ||
      a.data.order - b.data.order
  );
}

export const getDocUrl = (doc: Doc) => (doc.id === 'index' ? '/docs/' : `/docs/${doc.id}/`);
