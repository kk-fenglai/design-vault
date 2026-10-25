"use client";

import { UploadCloud, X } from "lucide-react";
import { useState } from "react";
import { formatBytes } from "@/lib/format";
import { useT } from "../locale";

/** 拖拽 / 点击选择文件;directory 时选择整个文件夹(webkitdirectory) */
export function DropZone({
  files,
  onFiles,
  accept,
  multiple = false,
  directory = false,
  title,
  hint,
  icon: Icon = UploadCloud,
  compact = false,
}: {
  files: File[];
  onFiles: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  directory?: boolean;
  title: string;
  hint: string;
  icon?: typeof UploadCloud;
  compact?: boolean;
}) {
  const { t } = useT();
  const [over, setOver] = useState(false);
  const total = files.reduce((n, f) => n + f.size, 0);
  const folderName = directory && files[0] ? files[0].webkitRelativePath.split("/")[0] : "";
  // React 不认识 webkitdirectory,用展开属性传给原生 input
  const dirProps = directory ? ({ webkitdirectory: "", directory: "" } as Record<string, string>) : {};

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        if (directory) return; // 文件夹只支持点击选择,拖拽拿不到相对路径
        const dropped = Array.from(e.dataTransfer.files);
        onFiles(multiple ? dropped : dropped.slice(0, 1));
      }}
      className={`flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed transition-colors ${
        over ? "border-white/60 bg-white/5" : "border-white/15 hover:border-white/35"
      } ${compact ? "px-4 py-3" : "flex-col justify-center px-6 py-10 text-center"}`}
    >
      <input
        type="file"
        accept={accept}
        multiple={multiple || directory}
        className="hidden"
        onChange={(e) => onFiles(Array.from(e.target.files ?? []))}
        {...dirProps}
      />
      <Icon className={compact ? "size-5 shrink-0 text-white/60" : "size-9 text-white/60"} />
      {files.length > 0 ? (
        <div className={`flex min-w-0 items-center gap-2 ${compact ? "flex-1" : "flex-col"}`}>
          <span className="truncate text-sm font-medium text-white">
            {directory ? t.admin.dropZone.folder(folderName, files.length) : files.length > 1 ? t.admin.dropZone.files(files.length) : files[0].name}
          </span>
          <span className="shrink-0 text-xs text-white/50">{formatBytes(total)}</span>
          <button
            type="button"
            aria-label={t.admin.dropZone.clear}
            onClick={(e) => {
              e.preventDefault();
              onFiles([]);
            }}
            className="rounded-full p-1 text-white/60 hover:bg-white/10 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <div className={compact ? "text-left" : ""}>
          <p className="text-sm font-medium text-white">{title}</p>
          <p className="mt-1 text-xs text-white/50">{hint}</p>
        </div>
      )}
    </label>
  );
}
