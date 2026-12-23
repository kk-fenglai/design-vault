"use client";

import { Box, Download, ExternalLink, Monitor, Smartphone, Tablet } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { fileUrl, hasPreview, htmlFilename, previewPageUrl, type VaultItem } from "@/lib/types";
import { ScaledFrame } from "./item-preview";
import { useT } from "./locale";

const DEVICES = [
  { key: "desktop", icon: Monitor, label: "desktop", width: 1440, height: 900 },
  { key: "tablet", icon: Tablet, label: "tablet", width: 834, height: 1112 },
  { key: "mobile", icon: Smartphone, label: "mobile", width: 390, height: 844 },
] as const;

export type DeviceKey = (typeof DEVICES)[number]["key"];

const action =
  "flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/10 px-3.5 text-sm whitespace-nowrap transition-colors hover:bg-white/10";

/**
 * 模板预览面板:HTML/整站可切换设备尺寸并交互,媒体直接展示。
 * version 变化时给文件地址加查询参数,替换文件后强制刷新。中文界面让模板直接显示中文(previewPageUrl)。
 */
export function TemplatePreview({
  item,
  version,
  maxHeight = "calc(100dvh - 200px)",
  locked = false,
  draftBase,
  initialDevice = "desktop",
}: {
  item: VaultItem;
  version?: number;
  maxHeight?: string;
  /** 没解锁:隐藏下载和 3D 模型按钮 */
  locked?: boolean;
  /** 草稿的签名地址前缀,只有后台编辑页给。没有它时草稿的页面素材加载不出来,改成显示封面并指向后台 */
  draftBase?: string;
  /** 一开始选中的尺寸。由服务端按访客的设备给,不能在浏览器里再改,否则预览会先出一版再跳 */
  initialDevice?: DeviceKey;
}) {
  const { locale, t } = useT();
  const [device, setDevice] = useState<(typeof DEVICES)[number]>(() => DEVICES.find((d) => d.key === initialDevice)!);
  const bust = (url: string) => (version ? `${url}?v=${version}` : url);
  const draft = item.status === "draft";
  const pageUrl = item.entry && (!draft || draftBase) ? previewPageUrl(fileUrl(item.id, item.entry, draft ? draftBase : undefined), locale, version) : null;
  const coverUrl = item.cover ? bust(fileUrl(item.id, item.cover)) : null;

  return (
    <section className="liquid-glass glass-dark min-w-0 rounded-3xl p-3 sm:p-4">
      {(pageUrl || (!locked && (item.file || item.model))) && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {pageUrl && (
            <div className="flex rounded-full border border-white/10 p-1">
              {DEVICES.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  title={t.preview[d.label]}
                  onClick={() => setDevice(d)}
                  className={`rounded-full p-1.5 transition-colors ${
                    device.key === d.key ? "bg-white/15" : "text-white/50 hover:text-white"
                  }`}
                >
                  <d.icon className="size-4" />
                </button>
              ))}
            </div>
          )}
          <div className="ml-auto flex flex-wrap justify-end gap-2">
            {(pageUrl || coverUrl) && (
              <a href={pageUrl ?? coverUrl!} target="_blank" rel="noreferrer" className={action}>
                <ExternalLink className="size-4" /> {t.preview.newWindow}
              </a>
            )}
            {!locked && item.file && (
              <a
                href={fileUrl(item.id, item.file)}
                download={item.kind === "html" ? htmlFilename(item) : true}
                className={action}
                onClick={() => trackEvent("source_download", { item: item.id, kind: "file", lang: locale })}
              >
                <Download className="size-4" /> {t.preview.download}
              </a>
            )}
            {!locked && item.model && (
              <a
                href={fileUrl(item.id, item.model)}
                download={item.modelName ?? true}
                title={item.modelName}
                className={action}
                onClick={() => trackEvent("model_download", { item: item.id, lang: locale })}
              >
                <Box className="size-4" /> {t.preview.model}
              </a>
            )}
          </div>
        </div>
      )}

      {draft && !draftBase && item.entry && (
        <p className="mb-3 px-1 text-sm text-amber-200">
          {t.preview.draftOnly}{" "}
          <Link href={`/admin/templates/${item.id}`} className="underline hover:text-white">
            {t.preview.draftOpen}
          </Link>
        </p>
      )}

      {pageUrl ? (
        <div
          className="mx-auto overflow-hidden rounded-xl"
          style={{ maxWidth: `min(100%, calc((${maxHeight}) * ${device.width / device.height}))` }}
        >
          <ScaledFrame key={`${device.key}-${version}`} src={pageUrl} width={device.width} height={device.height} interactive />
        </div>
      ) : coverUrl ? (
        item.coverType === "video" ? (
          <video src={coverUrl} controls autoPlay muted loop className="mx-auto w-full rounded-xl" />
        ) : (
          <img src={coverUrl} alt={item.title} className="mx-auto w-full rounded-xl" />
        )
      ) : hasPreview(item) ? null : (
        <p className="px-4 py-16 text-center text-sm text-white/50">{locked ? t.preview.noneLocked : t.preview.none}</p>
      )}
    </section>
  );
}
