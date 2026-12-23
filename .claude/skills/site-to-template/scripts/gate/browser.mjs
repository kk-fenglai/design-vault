import { createServer } from "node:http";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { unzipSync } from "fflate";
import { pickEntry, SKIP_ZIP_ENTRY } from "../../../../../src/lib/zip-entry.ts";
import { mimeOf } from "../../../../../src/lib/mime.ts";
export { launch } from "./launch.mjs";

// Serves the package the way the site does: preview.zip unpacked at the root (entry picked like the upload), else preview.html.
// A folder with neither (files copied from the live site) is served as it is.
export async function servePackage(dir, extra = {}) {
  const files = new Map(Object.entries(extra));
  let entry;
  const zip = await readFile(path.join(dir, "preview.zip")).catch(() => null);
  if (zip) {
    for (const [name, body] of Object.entries(unzipSync(new Uint8Array(zip)))) if (!SKIP_ZIP_ENTRY.test(name)) files.set(name, Buffer.from(body));
    entry = pickEntry([...files.keys()]);
  } else if (existsSync(path.join(dir, "preview.html"))) {
    files.set("index.html", await readFile(path.join(dir, "preview.html")));
    entry = "index.html";
  } else {
    for (const e of await readdir(dir, { recursive: true, withFileTypes: true })) {
      if (e.isFile()) files.set(path.relative(dir, path.join(e.parentPath, e.name)).split(path.sep).join("/"), await readFile(path.join(e.parentPath, e.name)));
    }
    entry = pickEntry([...files.keys()]);
    if (!entry) throw new Error("目录里没有可以打开的网页");
  }
  const server = createServer((req, res) => {
    const name = decodeURIComponent(new URL(req.url, "http://x").pathname.slice(1)) || entry;
    const body = files.get(name);
    if (!body && name === "favicon.ico") return res.writeHead(204).end();
    if (!body) return res.writeHead(404).end();
    res.writeHead(200, { "content-type": mimeOf(name) }).end(body);
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  return { origin, url: `${origin}/${entry}`, close: () => new Promise((r) => server.close(r)) };
}
