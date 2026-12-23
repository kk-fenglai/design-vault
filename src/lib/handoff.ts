import { categoryLabel, itemText, type Locale, messages } from "./i18n.ts";
import { codeWithLicense, licenseMarkdown } from "./license.ts";
import { isFreeItem } from "./site-config.ts";
import { type Target, toolName } from "./tool-names.ts";
import { fileUrl, type Scope, type VaultItem } from "./types.ts";

interface TargetInfo {
  /** 构建包开头的任务说明,按各工具的长处定制 */
  instruction: (item: VaultItem) => Record<Locale, string>;
  /** 能预填就返回带内容的地址,否则返回首页(此时靠剪贴板粘贴) */
  url: (text: string) => string;
  /** 预填地址的长度上限,超过则只打开首页 */
  maxUrl: number;
  home: string;
}

const FALLBACK_NAME: Record<Scope, string> = { section: "Section", site: "Page", inner: "Screen" };

function componentName(item: VaultItem) {
  const ascii = item.title.replace(/[^a-zA-Z0-9]+/g, " ").trim();
  const base = ascii
    ? ascii.split(/\s+/).map((w) => w[0].toUpperCase() + w.slice(1)).join("")
    : FALLBACK_NAME[item.scope];
  return /^[A-Z]/.test(base) ? base : `T${base}`;
}

// claude/chatgpt 的 ?q= 不是官方文档参数,可能失效;所以按钮总会先复制构建包
export const TARGETS: Record<Target, TargetInfo> = {
  claude: {
    instruction: () => ({
      zh: "请严格按照下面的设计提示词,用 React + Tailwind CSS 实现这个界面,并放在一个可直接预览的 Artifact 里。参考源码可以直接使用或改写。",
      en: "Build this UI with React + Tailwind CSS, following the design prompt below exactly, and put it in an Artifact I can preview directly. Feel free to use or adapt the reference source.",
    }),
    url: (t) => `https://claude.ai/new?q=${encodeURIComponent(t)}`,
    maxUrl: 7000,
    home: "https://claude.ai/new",
  },
  cursor: {
    instruction: (item) => ({
      zh: `请在当前项目中新建组件 \`components/${componentName(item)}.tsx\`(React + Tailwind CSS),严格按照下面的设计提示词实现,然后把它接入合适的页面。项目缺少依赖时先安装。`,
      en: `Create a new component \`components/${componentName(item)}.tsx\` (React + Tailwind CSS) in the current project, following the design prompt below exactly, then wire it into a suitable page. Install any missing dependencies first.`,
    }),
    url: (t) => `https://cursor.com/link/prompt?text=${encodeURIComponent(t)}`,
    maxUrl: 8000,
    home: "https://cursor.com",
  },
  chatgpt: {
    instruction: () => ({
      zh: "请严格按照下面的设计提示词,用 React + Tailwind CSS 输出完整、可直接运行的代码,不要省略任何部分。",
      en: "Following the design prompt below exactly, output complete, ready-to-run React + Tailwind CSS code. Don't leave anything out.",
    }),
    url: (t) => `https://chatgpt.com/?q=${encodeURIComponent(t)}`,
    maxUrl: 7000,
    home: "https://chatgpt.com",
  },
  deepseek: {
    instruction: () => ({
      zh: "请严格按照下面的设计提示词,输出一个完整的单文件 HTML(通过 CDN 引入 Tailwind CSS),保存后用浏览器直接打开就能看到效果。参考源码是 React 写法,请改写成原生 HTML/JS。",
      en: "Following the design prompt below exactly, output one complete single-file HTML page (Tailwind CSS via CDN) that works when saved and opened in a browser. The reference source is React; rewrite it as plain HTML/JS.",
    }),
    url: () => "https://chat.deepseek.com",
    maxUrl: 0,
    home: "https://chat.deepseek.com",
  },
};

