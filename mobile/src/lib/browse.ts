// Relative with the extension (not @site/) so node --test can load it too; Metro and tsc resolve it the same way.
import { SCOPES, type ItemSummary, type Scope } from '../../../src/lib/types.ts';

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

export const TYPE_FILTERS: TypeFilter[] = ['all', 'section', 'site', 'inner', 'featured'];
export const SORTS: Sort[] = ['featured', 'newest', 'popular'];

export function isScope(tab: CategoryTab): tab is Scope {
  return SCOPES.some((s) => s === tab);
}

/** Scopes in chip order, for the scope tabs under All / Featured and the onboarding groups. */
export const SCOPE_ORDER: Scope[] = TYPE_FILTERS.filter(isScope);

type Searchable = Pick<ItemSummary, 'title' | 'titleZh' | 'tags' | 'tagsZh' | 'category'>;

function haystack(item: Searchable, categoryEn: (c: string) => string): string {
  return [item.title, item.titleZh ?? '', ...item.tags, ...(item.tagsZh ?? []), item.category, categoryEn(item.category)]
    .join(' ')
    .toLowerCase();
}

const byNewest = (a: ItemSummary, b: ItemSummary) => b.createdAt.localeCompare(a.createdAt);

/** Featured puts the owner's picks first, then the categories chosen during onboarding, then the newest. */
function sorter(sort: Sort, interests: ReadonlySet<string>): (a: ItemSummary, b: ItemSummary) => number {
  const liked = (i: ItemSummary) => Number(interests.has(i.category));
  if (sort === 'featured') return (a, b) => Number(b.featured) - Number(a.featured) || liked(b) - liked(a) || byNewest(a, b);
  if (sort === 'popular') return (a, b) => b.views - a.views || byNewest(a, b);
  return byNewest;
}

export function visibleItems(items: ItemSummary[], b: Browse, categoryEn: (c: string) => string, interests: ReadonlySet<string> = new Set()): ItemSummary[] {
  const q = b.query.trim().toLowerCase();
  return items
    .filter((i) => {
      if (b.type === 'featured' && !i.featured) return false;
      if (isScope(b.type) && i.scope !== b.type) return false;
      if (isScope(b.category) ? i.scope !== b.category : b.category && i.category !== b.category) return false;
      return !q || haystack(i, categoryEn).includes(q);
    })
    .sort(sorter(b.sort, interests));
}

/** Six onboarding picks: templates in the chosen categories (all templates when none match), featured first, then most viewed. */
export function pickTemplates(items: ItemSummary[], interests: ReadonlySet<string>): ItemSummary[] {
  const matching = items.filter((i) => interests.has(i.category));
  return [...(matching.length ? matching : items)].sort((a, b) => Number(b.featured) - Number(a.featured) || b.views - a.views).slice(0, 6);
}

/** Category tabs for a type chip: scopes under All / Featured, otherwise that scope's categories that have templates. */
export function categoryTabs(items: ItemSummary[], type: TypeFilter, categories: Record<Scope, readonly string[]>): CategoryTab[] {
  if (!isScope(type)) return SCOPE_ORDER;
  const present = new Set(items.filter((i) => i.scope === type).map((i) => i.category));
  return categories[type].filter((c) => present.has(c));
}

/** Before the New tab is ever opened, the five latest count as unseen, as in the approved prototype. */
export function unseenCount(items: Pick<ItemSummary, 'createdAt'>[], lastSeen: string | null): number {
  if (!lastSeen) return Math.min(5, items.length);
  return items.filter((i) => i.createdAt > lastSeen).length;
}

export function newestDate(items: Pick<ItemSummary, 'createdAt'>[]): string | null {
  return items.reduce<string | null>((max, i) => (max && max > i.createdAt ? max : i.createdAt), null);
}
