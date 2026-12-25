import { test } from "node:test";
import assert from "node:assert/strict";
import { deflateSync } from "node:zlib";
import { bothSeen, clarity, decodePng, SEEN, tones } from "../gate/both-seen.mjs";

// No browser here: pictures are painted by hand. The rule on real pages is in finish.test.mjs.
const W = 40, H = 12, AREA = { x: 0, y: 0, width: W, height: H };
/** Writes a PNG with every row filter in turn, as the browser does. */
const png = (at, channels = 3) => {
  const stride = W * channels, plain = Buffer.alloc(stride * H, 255), rows = Buffer.alloc((stride + 1) * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) at(x, y).forEach((v, c) => { plain[y * stride + x * channels + c] = Math.round(v); });
  for (let y = 0; y < H; y++) {
    rows[y * (stride + 1)] = y % 5;
    for (let i = 0; i < stride; i++) {
      const get = (dx, dy) => (i - dx < 0 || y - dy < 0 ? 0 : plain[(y - dy) * stride + i - dx]);
      const a = get(channels, 0), b = get(0, 1), c = get(channels, 1), p = a + b - c;
      const paeth = [a, b, c].reduce((best, v) => (Math.abs(p - v) < Math.abs(p - best) ? v : best), a);
      rows[y * (stride + 1) + 1 + i] = plain[y * stride + i] - [0, a, b, (a + b) >> 1, paeth][y % 5];
    }
  }
  const chunk = (type, body) => { const head = Buffer.alloc(8); head.writeUInt32BE(body.length); head.write(type, 4, "latin1"); return Buffer.concat([head, body, Buffer.alloc(4)]); };
  const info = Buffer.alloc(13);
  info.writeUInt32BE(W); info.writeUInt32BE(H, 4);
  info.set([8, channels === 3 ? 2 : 6, 0, 0, 0], 8);
  const packed = deflateSync(rows);
  return { plain, file: Buffer.concat([Buffer.alloc(8), chunk("IHDR", info), chunk("IDAT", packed.subarray(0, 20)), chunk("IDAT", packed.subarray(20)), chunk("IEND", Buffer.alloc(0))]) };
};
const shot = (at) => tones(decodePng(png(at).file));
const stroke = (x, y) => x % 5 === 2 && y > 1 && y < 10;
const INK = Array.from({ length: W * H }, (_, i) => stroke(i % W, Math.floor(i / W))).filter(Boolean).length;
const mix = (top, under, share) => top.map((v, i) => v * share + under[i] * (1 - share));
const still = (text, under) => clarity([shot((x, y) => (stroke(x, y) ? text : under)), shot((x, y) => (stroke(x, y) ? text : under))], [shot(() => under)], AREA, INK);

test("screenshots are read back pixel by pixel, with and without an alpha channel", () => {
  const paint = (x, y) => [(x * 37 + y * 91) % 256, (x * y * 13) % 256, 255 - ((x * 7 + y * 3) % 256)];
  for (const channels of [3, 4]) {
    const { plain, file } = png(paint, channels);
    const read = decodePng(file);
    assert.deepEqual([read.width, read.height, read.channels], [W, H, channels]);
    assert.ok(read.data.equals(plain));
  }
});

test("the line lies between a caption lost under a dark fade and the faintest type people still read", () => {
  // Veilcast's own colours, as strong as the pages were measured: a caption under the fade, "Share" on the panel
  const lost = still(mix([230, 252, 255], [0, 0, 0], 0.16), [0, 0, 0]), faint = still(mix([235, 255, 255], [17, 20, 24], 0.18), [17, 20, 24]);
  assert.deepEqual([lost, faint].map((v) => v.toFixed(2)), ["1.21", "1.37"]);
  assert.ok(lost < SEEN && faint > SEEN);
  // Orsa: footer links on blue
  assert.ok(still([111, 117, 178], [66, 75, 155]) > SEEN);
  assert.ok(still([51, 53, 58], [242, 242, 242]) > SEEN);
  assert.equal(still([90, 90, 90], [90, 90, 90]), 1);
});

