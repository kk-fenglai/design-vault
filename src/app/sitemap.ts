import type { MetadataRoute } from "next";
import { categoryPagePath, indexedCategories } from "@/lib/category-slugs";
import { addedAt } from "@/lib/publish";
import { absoluteUrl, coverImage, zhPath } from "@/lib/seo";
import { listItems } from "@/lib/store";
import { SCOPE_PATH, SCOPES } from "@/lib/types";

// 每次请求现查数据库(构建时不连库),新上传的模板马上出现在 sitemap 里
export const dynamic = "force-dynamic";

function entry(path: string, extra: Partial<MetadataRoute.Sitemap[number]> = {}): MetadataRoute.Sitemap[number] {
  return {
    url: absoluteUrl(path),
    alternates: { languages: { en: absoluteUrl(path), "zh-CN": absoluteUrl(zhPath(path)) } },
    ...extra,
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items = await listItems();
  const lastModified = items.length ? new Date(addedAt(items[0])) : undefined;

  return [
    entry("/", { changeFrequency: "weekly", priority: 1, lastModified }),
    entry("/explore", { changeFrequency: "daily", priority: 0.9, lastModified }),
    ...SCOPES.map((s) => entry(SCOPE_PATH[s], { changeFrequency: "daily", priority: 0.8, lastModified })),
    // 分类里最新的一个就是第一个:listItems() 按发布时间从新到旧
    ...indexedCategories(items).map((c) => entry(categoryPagePath(c), { changeFrequency: "weekly", priority: 0.8, lastModified: new Date(addedAt(c.items[0])) })),
    entry("/terms", { changeFrequency: "yearly", priority: 0.3 }),
    ...items.map((item) => {
      const image = coverImage(item);
      return entry(`/t/${item.id}`, {
        lastModified: new Date(addedAt(item)),
        changeFrequency: "monthly" as const,
        priority: item.featured ? 0.8 : 0.7,
        images: image ? [image] : undefined,
      });
    }),
  ];
}
