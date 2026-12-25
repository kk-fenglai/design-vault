import { inflateSync } from "node:zlib";

// Can people see both of two texts that lie on each other? Asked of the picture, not of the page's layers: each text is made
// see-through in turn, and one that changes nothing when it goes was not to be seen. Gradients, masks, clipping and layers that
// take no clicks all count by themselves.

/**
 * How much lighter one of two tones has to be, (Y + FLARE) / (y + FLARE), for a stroke to show. The faintest that does is #e1e1e1 on white,
 * #2f2f2f on black. WCAG's formula with twice its flare, which keeps type lost under a nearly black fade further from faint type people read.
 * Measured on 112 templates (2026-12-25): what cannot be seen reads 1.21 at most (a caption under Veilcast's fade, 1280 wide), what can be
 * 1.37 at least (Veilcast's "Share", 768 wide). The line is the geometric middle of the two.
 */
export const SEEN = 1.28;
const FLARE = 0.1;
/** The share of a text's strokes that has to show. Not half: the other text covers some of them, and thin strokes are mostly soft edges. */
const SHARE = 0.1;
/** What moves behind the texts may look like a stroke by chance in one round, hardly in two. */
const ROUNDS = 2;

/** 8 bit RGB or RGBA without interlacing, which is what the browser's screenshots are. */
export function decodePng(png) {
  const width = png.readUInt32BE(16), height = png.readUInt32BE(20), channels = { 2: 3, 6: 4 }[png[25]];
  if (png[24] !== 8 || !channels || png[28]) throw new Error("截图不是 8 位 RGB 的 PNG");
  const parts = [];
  for (let at = 8; at < png.length; ) {
    const size = png.readUInt32BE(at);
    if (png.toString("latin1", at + 4, at + 8) === "IDAT") parts.push(png.subarray(at + 8, at + 8 + size));
    at += size + 12;
  }
  const raw = inflateSync(Buffer.concat(parts)), stride = width * channels, data = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)], row = y * stride;
    for (let x = 0; x < stride; x++) {
      const left = x < channels ? 0 : data[row + x - channels], up = y ? data[row + x - stride] : 0, corner = y && x >= channels ? data[row + x - stride - channels] : 0;
      let guess = 0;
      if (filter === 1) guess = left;
      else if (filter === 2) guess = up;
      else if (filter === 3) guess = (left + up) >> 1;
      else if (filter === 4) {
        const a = Math.abs(up - corner), b = Math.abs(left - corner), c = Math.abs(left + up - 2 * corner);
        guess = a <= b && a <= c ? left : b <= c ? up : corner;
      }
      data[row + x] = raw[y * (stride + 1) + 1 + x] + guess;
    }
  }
  return { width, height, channels, data };
}

const LINEAR = Array.from({ length: 256 }, (_, v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
/** Lightness of every pixel, flare included. */
export function tones({ width, height, channels, data }) {
  const list = new Float64Array(width * height);
  for (let i = 0; i < list.length; i++) list[i] = 0.2126 * LINEAR[data[i * channels]] + 0.7152 * LINEAR[data[i * channels + 1]] + 0.0722 * LINEAR[data[i * channels + 2]] + FLARE;
  return { width, list };
}

/**
 * How clearly a text shows in `area` (pixels of the pictures): 1 is not at all. `on` are pictures with it, `off` without it, `ink` how many
 * pixels its strokes cover there. What also differs between two pictures with the text is the page moving, and is taken off.
 */
export function clarity(on, off, area, ink) {
  const seen = [];
  for (let y = area.y; y < area.y + area.height; y++) {
    for (let x = area.x; x < area.x + area.width; x++) {
      const i = y * on[0].width + x, a = on.map((p) => p.list[i]), b = off.map((p) => p.list[i]);
      const change = Math.min(...a.flatMap((v) => b.map((w) => Math.max(v, w) / Math.min(v, w))));
      seen.push(change / (Math.max(...a) / Math.min(...a)));
    }
  }
  return Math.max(1, seen.sort((m, n) => n - m)[Math.min(seen.length, Math.max(3, Math.ceil(ink * SHARE))) - 1]);
}

/**
 * `areas` are the places where the lines of the two texts meet: [{ x, y, width, height, ink: [first, second] }], in window pixels.
 * Returns { area, clarity: [first, second] }; `area` is null when one of them does not show in any place. A text that was not looked
 * at any more, because the other one is not to be seen, has no number. Leaves the page as it was.
 */
export async function bothSeen(page, { key, areas }) {
  const view = page.viewportSize();
  const boxes = areas.map((a) => {
    const x = Math.max(0, Math.floor(a.x)), y = Math.max(0, Math.floor(a.y));
    return { x, y, width: Math.min(view.width, Math.ceil(a.x + a.width)) - x, height: Math.min(view.height, Math.ceil(a.y + a.height)) - y };
  });
  const x = Math.min(...boxes.map((b) => b.x)), y = Math.min(...boxes.map((b) => b.y));
  const clip = { x, y, width: Math.max(...boxes.map((b) => b.x + b.width)) - x, height: Math.max(...boxes.map((b) => b.y + b.height)) - y };
  const shoot = async (hidden) => {
    await page.evaluate(([k, n]) => window.__finishHide(k, n), [key, hidden]);
    return tones(decodePng(await page.screenshot({ type: "png", clip, scale: "css", caret: "initial" })));
  };
  try {
    const on = [await shoot(null)], off = [[], []];
    const read = (n) => boxes.map((b, i) => clarity(on, off[n], { ...b, x: b.x - x, y: b.y - y }, areas[i].ink[n]));
    let numbers;
    for (let round = 0; round < ROUNDS; round++) {
      for (const n of [0, 1]) {
        off[n].push(await shoot(n));
        on.push(await shoot(null));
        numbers = [0, 1].map((m) => (off[m].length ? read(m) : null));
        if (!boxes.some((_, i) => numbers.every((list) => !list || list[i] >= SEEN))) {
          const best = numbers.map((list) => list && Math.max(...list));
          return { area: null, clarity: best };
        }
      }
    }
    const i = boxes.findIndex((_, k) => numbers.every((list) => list[k] >= SEEN));
    return { area: areas[i], clarity: numbers.map((list) => list[i]) };
  } finally {
    await page.evaluate((k) => window.__finishHide(k), key);
  }
}
