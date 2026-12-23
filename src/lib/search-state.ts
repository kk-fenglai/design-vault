// 搜索框的状态:结果始终和发出它的那次请求绑在一起。纯函数,组件只负责发请求和画界面
import type { SearchHit, SearchResult } from "./types.ts";

/** all:不止前 8 个,全部要 */
export type SearchRequest = { query: string; all: boolean };
export type SearchFailure = "offline" | "server";

export type SearchState =
  /** previous:上一次的结果,只能变暗显示,不能当成这次的 */
  | { phase: "loading"; request: SearchRequest; previous?: SearchResult }
  | { phase: "ready"; request: SearchRequest; result: SearchResult }
  | { phase: "failed"; request: SearchRequest; reason: SearchFailure };

export type SearchAction =
  | { type: "typed"; text: string }
  | { type: "showAll" }
  | { type: "retry" }
  | { type: "loaded"; request: SearchRequest; result: SearchResult }
  | { type: "failed"; request: SearchRequest; reason: SearchFailure };

export const INITIAL_SEARCH: SearchState = { phase: "loading", request: { query: "", all: false } };

export const shownResult = (state: SearchState) => (state.phase === "ready" ? state.result : state.phase === "loading" ? state.previous : undefined);

export function searchReducer(state: SearchState, action: SearchAction): SearchState {
  const load = (request: SearchRequest): SearchState => ({ phase: "loading", request, previous: shownResult(state) });
  switch (action.type) {
    case "typed": {
      const query = action.text.trim();
      return query === state.request.query ? state : load({ query, all: false });
    }
    case "showAll":
      return load({ ...state.request, all: true });
    case "retry":
      return load({ ...state.request });
    // 每次请求都是新对象:不是当前这次的回应(慢的旧请求)一律丢掉
    case "loaded":
      return action.request === state.request ? { phase: "ready", request: action.request, result: action.result } : state;
    case "failed":
      return action.request === state.request ? { phase: "failed", request: action.request, reason: action.reason } : state;
  }
}

/** 发一次搜索;连不上和服务器出错分开说,都不当成「没有结果」 */
export async function runSearch(request: SearchRequest, signal: AbortSignal): Promise<SearchAction> {
  let res: Response;
  try {
    res = await fetch(`/api/search?q=${encodeURIComponent(request.query)}${request.all ? "&all=1" : ""}`, { signal });
  } catch {
    return { type: "failed", request, reason: "offline" };
  }
  try {
    if (res.ok) return { type: "loaded", request, result: await res.json() };
  } catch {}
  return { type: "failed", request, reason: "server" };
}

/** 按键该打开哪个模板:只有回车、当前输入的结果已经到了、是完全匹配(没有 nearMiss)、并且不是输入法在选字。Safari 选字的回车 isComposing 是 false,但 keyCode 是 229 */
export function hitToOpen(state: SearchState, text: string, key: { key: string; isComposing: boolean; keyCode: number }): SearchHit | undefined {
  if (key.key !== "Enter" || key.isComposing || key.keyCode === 229) return;
  if (state.phase !== "ready" || state.request.query !== text.trim() || state.result.nearMiss) return;
  return state.result.items[0];
}
