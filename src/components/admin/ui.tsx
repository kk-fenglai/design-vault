"use client";

import { LOCALE_COOKIE, messages, resolveLocale } from "@/lib/i18n";
import { fileUrl, type Status, type VaultItem } from "@/lib/types";
import { KIND_ICON } from "../item-card";
import { useT } from "../locale";

// 后台共用的小组件和样式

const fieldBase =
  "rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-white/30";

export const field = `w-full ${fieldBase}`;

/** 不占满整行的输入框 / 下拉框(筛选栏、行内的语言选择);Tailwind 里 w-full 和 w-auto 谁生效取决于生成顺序,所以单独给一个不带宽度的版本 */
export const compactField = fieldBase;

export const ghostButton =
  "flex h-10 items-center justify-center gap-1.5 rounded-full border border-white/10 px-4 text-sm text-white/85 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50";

export const primaryButton =
  "apple-glass flex h-10 items-center justify-center gap-1.5 rounded-full px-5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-50";

export function Panel({
  title,
  description,
  actions,
  className = "",
  children,
}: {
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={`liquid-glass glass-dark rounded-3xl p-5 sm:p-6 ${className}`}>
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="text-sm font-medium uppercase tracking-wider text-white">{title}</h2>}
            {description && <p className="mt-1 text-xs text-white/55">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="inline-flex flex-wrap rounded-full border border-white/10 p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
            value === o.value ? "bg-white/15 text-white" : "text-white/60 hover:text-white"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: React.ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-white/65">{description}</p>}
      </div>
      {actions}
    </header>
  );
}

export function Label({ children, hint, inline = false }: { children: React.ReactNode; hint?: string; inline?: boolean }) {
  const text = <span className="shrink-0 whitespace-nowrap text-xs font-medium uppercase tracking-wider text-white/70">{children}</span>;
  // inline:放在一行里和别的控件并排,不自带下边距
  if (inline) return text;
  return (
    <div className="mb-1.5 flex items-baseline justify-between gap-2">
      {text}
      {hint && <span className="text-xs text-white/40">{hint}</span>}
    </div>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  const { t } = useT();
  return status === "published" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs text-emerald-300">
      <span className="size-1.5 rounded-full bg-emerald-400" /> {t.admin.status.published}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-xs text-amber-300">
      <span className="size-1.5 rounded-full bg-amber-400" /> {t.admin.status.draft}
    </span>
  );
}

/** 列表里的小缩略图:有封面用封面,否则显示类型图标 */
export function Thumb({
  item,
  className = "size-12",
}: {
  item: Pick<VaultItem, "id" | "cover" | "coverType" | "kind">;
  className?: string;
}) {
  const Icon = KIND_ICON[item.kind];
  return (
    <div className={`relative shrink-0 overflow-hidden rounded-lg bg-white/10 ${className}`}>
      {item.cover ? (
        item.coverType === "video" ? (
          <video src={fileUrl(item.id, item.cover)} muted playsInline preload="metadata" className="size-full object-cover" />
        ) : (
          <img src={fileUrl(item.id, item.cover)} alt="" loading="lazy" className="size-full object-cover" />
        )
      ) : (
        <div className="flex size-full items-center justify-center">
          <Icon className="size-4 text-white/60" />
        </div>
      )}
    </div>
  );
}

export function ProgressBar({ ratio }: { ratio: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
      <div className="h-full rounded-full bg-white transition-[width] duration-200" style={{ width: `${Math.round(ratio * 100)}%` }} />
    </div>
  );
}

/** 普通函数里用不了 useT(),直接按 cookie 取当前语言的后台文案 */
function adminText() {
  const value = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`))?.[1];
  return messages[resolveLocale(value)].admin;
}

/** 用 XHR 上传表单以拿到进度;返回解析后的 JSON,失败抛出服务端给的错误信息 */
export function postForm<T>(url: string, form: FormData, onProgress?: (ratio: number) => void, method = "POST") {
  return new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(method, url);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(e.loaded / e.total);
    xhr.onload = () => {
      let data: { error?: string } = {};
      try {
        data = JSON.parse(xhr.responseText);
      } catch {}
      if (xhr.status >= 200 && xhr.status < 300) resolve(data as T);
      else reject(new Error(data.error ?? adminText().uploadFailedStatus(xhr.status)));
    };
    xhr.onerror = () => reject(new Error(adminText().networkError));
    xhr.send(form);
  });
}

/** JSON 请求,失败抛出服务端给的错误信息 */
export async function requestJson<T>(url: string, method: string, body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? adminText().requestFailed(res.status));
  return data as T;
}
