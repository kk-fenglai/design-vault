import { SOURCE_LANGS, type SourceLang } from "./types";

// multipart 表单解析的小工具,API 路由共用

export const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;

/** 取文本字段;表单提交会把 textarea 的换行变成 CRLF,统一成 LF */
export function text(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
}

export function upload(form: FormData, key: string) {
  const value = form.get(key);
  return value instanceof File && value.size > 0 ? value : null;
}

export function parseTags(raw: string) {
  return raw
    .split(/[,，]/)
    .map((t) => t.trim())
    .filter(Boolean);
}

export function parseLang(raw: unknown): SourceLang {
  return (SOURCE_LANGS as unknown[]).includes(raw) ? (raw as SourceLang) : "tsx";
}
