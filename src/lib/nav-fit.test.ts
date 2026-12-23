import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire, registerHooks } from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { brotliDecompressSync } from "node:zlib";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { compile } from "tailwindcss";
import ts from "typescript";
import type { Locale } from "./i18n.ts";

// 手机顶栏第二行的四个标签要放得下、文字不贴边框。不开浏览器:渲染真的顶栏,用 Tailwind 编译出它的样式,字宽从 Inter 字体文件里读
const SRC = new URL("../", import.meta.url);
const require = createRequire(import.meta.url);

const STUBS: Record<string, string> = {
  "next/link": `import { createElement } from "react"; export default ({ href, children, className }) => createElement("a", { href, className }, children);`,
  "next/navigation": `export const useRouter = () => ({}); export const usePathname = () => "/explore"; export const useSearchParams = () => new URLSearchParams();`,
  "@vercel/analytics": `export const track = () => {};`,
};
registerHooks({
  resolve(specifier, context, next) {
    if (STUBS[specifier]) return { url: `stub:${specifier}`, format: "module", shortCircuit: true };
    if (context.parentURL?.startsWith(SRC.href) && /^(@\/|\.)/.test(specifier) && !/\.ts$/.test(specifier)) {
      for (const ext of [".ts", ".tsx"]) {
        const url = specifier.startsWith("@/") ? new URL(specifier.slice(2) + ext, SRC) : new URL(specifier + ext, context.parentURL);
        if (existsSync(url)) return next(url.href, context);
      }
    }
    if (context.parentURL?.startsWith("stub:")) return next(specifier, { ...context, parentURL: import.meta.url });
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.startsWith("stub:")) return { format: "module", source: STUBS[url.slice(5)], shortCircuit: true };
    if (!url.startsWith(SRC.href)) return next(url, context);
    const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.ReactJSX } });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});

const { LocaleProvider } = await import(new URL("components/locale.tsx", SRC).href);
const { SiteShell } = await import(new URL("components/site-shell.tsx", SRC).href);

/** 手机导航的外层、自身和每个标签的类名与文字 */
function phoneNav(locale: Locale) {
  const html = renderToStaticMarkup(createElement(LocaleProvider, { locale }, createElement(SiteShell, { user: null })));
  const [, header, inner] = /<header class="([^"]*)">(.*?)<\/header>/s.exec(html)!;
  const [, nav, links] = [...inner.matchAll(/<nav class="([^"]*)">(.*?)<\/nav>/gs)].at(-1)!;
  const tabs = [...links.matchAll(/<a [^>]*class="([^"]*)"[^>]*>([^<]*)<\/a>/g)].map(([, cls, text]) => ({ cls, text }));
  return { header, nav, tabs };
}

/** Inter(字重 400)每个字符的宽度,单位 em。woff2 = 表目录 + 一整块 brotli */
function interAdvance() {
  const file = readFileSync(require.resolve("@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"));
  const KNOWN = ["cmap", "head", "hhea", "hmtx", "maxp", "name", "OS/2", "post", "cvt ", "fpgm", "glyf", "loca"];
  let pos = 48;
  const varint = () => {
    let value = 0;
    for (;;) {
      const byte = file[pos++];
      value = value * 128 + (byte & 127);
      if (byte < 128) return value;
    }
  };
  const at: Record<string, number> = {};
  let offset = 0;
  for (let i = file.readUInt16BE(12); i > 0; i--) {
    const flags = file[pos++];
    const tag = (flags & 63) === 63 ? file.toString("latin1", pos, (pos += 4)) : (KNOWN[flags & 63] ?? `#${flags & 63}`);
    const original = varint();
    const transformed = tag === "glyf" || tag === "loca" ? flags >> 6 !== 3 : flags >> 6 !== 0;
    assert.ok(!(tag === "hmtx" && transformed), "hmtx is stored as is");
    at[tag] = offset;
    offset += transformed ? varint() : original;
  }
  const font = brotliDecompressSync(file.subarray(pos, pos + file.readUInt32BE(20)));
  const u16 = (o: number) => font.readUInt16BE(o);
  const em = u16(at.head + 18);
  const metrics = u16(at.hhea + 34);
  const cmap = at.cmap + font.readUInt32BE(at.cmap + 8);
  assert.equal(u16(cmap), 4, "cmap format");
  const segments = u16(cmap + 6);
  return (char: string) => {
    const code = char.codePointAt(0)!;
    for (let end = cmap + 14; end < cmap + 14 + segments; end += 2) {
      if (u16(end) < code) continue;
      const start = end + segments + 2;
      const delta = start + segments;
      const range = delta + segments;
      if (u16(start) > code) break;
      const raw = u16(range) ? u16(range + u16(range) + 2 * (code - u16(start))) : code;
      const glyph = (raw + u16(delta)) & 0xffff;
      return u16(at.hmtx + 4 * Math.min(glyph, metrics - 1)) / em;
    }
    // Inter 里没有的只有汉字,由系统中文字体显示,一个字占 1em
    assert.match(char, /\p{Script=Han}/u);
    return 1;
  };
}