test("the line is where it is written: one shade fainter and a text no longer shows", () => {
  const shows = (text, under) => still(Array(3).fill(text), Array(3).fill(under)) >= SEEN;
  assert.deepEqual([shows(0xe1, 255), shows(0xe2, 255)], [true, false]);
  assert.deepEqual([shows(0x2f, 0), shows(0x2e, 0)], [true, false]);
});

test("a moving background is not taken for a text, and a text on it is still seen", () => {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Every picture has another background: brightness runs up and down over the whole range a video has
  const noisy = (text) => shot((x, y) => (text && stroke(x, y) ? [255, 255, 255] : Array(3).fill(20 + random() * 150)));
  const on = (text) => Array.from({ length: 5 }, () => noisy(text)), off = () => [noisy(false), noisy(false)];
  assert.ok(clarity(on(true), off(), AREA, INK) > SEEN);
  assert.ok(clarity(on(false), off(), AREA, INK) < SEEN);
});

test("a text shows as soon as a tenth of its strokes does; the rest may lie under the other text", () => {
  const partly = (rows) => clarity([shot((x, y) => (stroke(x, y) && y < 2 + rows ? [255, 255, 255] : [0, 0, 0]))], [shot(() => [0, 0, 0])], AREA, INK);
  assert.ok(partly(1) > SEEN);
  assert.equal(partly(0), 1);
});

/** A stand-in for the browser's page: paints what `at(x, y, hidden)` says and remembers what was asked of it. */
const fakePage = (at) => {
  const log = { hidden: null, shots: 0, restored: false };
  return {
    log,
    viewportSize: () => ({ width: 200, height: 100 }),
    evaluate: async (_, arg) => { if (Array.isArray(arg)) log.hidden = arg[1]; else log.restored = true; },
    screenshot: async ({ clip }) => {
      assert.deepEqual([clip.width, clip.height], [W, H]);
      log.shots += 1;
      if (log.broken) throw new Error("no picture");
      return png((x, y) => at(x + clip.x, y + clip.y, log.hidden)).file;
    },
  };
};
// Two texts in a window: the first one's strokes in even columns, the second one's in odd ones.
const two = (first, second) => (x, y, hidden) => (hidden !== 0 && x % 6 === 2 ? first(x) : hidden !== 1 && x % 6 === 5 ? second(x) : [0, 0, 0]);
const LIGHT = () => [230, 230, 230], DARK = () => [20, 20, 20];
const PAIR = { key: "k", areas: [{ x: 50.4, y: 30.2, width: 9.2, height: 11.4, ink: [20, 20] }, { x: 70, y: 30.5, width: 19.8, height: 11, ink: [40, 40] }] };

test("both texts have to show in the same place, and the page is put back whatever happens", async () => {
  const both = fakePage(two(LIGHT, LIGHT));
  assert.equal((await bothSeen(both, PAIR)).area, PAIR.areas[0]);
  assert.ok(both.log.restored);

  const further = fakePage(two(LIGHT, (x) => (x < 65 ? DARK() : LIGHT())));
  assert.equal((await bothSeen(further, PAIR)).area, PAIR.areas[1]);

  const never = fakePage(two((x) => (x < 65 ? LIGHT() : DARK()), (x) => (x < 65 ? DARK() : LIGHT())));
  assert.equal((await bothSeen(never, PAIR)).area, null);

  const lost = fakePage(two(DARK, LIGHT));
  const { area, clarity: [first, second] } = await bothSeen(lost, PAIR);
  assert.deepEqual([area, second, first < SEEN, lost.log.shots, lost.log.restored], [null, null, true, 3, true]);

  const broken = fakePage(two(LIGHT, LIGHT));
  broken.log.broken = true;
  await assert.rejects(bothSeen(broken, PAIR), /no picture/);
  assert.ok(broken.log.restored);
});
