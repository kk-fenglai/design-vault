import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import test from "node:test";
import { fetchText } from "./fetch-text.ts";

test("an error body is never returned as text, and a retry can succeed", async () => {
  let status = 503;
  const server = createServer((_req, res) => res.writeHead(status).end(status === 200 ? "<html>" : "Not found"));
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/`;
  assert.deepEqual(await fetchText(url), { status: "failed" });
  status = 404;
  assert.deepEqual(await fetchText(url), { status: "missing" });
  status = 200;
  assert.deepEqual(await fetchText(url), { status: "ok", text: "<html>" });
  server.closeAllConnections();
  await new Promise((r) => server.close(r));
  assert.deepEqual(await fetchText(url), { status: "failed" });
});