type Block = { head: string; body: string };
function blocks(css: string): { own: string; nested: Block[] } {
  const nested: Block[] = [];
  let own = "";
  for (let i = 0, from = 0; i < css.length; i++) {
    if (css[i] === ";") {
      own += css.slice(from, i + 1);
      from = i + 1;
    } else if (css[i] === "{") {
      const open = i;
      for (let depth = 1; depth; ) depth += { "{": 1, "}": -1 }[css[++i]] ?? 0;
      nested.push({ head: css.slice(from, open).trim(), body: css.slice(open + 1, i) });
      from = i + 1;
    }
  }
  return { own, nested };
}
const declarations = (css: string) => [...css.matchAll(/([\w-]+)\s*:\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()] as const);

/** 某个视口宽度下,一组类名最后得到的样式值 */
async function stylesheet(classes: string[]) {
  const css = (
    await compile(readFileSync(new URL("app/globals.css", SRC), "utf8"), {
      loadStylesheet: async (id) => ({ path: id, base: "", content: id === "tailwindcss" ? readFileSync(require.resolve("tailwindcss/index.css"), "utf8") : "" }),
    })
  )
    .build(classes)
    .replace(/\/\*.*?\*\//gs, "");
  const root: Record<string, string> = {};
  const px = (expr: string) => Number(new Function(`return ${expr.replaceAll("calc", "").replace(/([\d.]+)rem/g, "($1*16)").replaceAll("px", "")}`)());
  const matches = (query: string, width: number) => {
    const m = /^@media \(width (<|>=) ([\d.]+(?:px|rem))\)$/.exec(query);
    return Boolean(m) && (m![1] === "<" ? width < px(m![2]) : width >= px(m![2]));
  };
  const walk = (body: string, width: number, visit: (head: string, body: string) => void) => {
    for (const { head, body: inner } of blocks(body).nested) {
      if (head.startsWith("@layer") || matches(head, width)) walk(inner, width, visit);
      else visit(head, inner);
    }
  };
  walk(css, 0, (head, body) => head.startsWith(":root") && Object.assign(root, Object.fromEntries(declarations(blocks(body).own))));

  return (cls: string, width: number) => {
    const wanted = new Set(cls.split(" ").map((c) => `.${c}`));
    const found: Record<string, string> = {};
    walk(css, width, (head, body) => wanted.has(head.replaceAll("\\", "")) && Object.assign(found, Object.fromEntries(declarations(blocks(body).own))));
    const resolve = (value: string): string => {
      const next = value.replace(/var\((--[\w-]+)(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/, (_, name, fallback) => found[name] ?? root[name] ?? fallback);
      return next === value ? value : resolve(next);
    };
    return { raw: found, px: (name: string, otherwise = "0px") => px(resolve(found[name] ?? otherwise)) };
  };
}

const advance = interAdvance();

/** 每个标签的文字到左右边框的距离、字号和高度 */
async function measure(locale: Locale) {
  const { header, nav, tabs } = phoneNav(locale);
  const style = await stylesheet([header, nav, ...tabs.map((t) => t.cls)].join(" ").split(" "));
  return (width: number) => {
    const row = style(nav, width);
    assert.equal(row.raw.display, "flex");
    assert.notEqual(row.raw["flex-wrap"], "wrap");
    const room = width - 2 * style(header, width).px("inset-inline") - (tabs.length - 1) * row.px("gap");
    const boxes = tabs.map(({ cls, text }) => {
      const s = style(cls, width);
      const size = s.px("font-size");
      const line = s.px("line-height");
      assert.equal(s.raw.flex, "auto");
      // 字宽按字重 400、没有额外字距来读,改了这两样要先改这里的算法
      assert.equal(s.raw["font-weight"] ?? s.raw["letter-spacing"], undefined);
      const letters = [...text].reduce((sum, c) => sum + advance(c) * size, 0);
      return { text, size, letters, side: s.px("padding-inline"), height: (line < 4 ? line * size : line) + 2 * s.px("padding-block") };
    });
    // flex: auto:剩下的宽度平均分给每个标签,文字居中
    const spare = room - boxes.reduce((sum, b) => sum + b.letters + 2 * b.side, 0);
    return { spare, tabs: boxes.map((b) => ({ ...b, side: b.side + spare / boxes.length / 2 })) };
  };
}

test("the phone tabs stay on one line with at least 8px beside each label, from 320px up", async () => {
  for (const locale of ["zh", "en"] as const) {
    const at = await measure(locale);
    for (let width = 320; width < 640; width++) {
      const { spare, tabs } = at(width);
      assert.equal(tabs.length, 4);
      assert.ok(spare >= 0, `${locale} ${width}: the row overflows by ${-spare}px`);
      for (const { text, side, size, height } of tabs) {
        const label = `${locale} ${width} ${text}`;
        assert.ok(side >= 8, `${label}: ${side.toFixed(1)}px beside the label`);
        assert.ok(size >= 12, `${label}: ${size}px text`);
        assert.ok(height >= 32, `${label}: ${height}px tall`);
      }
    }
  }
});
