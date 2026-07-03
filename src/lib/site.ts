import { getCollection, type CollectionEntry } from 'astro:content';

export type SiteConfig = CollectionEntry<'site'>['data'];

export async function getSite(): Promise<SiteConfig> {
  const [entry] = await getCollection('site');
  if (!entry) {
    throw new Error('Missing site config at src/content/site/site.json');
  }
  return entry.data;
}

export function siteTitle(page: string, site: SiteConfig): string {
  return `${page} | ${site.name}`;
}
