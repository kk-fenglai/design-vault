"use client";

import { useEffect, useRef, useState } from "react";
import { fileUrl, type ItemSummary } from "@/lib/types";
import { useT } from "./locale";

/** 把一个固定尺寸的页面(如 1440×900)等比缩放塞进容器宽度 */
export function ScaledFrame({
  src,
  srcDoc,
  width = 1440,
  height = 900,
  interactive = false,
}: {
  src?: string;
  /** 直接渲染一段 HTML(后台上传前的本地预览) */
  srcDoc?: string;
  width?: number;
  height?: number;
  interactive?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const { t } = useT();

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div
      ref={box}
      className="relative w-full overflow-hidden bg-white"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {!loaded && <Shimmer />}
      {scale > 0 && (
        <iframe
          src={src}
          srcDoc={srcDoc}
          title={t.preview.frameTitle}
          loading="lazy"
          sandbox="allow-scripts allow-forms allow-popups allow-modals allow-pointer-lock"
          tabIndex={interactive ? 0 : -1}
          onLoad={() => setLoaded(true)}
          className={`absolute left-0 top-0 border-0 ${interactive ? "" : "pointer-events-none"}`}
          style={zoomScalesFrames() ? { width, height, zoom: scale } : { width, height, transform: `scale(${scale})`, transformOrigin: "0 0" }}
        />
      )}
    </div>
  );
}

/**
 * 缩放 iframe 用 zoom 还是 transform: scale:
 * - Chromium 用 zoom:transform 缩放的 iframe 里 backdrop-filter 元素一单独成层,Chrome 会按未缩放尺寸画模糊区域
 * - 其他内核(iPhone 上所有浏览器都是 WebKit,还有 Firefox)用 transform:WebKit 对 iframe 的 zoom 会把内容再缩一次,
 *   页面只画在预览框左上角一小块,右边全是空白
 */
function zoomScalesFrames() {
  const brands = (navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } }).userAgentData?.brands;
  return Boolean(brands?.some((b) => b.brand === "Chromium"));
}

export function Shimmer() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-secondary">
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}

function CoverMedia({ item, playing }: { item: ItemSummary; playing: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const src = fileUrl(item.id, item.cover!);

  // 媒体可能在水合前就已加载完,onLoad 不会再触发
  useEffect(() => {
    if (image.current?.complete || (video.current?.readyState ?? 0) >= 2) setLoaded(true);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (playing) v.play().catch(() => {});
    else v.pause();
  }, [playing]);

  return (
    // 卡片统一 16:10,封面不论原始尺寸都裁满这个框,网格里每张一样大
    <div className="relative aspect-[16/10] overflow-hidden">
      {!loaded && <Shimmer />}
      {item.coverType === "video" ? (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setLoaded(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <img
          ref={image}
          src={src}
          alt=""
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

function TextPreview({ item }: { item: ItemSummary }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[#1b1b1b] px-5 pb-5 pt-12">
      <span className="mb-3 inline-block rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        {item.hasPrompt ? "prompt" : "source"}
      </span>
      <pre className="whitespace-pre-wrap break-words font-mono text-[12.5px] leading-relaxed text-foreground/80">
        {item.excerpt}
      </pre>
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1b1b1b] to-transparent" />
    </div>
  );
}

/** 卡片里的预览:有封面用封面,否则 HTML 缩放 iframe,否则文本片段 */
export function ItemPreview({ item, playing = false }: { item: ItemSummary; playing?: boolean }) {
  if (item.cover) return <CoverMedia item={item} playing={playing} />;
  if (item.entry) return <ScaledFrame src={fileUrl(item.id, item.entry)} />;
  return <TextPreview item={item} />;
}
