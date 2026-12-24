import { transform } from "esbuild";
import { KNOWN_CSS_TEXT } from "./copied-css-known.mjs";

const lineAt = (text, index) => text.slice(0, index).split("\n").length;

/** The styles a visitor copies out of App.tsx: the comment titled index.css, and the string behind <style>{name}</style>. `css` is empty when it could not be read. */
function copiedStyles(source) {
  const styles = [];
  for (const m of source.matchAll(/^\/\*[\s\S]*?\*\//gm)) {
    const title = m[0].match(/^(?:\/\*)?[ \t]*index\.css[ \t]*\n/m);
    if (!title) continue;
    const start = title.index + title[0].length;
    styles.push({ from: "index.css", css: m[0].slice(start, -2), line: lineAt(source, m.index + start) });
  }
  for (const [, name] of source.matchAll(/<style>\{(\w+)\}<\/style>/g)) {
    const m = source.match(new RegExp(`\\bconst ${name} = \`([^\`]*)\``));
    styles.push({ from: "<style>", css: m && !m[1].includes("${") ? m[1] : "", line: lineAt(source, m?.index ?? 0) });
  }
  return styles;
}

/** { from, findings: [{ kind, line, text }] }; `from` says where styles were found. `name` is the full folder name of the template. */
export async function copiedCss(source, name) {
  const known = KNOWN_CSS_TEXT.includes(name);
  const styles = copiedStyles(source);
  const findings = [];
  const add = (kind, line, text) => { if (!findings.some((f) => f.line === line)) findings.push({ kind, line, text: String(text).trim().slice(0, 60) }); };
  const parse = (text, loader) => transform(text, { loader, logLevel: "silent" }).then((r) => ({ warnings: r.warnings }), (e) => ({ errors: e.errors, warnings: [] }));
  if (!styles.length) add("css-missing", 1, "");
  for (const { css, line } of styles) {
    if (!css.trim()) {
      add("css-missing", line, "");
      continue;
    }
    const at = (inner) => line + inner - 1;
    const open = [...css.matchAll(/\/\*[\s\S]*?(?:\*\/|$)/g)].find((c) => !c[0].endsWith("*/") || /\s\/\*/.test(c[0]));
    if (open) {
      add("css-cut", at(lineAt(css, open.index)), open[0].split("\n")[0]);
      continue;
    }
    const { errors = [], warnings } = await parse(css, "css");
    for (const e of errors) add("css-cut", at(e.location.line), e.location.lineText);
    for (const w of warnings) add(known ? "css-text-known" : "css-text", at(w.location.line), w.location.lineText);
  }
  // A real end mark inside the styles closes the big comment early and leaves the rest as broken code.
  const broken = findings.some((f) => f.kind === "css-cut") ? null : (await parse(source, "tsx")).errors?.[0];
  if (broken) add("css-cut", broken.location?.line ?? 1, broken.location?.lineText ?? broken.text);
  if (known && !findings.length) add("css-known-fixed", 1, "");
  return { from: [...new Set(styles.map((s) => s.from))], findings };
}
