import type { MetadataRoute } from "next";
import { absoluteUrl, coverImage, zhPath } from "@/lib/seo";
import { listItems } from "@/lib/store";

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
  const latest = items.reduce<string | undefined>((max, i) => (!max || i.createdAt > max ? i.createdAt : max), undefined);
  const lastModified = latest ? new Date(latest) : undefined;

  return [
    entry("/", { changeFrequency: "weekly", priority: 1, lastModified }),
    entry("/explore", { changeFrequency: "daily", priority: 0.9, lastModified }),
    entry("/sites", { changeFrequency: "daily", priority: 0.8, lastModified }),
    entry("/sections", { changeFrequency: "daily", priority: 0.8, lastModified }),
    entry("/terms", { changeFrequency: "yearly", priority: 0.3 }),
    ...items.map((item) => {
      const image = coverImage(item);
      return entry(`/t/${item.id}`, {
        lastModified: new Date(item.createdAt),
        changeFrequency: "monthly" as const,
        priority: item.featured ? 0.8 : 0.7,
        images: image ? [image] : undefined,
      });
    }),
  ];
}
