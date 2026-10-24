"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/site-config";

const GRADIENT = "bg-[radial-gradient(ellipse_at_top,#1e293b_0%,#020617_70%)]";

/** 手机、省流量模式、减少动态效果时不加载背景视频,只用渐变 */
function shouldSkipVideo() {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return (
    window.matchMedia("(max-width: 767px)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    Boolean(conn?.saveData)
  );
}

/**
 * 全屏视频背景;blurred 时叠一层虚化压暗的遮罩(淡入淡出),前台内容区和后台共用。
 * 先显示渐变(和可选的首帧图),页面空闲后才开始加载视频,能播放了再淡入,不和页面内容抢带宽。
 */
export function Backdrop({ blurred }: { blurred: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!siteConfig.backgroundVideo || shouldSkipVideo()) return;
    const start = () => setSrc(siteConfig.backgroundVideo);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 600);
    return () => clearTimeout(id);
  }, []);

  return (
    <>
      <div
        className={`fixed inset-0 z-[0] bg-cover bg-center ${GRADIENT}`}
        style={siteConfig.backgroundPoster ? { backgroundImage: `url(${siteConfig.backgroundPoster})` } : undefined}
      />
      {src && (
        <video
          ref={video}
          className={`fixed inset-0 z-[0] h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setReady(true)}
        />
      )}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-[1] bg-black/50 backdrop-blur-2xl transition-opacity duration-700 ${
          blurred ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
