import { ImageResponse } from "next/og";
import { type Target, toolName, TOOLS } from "@/lib/tool-names";

// 默认分享卡片 1200×630(没有封面的页面都用它);纯文字 + 渐变,不依赖外部素材
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "white",
          background: "radial-gradient(circle at 20% 10%, #3b4a6b 0%, #12141c 55%, #07080b 100%)",
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 2, opacity: 0.85 }}>designvault</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>Great design,</div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, color: "#c7d2fe" }}>
            rebuilt by AI in one click
          </div>
          <div style={{ marginTop: 28, fontSize: 30, opacity: 0.7 }}>
            Front-end templates with design prompts + React source
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, opacity: 0.6 }}>
          {(Object.keys(TOOLS) as Target[]).flatMap((target, i) => [
            i > 0 && <span key={`${target}-dot`}>·</span>,
            <span key={target}>{toolName(target, "en")}</span>,
          ])}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