// 构建包里的固定文字;提示词和源码原样附上,不翻译
const PACKAGE_TEXT = {
  zh: {
    heading: (title: string, scope: string, category: string) => `# 任务:构建「${title}」(${scope} · ${category})`,
    generic: "请严格按照下面的设计提示词实现这个界面。",
    model: (url: string, free: boolean, name?: string) =>
      `## 3D 模型\n\n这个模板用到一个 3D 模型(${name ?? "模型文件"}):${url}\n\n` +
      (free
        ? "这个地址不用登录,可以直接下载后放进项目。"
        : "这个地址要登录并解锁后才能下载,AI 工具直接请求会被拒绝。文件由用户自己在浏览器里下载,再放进项目;项目里还没有时,请先向用户要。") +
      "用 three.js 的 GLTFLoader(或对应格式的加载器)加载,不要用几何体代替。",
    prompt: "## 设计提示词",
    source: "## 参考源码",
  },
  en: {
    heading: (title: string, scope: string, category: string) => `# Task: build "${title}" (${scope} · ${category})`,
    generic: "Build this UI following the design prompt below exactly.",
    model: (url: string, free: boolean, name?: string) =>
      `## 3D model\n\nThis template uses a 3D model (${name ?? "model file"}): ${url}\n\n` +
      (free
        ? "This address needs no sign-in. Download the file into the project. "
        : "This address only works when signed in and unlocked, so a request from an AI tool is refused. The user downloads the file in their own browser and adds it to the project. If it isn't there yet, ask the user for it first. ") +
      "Load it with three.js GLTFLoader (or the loader for its format). Don't replace it with primitive geometry.",
    prompt: "## Design prompt",
    source: "## Reference source",
  },
};

/** 组装交给 AI 的构建包(Markdown) */
export function buildPackage(item: VaultItem, target?: Target, locale: Locale = "zh") {
  const text = PACKAGE_TEXT[locale];
  const parts = [
    text.heading(itemText(item, locale).title, messages[locale].scope[item.scope], categoryLabel(item.category, locale)),
    target ? TARGETS[target].instruction(item)[locale] : text.generic,
  ];
  const description = itemText(item, locale).description;
  if (description) parts.push(`> ${description}`);
  // 许可例外(仅限个人学习使用等)放在最前面,预填地址被截断时也能保留
  const license = licenseMarkdown(item.id, locale);
  if (license) parts.push(license);
  if (item.model) {
    // 放在长提示词前面,预填地址被截断时也能保留
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    parts.push(text.model(`${origin}${fileUrl(item.id, item.model)}`, isFreeItem(item.id), item.modelName));
  }
  if (item.prompt) parts.push(`${text.prompt}\n\n${item.prompt}`);
  if (item.source) {
    parts.push(`${text.source}\n\n\`\`\`${item.source.lang}\n${codeWithLicense(item.id, item.source.code, item.source.lang)}\n\`\`\``);
  }
  return parts.join("\n\n");
}

/** 返回要打开的地址,以及是否已经把内容预填进去 */
export function handoffUrl(item: VaultItem, target: Target, locale: Locale = "zh") {
  const info = TARGETS[target];
  const text = buildPackage(item, target, locale);
  const url = info.url(text);
  const prefilled = info.maxUrl > 0 && url.length <= info.maxUrl;
  return { text, url: prefilled ? url : info.home, prefilled };
}

/** 模型要登录并解锁才能下载,AI 工具拿不到,得由用户自己下载;免费样板的模型谁都能下载,不用提醒 */
export function modelNote(item: Pick<VaultItem, "id" | "model">, locale: Locale) {
  return item.model && !isFreeItem(item.id) ? messages[locale].handoff.confirm.model : null;
}

/** 打开目标工具之前要告诉用户的话:怎么把内容放进去、要不要账号 */
export function handoffNotes(target: Target, prefilled: boolean, locale: Locale) {
  const t = messages[locale].handoff.confirm;
  const name = toolName(target, locale);
  const next =
    target === "cursor"
      ? prefilled ? t.cursorPrefilled : t.cursorPaste
      : prefilled ? t.prefilled(name) : t.paste(name);
  return { next, account: t.account[target] };
}
