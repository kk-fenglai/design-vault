import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cp, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { fingerprint } from "../gate/fingerprint.mjs";
import { FIXTURE } from "./helpers.mjs";

const REPO = fileURLToPath(new URL("../../../../../", import.meta.url));
const exec = promisify(execFile);
const upload = (...args) => exec(process.execPath, ["scripts/upload-template.mjs", ...args], { cwd: REPO, env: { PATH: process.env.PATH } })
  .then((r) => ({ code: 0, out: r.stdout }), (e) => ({ code: e.code, out: `${e.stdout}${e.stderr}` }));

async function withInboxCopy(fn) {
  const name = `.gate-test-${process.pid}`;
  const dir = path.join(REPO, "template-inbox", name);
  await cp(FIXTURE, dir, { recursive: true });
  try { await fn(dir, name); } finally { await rm(dir, { recursive: true, force: true }); }
}

const report = async (fields) => {
  const file = path.join(await mkdtemp(path.join(os.tmpdir(), "gate-upload-")), "report.json");
  await writeFile(file, JSON.stringify(fields));
  return file;
};

test("upload refuses to run without a gate report", async () => {
  await withInboxCopy(async (dir) => {
    const r = await upload(dir);
    assert.notEqual(r.code, 0);
    assert.match(r.out, /没有质量关卡报告/);
  });
});

test("upload refuses a failed report and a report for other files", async () => {
  await withInboxCopy(async (dir, name) => {
    const fp = await fingerprint(dir);
    assert.match((await upload(dir, "--gate-report", await report({ pass: false, dir: name, ...fp, errors: ["x"] }))).out, /质量关卡没通过/);
    await writeFile(path.join(dir, "prompt.md"), "changed");
    const r = await upload(dir, "--gate-report", await report({ pass: true, dir: name, ...fp }));
    assert.match(r.out, /prompt\.md 改过/);
  });
});

test("a matching report gets past the gate (then stops at missing database env)", async () => {
  await withInboxCopy(async (dir, name) => {
    const r = await upload(dir, "--gate-report", await report({ pass: true, dir: name, track: "prompt", ...(await fingerprint(dir)) }));
    assert.match(r.out, /质量关卡通过:prompt 线\n/);
    const selfTest = { pass: true, checks: [{ id: 14, name: "menu-button", pass: true, skip: true, details: [] }] };
    assert.match((await upload(dir, "--gate-report", await report({ pass: true, dir: name, track: "prompt", selfTest, ...(await fingerprint(dir)) }))).out, /质量关卡通过:prompt 线,没跑 1 项\(14 menu-button\)/);
    assert.match(r.out, /缺少环境变量 DATABASE_URL|Cannot find package 'postgres'/);
  });
});

test("--publish records the first publish time, a draft does not", async () => {
  await withInboxCopy(async (dir) => {
    assert.match((await upload(dir, "--dry-run", "--publish")).out, /published,首次发布 \d{4}-\d\d-\d\dT/);
    assert.doesNotMatch((await upload(dir, "--dry-run")).out, /首次发布/);
  });
});

test("preview.zip with a secret file in it is refused by name", async () => {
  // shop/index.html + shop/.env.local
  const zip = Buffer.from("UEsDBBQAAAAAAAAAIVxBDEPHBgAAAAYAAAAPAAAAc2hvcC9pbmRleC5odG1sPGh0bWw+UEsDBBQAAAAAAAAAIVxhdi+1AwAAAAMAAAAPAAAAc2hvcC8uZW52LmxvY2FsQT0xUEsBAhQDFAAAAAAAAAAhXEEMQ8cGAAAABgAAAA8AAAAAAAAAAAAAAIABAAAAAHNob3AvaW5kZXguaHRtbFBLAQIUAxQAAAAAAAAAIVxhdi+1AwAAAAMAAAAPAAAAAAAAAAAAAACAATMAAABzaG9wLy5lbnYubG9jYWxQSwUGAAAAAAIAAgB6AAAAYwAAAAAA", "base64");
  await withInboxCopy(async (dir) => {
    await writeFile(path.join(dir, "preview.zip"), zip);
    const r = await upload(dir, "--dry-run");
    assert.notEqual(r.code, 0);
    assert.match(r.out, /可能含密钥的文件.*shop\/\.env\.local/);
  });
});
