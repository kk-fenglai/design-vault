"use client";

import { createContext, useContext } from "react";
import { canAccess, type Viewer } from "@/lib/item-access";

/** 当前访客,前台布局查一次后传下来;null 是没登录 */
export type SiteUser = Viewer & { isAdmin: boolean };

const ViewerContext = createContext<SiteUser | null>(null);

export const ViewerProvider = ViewerContext.Provider;

/** 子页面拿到站长状态 */
export const useAdmin = () => ({ isAdmin: Boolean(useContext(ViewerContext)?.isAdmin) });

/** 列表里的每张卡片用它判断锁不锁,不用逐张查库 */
export const useCanAccess = (itemId: string) => canAccess(useContext(ViewerContext), itemId);
