"use client";

import { zipSync } from "fflate";
import { FileArchive, FileCode2, FolderOpen, ImageIcon, Loader2, ClipboardPaste, Ban } from "lucide-react";
import { useEffect, useState } from "react";
import { mediaTypeOf } from "@/lib/mime";
import { isSensitivePath, sensitivePaths } from "@/lib/sensitive-files";
import { ScaledFrame } from "../item-preview";
import { useT } from "../locale";
import { DropZone } from "./drop-zone";
import { formatBytes } from "@/lib/format";
import { field } from "./ui";

export type SourceKind = "folder" | "zip" | "html" | "paste" | "media" | "none";

/** 选择结果:一个要上传的文件、一段粘贴的 HTML,或者不提供预览 */
export type PreviewInput =
  | { kind: "file"; file: File; title: string }
  | { kind: "html"; code: string }
  | { kind: "none" };

// 名称和说明在 i18n 的 admin.sources 里
const SOURCES: { kind: SourceKind; icon: typeof FolderOpen }[] = [
  { kind: "folder", icon: FolderOpen },
  { kind: "zip", icon: FileArchive },
  { kind: "html", icon: FileCode2 },
  { kind: "paste", icon: ClipboardPaste },
  { kind: "media", icon: ImageIcon },
  { kind: "none", icon: Ban },
];

// 打包文件夹时跳过的目录
const SKIP = /(^|\/)(node_modules|\.git|\.next|\.DS_Store)(\/|$)/;

const relOf = (f: File) => f.webkitRelativePath || f.name;

/** 密钥类文件不打包,列给站长看 */
const leftOut = (files: File[]) => sensitivePaths(files.map(relOf).filter((rel) => !SKIP.test(rel)));

async function zipFolder(files: File[], noHtml: string) {
  const entries: Record<string, Uint8Array> = {};
  for (const f of files) {
    const rel = relOf(f);
    if (SKIP.test(rel) || isSensitivePath(rel)) continue;
    entries[rel] = new Uint8Array(await f.arrayBuffer());
  }
  const names = Object.keys(entries);
  if (!names.some((n) => /\.html?$/i.test(n))) throw new Error(noHtml);
  const root = (files[0]?.webkitRelativePath || "site").split("/")[0];
  const data = zipSync(entries, { level: 6 });
  return { file: new File([data], `${root}.zip`, { type: "application/zip" }), root, count: names.length };
}

const stripExt = (name: string) => name.replace(/\.[^.]+$/, "");

