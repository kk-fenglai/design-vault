import { execFile } from "node:child_process";
import { copyFile, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { build } from "esbuild";
import { launch } from "./browser.mjs";

const NODE_MODULES = fileURLToPath(new URL("../node_modules", import.meta.url));
const TSC = path.join(NODE_MODULES, "typescript/bin/tsc");
const run = promisify(execFile);

const TSCONFIG = {
  compilerOptions: {
    strict: true, noEmit: true, jsx: "react-jsx", target: "ES2022", module: "ESNext", moduleResolution: "Bundler",
    lib: ["DOM", "DOM.Iterable", "ES2022"], skipLibCheck: true, isolatedModules: true, esModuleInterop: true,
  },
  files: ["App.tsx", "entry.tsx"],
};
const ENTRY = `import { createRoot } from "react-dom/client";
import App from "./App";
createRoot(document.getElementById("root")!).render(<App />);
`;

const result = (details) => ({ id: 9, name: "app-source", pass: details.length === 0, details: details.slice(0, 30) });

async function renderErrors(load) {
  const browser = await launch();
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on("console", (m) => m.type() === "error" && errors.push(`console: ${m.text().slice(0, 200)}`));
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message.slice(0, 200)}`));
    await load(page);
    await page.waitForTimeout(1500);
    if (!(await page.evaluate(() => document.body.innerText.trim().length > 0))) errors.push("渲染后页面上没有任何文字");
  } finally {
    await browser.close();
  }
  return errors;
}

export async function appCheck(dir) {
  const meta = JSON.parse(await readFile(path.join(dir, "meta.json"), "utf8"));
  if ((meta.sourceLang ?? "tsx") === "html") {
    const errors = await renderErrors((page) => page.goto(pathToFileURL(path.join(dir, "App.html")).href, { waitUntil: "load", timeout: 60_000 }));
    return result(errors.map((e) => `App.html ${e}`));
  }
  const tmp = await mkdtemp(path.join(os.tmpdir(), "gate-app-"));
  try {
    await copyFile(path.join(dir, "App.tsx"), path.join(tmp, "App.tsx"));
    await writeFile(path.join(tmp, "entry.tsx"), ENTRY);
    await writeFile(path.join(tmp, "tsconfig.json"), JSON.stringify(TSCONFIG));
    await symlink(NODE_MODULES, path.join(tmp, "node_modules"), "dir");
    const tsc = await run(process.execPath, [TSC, "-p", tmp], { maxBuffer: 1 << 24 }).then(() => "", (e) => e.stdout || e.message);
    if (tsc) return result(tsc.split("\n").filter(Boolean).map((l) => `tsc --strict: ${l.replace(`${tmp}/`, "")}`));
    const bundle = await build({
      entryPoints: [path.join(tmp, "entry.tsx")], bundle: true, write: false, format: "iife", jsx: "automatic",
      define: { "process.env.NODE_ENV": '"production"' }, logLevel: "silent",
    }).catch((e) => ({ error: e.message }));
    if (bundle.error) return result([`esbuild: ${bundle.error.slice(0, 400)}`]);
    const js = bundle.outputFiles[0].text;
    const errors = await renderErrors(async (page) => {
      await page.setContent('<!doctype html><html lang="en"><body><div id="root"></div></body></html>');
      await page.addScriptTag({ content: js });
    });
    return result(errors.map((e) => `App.tsx 渲染 ${e}`));
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
}
