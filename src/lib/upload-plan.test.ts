import assert from "node:assert/strict";
import test from "node:test";
import { strToU8, zipSync } from "fflate";
import { checkPlan, checkZip, PlanError, planUploads, unusedUploads, type UploadPlan } from "./upload-plan.ts";
import type { ReadRange } from "./zip-directory.ts";

const site = (...paths: string[]) => ({ preview: { name: "shop.zip", size: 10 }, siteFiles: paths.map((path) => ({ path, size: 1 })) });
const rejects = (key: string, param?: string) => (err: unknown) => err instanceof PlanError && err.key === key && (param === undefined || err.param === param);

test("planUploads refuses a site that contains secrets and names every one", () => {
  assert.throws(() => planUploads(site("shop/index.html", "shop/.env.local", "shop/certs/a.PEM")), rejects("sensitiveFiles", "shop/.env.local, shop/certs/a.PEM"));
});

test("a long list is cut at 20 names with the number left out", () => {
  const paths = Array.from({ length: 23 }, (_, i) => `${i}.pem`);
  assert.throws(() => planUploads(site("index.html", ...paths)), (err) => err instanceof PlanError && err.param.endsWith("19.pem … (+3)"));
});

test("checkPlan accepts what planUploads made and refuses a secret slipped in afterwards", () => {
  const plan = planUploads(site("index.html", "img/secret-garden.jpg"));
  checkPlan(plan);
  const dir = plan.entry!.split("/")[0];
  const tampered: UploadPlan = { ...plan, files: [...plan.files, { role: "site", path: `${dir}/.env`, size: 1, contentType: "text/plain" }] };
  assert.throws(() => checkPlan(tampered), rejects("sensitiveFiles", `${dir}/.env`));
});

const reader = (bytes: Uint8Array) => {
  let total = 0;
  const read: ReadRange = async (start, end) => {
    total += end - start;
    return bytes.slice(start, end);
  };
  return { read, bytesRead: () => total };
};

test("checkZip finds secrets in the zip itself, including ones the unzip step skips", async () => {
  const zip = zipSync({ "shop/index.html": strToU8("<html>"), "shop/.env.local": strToU8("A=1"), "__MACOSX/id_rsa": strToU8("x") });
  await assert.rejects(checkZip(zip.length, reader(zip).read), rejects("sensitiveFiles", "shop/.env.local, __MACOSX/id_rsa"));
});

test("checkZip passes a clean zip and reads only its tail", async () => {
  const zip = zipSync({ "index.html": strToU8("<html>"), "big.bin": new Uint8Array(3_000_000) }, { level: 0 });
  const r = reader(zip);
  await checkZip(zip.length, r.read);
  assert.ok(r.bytesRead() < 70_000, `read ${r.bytesRead()} bytes`);
});

test("checkZip refuses a file that is not a zip or is cut short", async () => {
  const zip = zipSync({ "index.html": strToU8("<html>") });
  for (const bytes of [new Uint8Array(0), new Uint8Array(500), zip.slice(0, -10), zip.slice(20)]) {
    await assert.rejects(checkZip(bytes.length, reader(bytes).read), rejects("zipUnreadable"));
  }
});

test("a storage error while reading is not reported as a bad zip", async () => {
  const boom = new Error("storage down");
  await assert.rejects(checkZip(1000, async () => { throw boom; }), boom);
});

test("only this upload's unused files may be cleaned after a failed replace", () => {
  const live = { entry: "site-old1/index.html", file: "source-old1.zip", cover: "cover-old1.webp", model: "model-old1.glb" };
  const fresh = ["site-new1/index.html", "site-new1/css/a.css", "source-new1.zip", "cover-new1.webp", "model-new1.glb"];
  assert.deepEqual(unusedUploads(live, [...fresh, "site-old1/index.html", "site-old1/css/a.css", "source-old1.zip", "cover-old1.webp", "model-old1.glb"]), fresh);
});

test("cleanup keeps files the replace did commit, old-style names and junk input", () => {
  assert.deepEqual(unusedUploads({ entry: "site-new1/index.html", file: "source-new1.zip" }, ["site-new1/a.css", "source-new1.zip"]), []);
  assert.deepEqual(unusedUploads({ entry: "index.html" }, ["index.html", "source.zip", "site/a.css", "cover.png", "site-a/../index.html", "", null, 3]), []);
});