export function SourcePicker({
  value,
  onChange,
  allowNone = true,
}: {
  value: PreviewInput;
  onChange: (value: PreviewInput) => void;
  allowNone?: boolean;
}) {
  const { t: m } = useT();
  const t = m.admin.picker;
  const [kind, setKind] = useState<SourceKind>("folder");
  const [picked, setPicked] = useState<File[]>([]);
  const [paste, setPaste] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [localHtml, setLocalHtml] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");

  function switchKind(next: SourceKind) {
    setKind(next);
    setPicked([]);
    setError("");
    setLocalHtml("");
    onChange(next === "paste" && paste.trim() ? { kind: "html", code: paste } : { kind: "none" });
  }

  async function pick(files: File[]) {
    setPicked(files);
    setError("");
    setLocalHtml("");
    if (files.length === 0) return onChange({ kind: "none" });
    const file = files[0];

    if (kind === "folder") {
      setBusy(true);
      try {
        const zipped = await zipFolder(files, t.noHtml);
        onChange({ kind: "file", file: zipped.file, title: zipped.root });
      } catch (err) {
        setError(err instanceof Error ? err.message : t.zipFailed);
        onChange({ kind: "none" });
      } finally {
        setBusy(false);
      }
      return;
    }
    if (kind === "media" && !mediaTypeOf(file.name)) {
      setError(t.notMedia);
      return onChange({ kind: "none" });
    }
    if (kind === "html") setLocalHtml(await file.text());
    onChange({ kind: "file", file, title: stripExt(file.name) });
  }

  // 粘贴的代码延迟 400ms 再刷新预览,避免每敲一个字就重载 iframe
  useEffect(() => {
    if (kind !== "paste") return;
    const t = setTimeout(() => {
      setLocalHtml(paste);
      onChange(paste.trim() ? { kind: "html", code: paste } : { kind: "none" });
    }, 400);
    return () => clearTimeout(t);
    // onChange 每次渲染都是新函数,只跟随输入变化
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paste, kind]);

  // 媒体文件生成本地地址用于预览
  useEffect(() => {
    if (value.kind !== "file" || !mediaTypeOf(value.file.name)) return setMediaUrl("");
    const url = URL.createObjectURL(value.file);
    setMediaUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [value]);

  const secrets = kind === "folder" ? leftOut(picked) : [];
  const sources = allowNone ? SOURCES : SOURCES.filter((s) => s.kind !== "none");

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        {sources.map((s) => (
          <button
            key={s.kind}
            type="button"
            onClick={() => switchKind(s.kind)}
            className={`flex flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-sm transition-colors ${
              kind === s.kind
                ? "border-white/40 bg-white/15 text-white"
                : "border-white/10 text-white/65 hover:border-white/25 hover:text-white"
            }`}
          >
            <s.icon className="size-5" />
            {m.admin.sources[s.kind].label}
          </button>
        ))}
      </div>
      <p className="text-xs text-white/55">{m.admin.sources[kind].hint}</p>

      {kind === "folder" && (
        <DropZone files={picked} onFiles={pick} directory title={t.folderTitle} hint={t.folderHint} icon={FolderOpen} />
      )}
      {kind === "zip" && <DropZone files={picked} onFiles={pick} accept=".zip" title={t.zipTitle} hint={t.zipHint} icon={FileArchive} />}
      {kind === "html" && <DropZone files={picked} onFiles={pick} accept=".html,.htm" title={t.htmlTitle} hint={t.htmlHint} icon={FileCode2} />}
      {kind === "media" && (
        <DropZone files={picked} onFiles={pick} accept="image/*,video/mp4,video/webm,video/quicktime" title={t.mediaTitle} hint={t.mediaHint} icon={ImageIcon} />
      )}
      {kind === "paste" && (
        <textarea
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          rows={10}
          spellCheck={false}
          placeholder={t.pastePlaceholder}
          className={`${field} font-mono text-[12.5px]`}
        />
      )}

      {busy && (
        <p className="flex items-center gap-2 text-sm text-white/70">
          <Loader2 className="size-4 animate-spin" /> {t.zipping}
        </p>
      )}
      {error && <p className="text-sm text-red-400">{error}</p>}
      {kind === "folder" && value.kind === "file" && !busy && (
        <p className="text-xs text-emerald-300">{t.zipped(value.file.name, formatBytes(value.file.size))}</p>
      )}

      {secrets.length > 0 && (
        <div className="rounded-xl border border-amber-300/30 bg-amber-400/10 p-3 text-xs text-amber-200">
          <p>{t.leftOut(secrets.length)}</p>
          <ul className="mt-2 max-h-40 overflow-auto font-mono">
            {secrets.map((path) => (
              <li key={path} className="break-all">{path}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 本地预览:HTML 直接渲染,媒体用对象地址,zip/文件夹要上传后才能看 */}
      {localHtml.trim() && (
        <div className="overflow-hidden rounded-xl border border-white/10">
          <ScaledFrame srcDoc={localHtml} />
        </div>
      )}
      {mediaUrl &&
        (mediaTypeOf(value.kind === "file" ? value.file.name : "") === "video" ? (
          <video src={mediaUrl} controls muted className="w-full rounded-xl" />
        ) : (
          <img src={mediaUrl} alt="" className="w-full rounded-xl" />
        ))}
      {(kind === "zip" || kind === "folder") && value.kind === "file" && (
        <p className="text-xs text-white/50">{t.siteNote}</p>
      )}
    </div>
  );
}
