import { SOURCE_LANGS, type SourceLang } from "./types";

// 表单字段解析的小工具,API 路由共用

export function parseTags(raw: string) {
  return raw
    .split(/[,，]/)
    .map((t) => t.trim())
    .filter(Boolean);
}

export function parseLang(raw: unknown): SourceLang {
  return (SOURCE_LANGS as unknown[]).includes(raw) ? (raw as SourceLang) : "tsx";
}
