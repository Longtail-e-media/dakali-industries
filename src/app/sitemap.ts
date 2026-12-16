import { MetadataRoute } from 'next';
import { getSubpackages, getArticles, getServices, getOffers, getMenuItems } from '@/lib/data';
import type { NavItem } from '@/types';
import { CATEGORY_IDS, SITE_URL } from '@/config/site';

const BASE_URL = SITE_URL;

// sitemap.ts is cached by default, so a build-time fetch failure would freeze
// a static-only sitemap. Regenerate regularly so CMS content is picked up.
export const revalidate = 60;

interface CmsCategory {
  parent_id?: string | number;
  items?: { slug?: string }[];
}

function extractSlugsByCategory(
  data: CmsCategory[],
  categoryId: string,
  pathPrefix: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency']
): MetadataRoute.Sitemap {
  if (!Array.isArray(data)) return [];
  const category = data.find(c => String(c.parent_id) === categoryId);
  if (!category?.items) return [];
  return category.items
    .filter(item => item.slug)
    .map(item => ({
      url: `${BASE_URL}/${pathPrefix}/${item.slug!.replace(/^\//, '')}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
    }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 1. Pages come from the CMS header + footer menus (internal links only),
  // so adding/removing a menu item updates the sitemap without a code change.
  const [header, footer] = await Promise.all([getMenuItems(1), getMenuItems(2)]);
  const flatten = (items: NavItem[]): NavItem[] => items.flatMap(i => [i, ...flatten(i.subLinks ?? [])]);
  const menuPaths = [...flatten(header), ...flatten(footer)]
    .filter(i => i.link && String(i.linktype) !== '1' && !/^(https?:|\/?#|mailto:|tel:)/.test(i.link))
    .map(i => '/' + i.link.replace(/^\//, ''));
  const staticPages: MetadataRoute.Sitemap = ['', ...menuPaths].map(path => ({
    url: `${BASE_URL}${path === '/' ? '' : path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' || path === '/' ? 1.0 : 0.8,
  }));

  // 2. Fetch dynamic content in parallel
  const [subpackages, articles, services, offers] = await Promise.all([
    getSubpackages(),
    getArticles(),
    getServices(),
    getOffers(),
  ]);

  // fetchAPI swallows errors and returns null — surface that so an empty
  // dynamic section isn't mistaken for "no content".
  const sources = { subpackages, articles, services, offers };
  for (const [name, value] of Object.entries(sources)) {
    if (!value || (Array.isArray(value) && value.length === 0)) {
      console.warn(`[sitemap] "${name}" returned no data; its URLs are missing from the sitemap`);
    }
  }

  // Served at /offers/[slug]; the API returns an array or an id-keyed object.
  const offerList: any[] = Array.isArray(offers) ? offers : Object.values(offers || {});
  const offerEntries: MetadataRoute.Sitemap = offerList
    .filter(o => o?.slug)
    .map(o => ({
      url: `${BASE_URL}/offers/${String(o.slug).replace(/^\//, '')}`,
      lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8,
    }));

  // Prefixes match the route folders under src/app/(main)/.
  const roomEntries = extractSlugsByCategory(subpackages ?? [], CATEGORY_IDS.rooms, 'rooms', 0.8, 'monthly');

  // `services` is grouped by type: 1 = facility icons (no content, no page),
  // 2 = real services. A type-2 item with `linksrc` is a card pointing at its
  // own route (dining-bar, meeting-events, /experience), already covered above,
  // so only linksrc-less type-2 items get a /service/[slug] entry.
  const serviceEntries: MetadataRoute.Sitemap = [];
  for (const group of services ?? []) {
    if (group.type !== 2) continue;
    for (const item of group.items ?? []) {
      if (!item.slug || item.linksrc) continue;
      serviceEntries.push({
        url: `${BASE_URL}/service/${String(item.slug).replace(/^\//, '')}`,
        lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6,
      });
    }
  }

  // `article_all` is a flat list served at /[slug]. about-us has its own
  // route (static above); homepage-about-us is a homepage block, not a page.
  const articleEntries: MetadataRoute.Sitemap = (articles ?? [])
    .filter(a => a.slug && a.slug !== 'homepage-about-us')
    .map(a => ({
      url: `${BASE_URL}/${String(a.slug).replace(/^\//, '')}`,
      lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.6,
    }));

  // Deduplicate by URL — static entries win
  const seen = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of [...staticPages, ...roomEntries, ...offerEntries, ...serviceEntries, ...articleEntries]) {
    if (!seen.has(entry.url)) seen.set(entry.url, entry);
  }

  return Array.from(seen.values());
}
