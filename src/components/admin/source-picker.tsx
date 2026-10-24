"use client";

import { zipSync } from "fflate";
import { FileArchive, FileCode2, FolderOpen, ImageIcon, Loader2, ClipboardPaste, Ban } from "lucide-react";
import { useEffect, useState } from "react";
import { mediaTypeOf } from "@/lib/mime";
import { ScaledFrame } from "../item-preview";
import { DropZone } from "./drop-zone";
import { formatBytes } from "@/lib/format";
import { field } from "./ui";

export type SourceKind = "folder" | "zip" | "html" | "paste" | "media" | "none";

/** 选择结果:一个要上传的文件、一段粘贴的 HTML,或者不提供预览 */
export type PreviewInput =
  | { kind: "file"; file: File; title: string }
  | { kind: "html"; code: string }
  | { kind: "none" };

const SOURCES: { kind: SourceKind; label: string; icon: typeof FolderOpen; hint: string }[] = [
  { kind: "folder", label: "整个文件夹", icon: FolderOpen, hint: "本地项目或 dist/ 构建产物,浏览器里自动打包成 zip" },
  { kind: "zip", label: "zip 压缩包", icon: FileArchive, hint: "含 html/css/js/图片的整站包,自动找到入口 index.html" },
  { kind: "html", label: "HTML 文件", icon: FileCode2, hint: "单个 .html 文件,上传前可预览" },
  { kind: "paste", label: "粘贴代码", icon: ClipboardPaste, hint: "从 Claude / ChatGPT 复制的完整 HTML,实时预览" },
  { kind: "media", label: "截图 / 录屏", icon: ImageIcon, hint: "png / jpg / gif / webp / mp4 / webm" },
  { kind: "none", label: "暂不提供", icon: Ban, hint: "只有提示词或源码,之后可在编辑页补上预览" },
];

// 打包文件夹时跳过的目录
const SKIP = /(^|\/)(node_modules|\.git|\.next|\.DS_Store)(\/|$)/;

async function zipFolder(files: File[]) {
  const entries: Record<string, Uint8Array> = {};
  for (const f of files) {
    const rel = f.webkitRelativePath || f.name;
    if (SKIP.test(rel)) continue;
    entries[rel] = new Uint8Array(await f.arrayBuffer());
  }
  const names = Object.keys(entries);
  if (!names.some((n) => /\.html?$/i.test(n))) throw new Error("文件夹里没有 HTML 文件");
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
        const zipped = await zipFolder(files);
        onChange({ kind: "file", file: zipped.file, title: zipped.root });
      } catch (err) {
        setError(err instanceof Error ? err.message : "打包失败");
        onChange({ kind: "none" });
      } finally {
        setBusy(false);
      }
      return;
    }
    if (kind === "media" && !mediaTypeOf(file.name)) {
      setError("请选择图片或视频文件");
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

  const sources = allowNone ? SOURCES : SOURCES.filter((s) => s.kind !== "none");
  const current = SOURCES.find((s) => s.kind === kind)!;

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
            {s.label}
          </button>
        ))}
      </div>
      <p className="text-xs text-white/55">{current.hint}</p>

      {kind === "folder" && (
        <DropZone files={picked} onFiles={pick} directory title="点击选择文件夹" hint="会自动跳过 node_modules、.git、.next" icon={FolderOpen} />
      )}
      {kind === "zip" && <DropZone files={picked} onFiles={pick} accept=".zip" title="拖入或点击选择 .zip" hint="解压后不超过 300MB" icon={FileArchive} />}
      {kind === "html" && <DropZone files={picked} onFiles={pick} accept=".html,.htm" title="拖入或点击选择 .html" hint="单文件页面" icon={FileCode2} />}
      {kind === "media" && (
        <DropZone files={picked} onFiles={pick} accept="image/*,video/mp4,video/webm,video/quicktime" title="拖入或点击选择截图 / 录屏" hint="会作为预览和卡片封面" icon={ImageIcon} />
      )}
      {kind === "paste" && (
        <textarea
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          rows={10}
          spellCheck={false}
          placeholder={"<!doctype html>\n<html>…完整的 HTML 代码…</html>"}
          className={`${field} font-mono text-[12.5px]`}
        />
      )}

      {busy && (
        <p className="flex items-center gap-2 text-sm text-white/70">
          <Loader2 className="size-4 animate-spin" /> 正在打包文件夹…
        </p>
      )}
      {error && <p className="text-sm text-red-400">{error}</p>}
      {kind === "folder" && value.kind === "file" && !busy && (
        <p className="text-xs text-emerald-300">已打包为 {value.file.name}({formatBytes(value.file.size)})</p>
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
        <p className="text-xs text-white/50">整站包上传后才能预览,发布前可以先存为草稿检查效果。</p>
      )}
    </div>
  );
}
