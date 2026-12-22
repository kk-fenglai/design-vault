import assert from "node:assert/strict";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import test, { after, before, mock } from "node:test";
import { deleteKeys, headObject, readRange } from "./blob.ts";
import { storageFailure } from "./storage-error.ts";

// 假的 S3:按对象键决定返回什么状态,连的是真的 S3 SDK
const server = createServer((req, res) => {
  const url = req.url ?? "";
  if (url.includes("missing")) return res.writeHead(404).end();
  if (url.includes("denied")) return res.writeHead(403).end();
  if (url.includes("broken")) return res.writeHead(400).end();
  if (req.method === "POST") {
    res.setHeader("content-type", "application/xml");
    return res.end(`<DeleteResult><Error><Key>items/a/x</Key><Code>InternalError</Code><Message>no</Message></Error></DeleteResult>`);
  }
  const [, start, end] = /bytes=(\d+)-(\d+)/.exec(req.headers.range ?? "") ?? [];
  if (start) return res.writeHead(206).end("0123456789".slice(Number(start), Number(end) + 1));
  res.writeHead(200, { "content-length": "10", etag: '"e"' }).end();
});

before(async () => {
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  Object.assign(process.env, { S3_ENDPOINT: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, S3_BUCKET: "b", S3_REGION: "auto", S3_ACCESS_KEY_ID: "k", S3_SECRET_ACCESS_KEY: "s" });
});
after(() => server.close());

const failureOf = (key: string) => headObject(key).then(() => assert.fail("should throw"), (err) => err);

test("only a real 404 counts as a missing object", async () => {
  assert.equal((await headObject("items/a/ok"))?.size, 10);
  assert.equal(await headObject("items/a/missing"), null);
  await assert.rejects(headObject("items/a/denied"));
  await assert.rejects(headObject("items/a/broken"));
});

test("deleteKeys fails when storage reports a per-object error inside a 200", async () => {
  await assert.rejects(deleteKeys(["items/a/x"]), /1 failed/);
});

test("readRange returns [start, end)", async () => {
  assert.equal(new TextDecoder().decode(await readRange("items/a/ok", 2, 5)), "234");
});

test("a storage failure is an uncached 503, logged without the error object", async () => {
  const log = mock.method(console, "error", () => {});
  const err = Object.assign(await failureOf("items/a/denied"), { StringToSign: "SECRET-SIGNATURE" });
  const res = storageFailure(err, "items/a/index.html");
  assert.deepEqual([res.status, res.headers.get("cache-control")], [503, "no-store"]);
  const line = log.mock.calls[0].arguments.map(String).join(" ");
  assert.match(line, /items\/a\/index\.html.*403/);
  assert.doesNotMatch(line, /SECRET-SIGNATURE/);
  assert.ok(log.mock.calls[0].arguments.every((a) => typeof a !== "object"));
  log.mock.restore();
});

test("an object that vanished between head and get is still a 404", () => {
  assert.equal(storageFailure({ name: "NoSuchKey", $metadata: { httpStatusCode: 404 } }, "k").status, 404);
});
