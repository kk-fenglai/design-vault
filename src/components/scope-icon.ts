import { AppWindow, LayoutTemplate, type LucideIcon, PanelsTopLeft } from "lucide-react";
import type { Scope } from "@/lib/types";

/** 每种模板类型的图标,/explore 入口卡片和后台概览共用 */
export const SCOPE_ICON: Record<Scope, LucideIcon> = {
  section: PanelsTopLeft,
  site: LayoutTemplate,
  inner: AppWindow,
};
