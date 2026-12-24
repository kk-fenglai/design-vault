// Relative with the extension (not @site/) so node --test can load it too; Metro and tsc resolve it the same way.
import { searchTemplates } from '../../../src/lib/search.ts';
import { SCOPES, type ItemSummary, type Scope, type SearchResult } from '../../../src/lib/types.ts';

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

const byNewest = (a: ItemSummary, b: ItemSummary) => b.createdAt.localeCompare(a.createdAt);

/** Featured puts the owner's picks first, then the categories chosen during onboarding, then the newest. */
function sorter(sort: Sort, interests: ReadonlySet<string>): (a: ItemSummary, b: ItemSummary) => number {
  const liked = (i: ItemSummary) => Number(interests.has(i.category));
  if (sort === 'featured') return (a, b) => Number(b.featured) - Number(a.featured) || liked(b) - liked(a) || byNewest(a, b);
  if (sort === 'popular') return (a, b) => b.views - a.views || byNewest(a, b);
  return byNewest;
}

/** nearMiss and suggestions come from the website's search and are only there while searching. */
export type Visible = { items: ItemSummary[] } & Partial<Pick<SearchResult, 'nearMiss' | 'suggestions'>>;

/** The chips choose what is searched; what matches, and how closely, is decided by the website's search. Equally close matches keep the chosen sort. */
export function visibleItems(items: ItemSummary[], b: Browse, interests: ReadonlySet<string> = new Set()): Visible {
  const shown = items
    .filter((i) => {
      if (b.type === 'featured' && !i.featured) return false;
      if (isScope(b.type) && i.scope !== b.type) return false;
      return isScope(b.category) ? i.scope === b.category : !b.category || i.category === b.category;
    })
    .sort(sorter(b.sort, interests));
  if (!b.query.trim()) return { items: shown };
  const { items: hits, nearMiss, suggestions } = searchTemplates(shown, b.query, shown.length);
  const byId = new Map(shown.map((i) => [i.id, i]));
  return { items: hits.map((hit) => byId.get(hit.id)!), nearMiss, suggestions };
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

/** One stay on the New tab, until another tab is chosen. Its dots compare against the last-seen date from before it began. */
export type Visit = { seenBefore: string | null };

/** Coming back from a template, or a refresh, goes on with the same visit. */
export function startVisit(current: Visit | null, lastSeen: string | null): Visit {
  return current ?? { seenBefore: lastSeen };
}

export function isUnseen(item: Pick<ItemSummary, 'createdAt'>, index: number, visit: Visit | null): boolean {
  if (!visit) return false;
  return visit.seenBefore ? item.createdAt > visit.seenBefore : index < 5;
}

export function newestDate(items: Pick<ItemSummary, 'createdAt'>[]): string | null {
  return items.reduce<string | null>((max, i) => (max && max > i.createdAt ? max : i.createdAt), null);
}
