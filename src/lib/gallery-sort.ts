// 列表页的排序写在地址 ?sort= 里,和分类 ?cat= 一样;默认排序不写。纯函数
import { byNewest } from "./publish.ts";
import type { ItemSummary } from "./types.ts";

type Sortable = Pick<ItemSummary, "featured" | "views" | "createdAt" | "publishedAt">;

export const SORTERS = {
  featured: (a: Sortable, b: Sortable) => Number(b.featured) - Number(a.featured) || byNewest(a, b),
  popular: (a: Sortable, b: Sortable) => b.views - a.views || byNewest(a, b),
  recent: byNewest,
};
export type Sort = keyof typeof SORTERS;
export const SORTS = Object.keys(SORTERS) as Sort[];
export const DEFAULT_SORT: Sort = "featured";

/** 不认识的值当默认 */
export const parseSort = (value: string | null): Sort => SORTS.find((s) => s === value) ?? DEFAULT_SORT;

/** 改一个参数,其余的保留;value 是默认值时传 null,从地址里去掉 */
export function withParam(href: string, name: "cat" | "sort", value: string | null) {
  const url = new URL(href);
  if (value === null) url.searchParams.delete(name);
  else url.searchParams.set(name, value);
  return url;
}
