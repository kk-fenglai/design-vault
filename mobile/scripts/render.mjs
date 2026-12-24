// Lets node --test load the app's own components: TypeScript and JSX are compiled on the fly, react-native is react-native-web, and native modules are empty.
// Import this first, then load components with load(). Nothing here opens a browser.
import { createRequire, registerHooks } from 'node:module';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const src = new URL('../src/', import.meta.url).href;
const site = new URL('../../src/lib/', import.meta.url).href;
const EMPTY = 'app-test:empty';
const find = (base) => ['', '.ts', '.tsx'].map((end) => base + end).find((url) => /\.tsx?$/.test(url) && fs.existsSync(fileURLToPath(url)));

registerHooks({
  resolve(name, context, next) {
    if (name === 'react-native') return next('react-native-web', context);
    if (/^(expo|react-native)-/.test(name) && !name.startsWith('react-native-web')) return { url: EMPTY, format: 'commonjs', shortCircuit: true };
    const base = name.startsWith('@/') ? src + name.slice(2) : name.startsWith('@site/') ? site + name.slice(6) : /^\.\.?\//.test(name) && context.parentURL?.startsWith(src) ? new URL(name, context.parentURL).href : null;
    const url = base && find(base);
    return url ? { url, shortCircuit: true } : next(name, context);
  },
  load(url, context, next) {
    if (url === EMPTY) return { format: 'commonjs', shortCircuit: true, source: 'const nothing = () => null; module.exports = new Proxy({}, { get: (set, key) => (key in set ? set[key] : key === "__esModule" ? true : key === "useSafeAreaInsets" ? () => ({ top: 0, bottom: 0, left: 0, right: 0 }) : key === "getLocales" ? () => [] : nothing) });' };
    if (!url.startsWith(src) && !url.startsWith(site)) return next(url, context);
    const { outputText } = ts.transpileModule(fs.readFileSync(fileURLToPath(url), 'utf8'), { fileName: fileURLToPath(url), compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } });
    return { format: 'commonjs', shortCircuit: true, source: outputText };
  },
});

const require = createRequire(import.meta.url);
/** load('components/form') gives that module, load('../x.js') a file next to src; other names are packages, the same copies the components get. */
export const load = (name) => require(name.startsWith('../') ? fileURLToPath(new URL(name, src)) : find(src + name) ? fileURLToPath(find(src + name)) : name);
