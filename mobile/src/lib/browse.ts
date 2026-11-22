import type { ItemSummary, Scope } from '@site/types';

export type TypeFilter = 'all' | Scope | 'featured';
/** A category tab is either a whole scope (shown under All / Featured) or one category name. */
export type CategoryTab = Scope | string | null;
export type Sort = 'featured' | 'newest' | 'popular';

export type Browse = {
  type: TypeFilter;
  category: CategoryTab;
  sort: Sort;
  query: string;
};

export const TYPE_FILTERS: TypeFilter[] = ['all', 'section', 'site', 'featured'];
export const SORTS: Sort[] = ['featured', 'newest', 'popular'];

export function isScope(tab: CategoryTab): tab is Scope {
  return tab === 'section' || tab === 'site';
}

type Searchable = Pick<ItemSummary, 'title' | 'titleZh' | 'tags' | 'tagsZh' | 'category'>;

function haystack(item: Searchable, categoryEn: (c: string) => string): string {
  return [item.title, item.titleZh ?? '', ...item.tags, ...(item.tagsZh ?? []), item.category, categoryEn(item.category)]
    .join(' ')
    .toLowerCase();
}

const byNewest = (a: ItemSummary, b: ItemSummary) => b.createdAt.localeCompare(a.createdAt);
const SORTERS: Record<Sort, (a: ItemSummary, b: ItemSummary) => number> = {
  featured: (a, b) => Number(b.featured) - Number(a.featured) || byNewest(a, b),
  newest: byNewest,
  popular: (a, b) => b.views - a.views || byNewest(a, b),
};

export function visibleItems(items: ItemSummary[], b: Browse, categoryEn: (c: string) => string): ItemSummary[] {
  const q = b.query.trim().toLowerCase();
  return items
    .filter((i) => {
      if (b.type === 'featured' && !i.featured) return false;
      if (isScope(b.type) && i.scope !== b.type) return false;
      if (isScope(b.category) ? i.scope !== b.category : b.category && i.category !== b.category) return false;
      return !q || haystack(i, categoryEn).includes(q);
    })
    .sort(SORTERS[b.sort]);
}

/** Category tabs for a type chip: scopes under All / Featured, otherwise that scope's categories that have templates. */
export function categoryTabs(items: ItemSummary[], type: TypeFilter, categoriesOf: (s: Scope) => readonly string[]): CategoryTab[] {
  if (!isScope(type)) return ['section', 'site'];
  const present = new Set(items.map((i) => i.category));
  return categoriesOf(type).filter((c) => present.has(c));
}

/** Before the New tab is ever opened, the five latest count as unseen, as in the approved prototype. */
export function unseenCount(items: Pick<ItemSummary, 'createdAt'>[], lastSeen: string | null): number {
  if (!lastSeen) return Math.min(5, items.length);
  return items.filter((i) => i.createdAt > lastSeen).length;
}

export function newestDate(items: Pick<ItemSummary, 'createdAt'>[]): string | null {
  return items.reduce<string | null>((max, i) => (max && max > i.createdAt ? max : i.createdAt), null);
}
