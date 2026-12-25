// Runs in the page (injected by finish-checks.mjs). Looks only at what is inside the window right now and returns
// candidates; finish-checks.mjs keeps the ones that stay put, so moving text (marquees, reveals) drops out.
// `slack` (px) also returns text just short of the line, marked `near`: evidence for finish-allow.mjs, never a finding.
window.__finishProbe = ({ minMargin, atTop, follow, slack = 0 }) => {
  const out = [];
  const W = innerWidth, H = innerHeight;
  const ctx = document.createElement("canvas").getContext("2d");
  const cached = (fn) => { const map = new Map(); return (el) => { if (!map.has(el)) map.set(el, fn(el)); return map.get(el); }; };
  const style = cached((el) => getComputedStyle(el));
  const box = cached((el) => el.getBoundingClientRect());
  const alpha = (color) => { const m = color.match(/^rgba?\(([^)]+)\)$/); if (!m) return color === "transparent" ? 0 : 1; const p = m[1].split(/[,/ ]+/); return p.length > 3 ? parseFloat(p[3]) : 1; };
  // Degrees the element is turned on screen, NaN once anything tilts it in 3D.
  const turn = cached((el) => {
    if (!el || el === document.documentElement) return 0;
    const cs = style(el);
    const m = cs.transform === "none" ? null : new DOMMatrix(cs.transform);
    if (m && (Math.abs(m.m13) > 0.01 || Math.abs(m.m23) > 0.01)) return NaN;
    const own = cs.rotate === "none" ? 0 : /^-?[\d.]+deg$/.test(cs.rotate) ? parseFloat(cs.rotate) : NaN;
    return own + (m ? (Math.atan2(m.m12, m.m11) * 180) / Math.PI : 0) + turn(el.parentElement);
  });
  const opacity = cached((el) => (!el || el === document.documentElement ? 1 : Number(style(el).opacity) * opacity(el.parentElement)));
  const pinned = cached((el) => Boolean(el && el !== document.documentElement && (/fixed|sticky/.test(style(el).position) || pinned(el.parentElement))));
  // Decoration opts out: aria-hidden, or data-bleed on type that is cut or runs to the edge on purpose.
  // A heading with an aria-label hides its letters only because the label reads them out: they are the heading itself.
  const unread = (el) => {
    const hidden = el?.closest("[aria-hidden=true]");
    const title = hidden?.parentElement?.closest(":is(h1, h2, h3, h4, h5, h6, [role=heading])[aria-label]");
    return Boolean(hidden) && (!title || unread(title));
  };
  const decorative = (el) => Boolean(el.closest("[data-bleed]")) || unread(el);
  const path = (el) => { let key = ""; for (let n = el; n && n !== document.body; n = n.parentElement) key = `${n.tagName}${[...n.parentElement.children].indexOf(n)}>${key}`; return key; };
  const isPositioned = (cs) => cs.position !== "static" || cs.transform !== "none" || cs.filter !== "none" || cs.perspective !== "none";

  // Boxes that cut this element's paint, per axis. An absolute element escapes ancestors below its containing block.
  const clippers = cached((el) => {
    const list = [];
    let escaping = false;
    for (let a = el; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
      const cs = style(a);
      if (escaping && !isPositioned(cs)) continue;
      escaping = false;
      const r = box(a);
      const gradientText = cs.webkitBackgroundClip === "text" && alpha(cs.webkitTextFillColor) < 0.1;
      if (gradientText && cs.display !== "inline") list.push({ x: true, y: true, left: r.left, right: r.right, top: r.top, bottom: r.bottom, el: a });
      if (cs.display !== "inline" && cs.display !== "contents") {
        const cut = (v) => /hidden|clip/.test(v);
        const k = a.offsetHeight ? r.height / a.offsetHeight : 1;
        if (cut(cs.overflowX) || cut(cs.overflowY)) list.push({
          x: cut(cs.overflowX), y: cut(cs.overflowY), el: a,
          left: r.left + a.clientLeft * k, top: r.top + a.clientTop * k,
          right: r.right - parseFloat(cs.borderRightWidth) * k, bottom: r.bottom - parseFloat(cs.borderBottomWidth) * k,
        });
      }
      if (cs.position === "fixed") break;
      if (cs.position === "absolute") escaping = true;
    }
    return list;
  });

  const shownAs = (text, cs) => {
    const t = text.replace(/\s+/g, " ");
    if (cs.textTransform === "uppercase") return t.toUpperCase();
    if (cs.textTransform === "lowercase") return t.toLowerCase();
    return cs.textTransform === "capitalize" ? t.replace(/(^|\s)\S/g, (c) => c.toUpperCase()) : t;
  };
  // Where the glyphs really paint: the inline box starts one font ascent above the baseline, the canvas knows the ink around it.
  // Sideways the page's own width counts: the canvas knows nothing of scaleX, font-stretch or word-spacing.
  const placed = (r, el) => {
    const cs = style(el);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    ctx.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    const m = ctx.measureText(shownAs(r.text, cs).trim());
    const k = r.height / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent);
    const kx = m.width ? (r.right - r.left) / m.width : k;
    return { m, k, kx, base: r.top + m.fontBoundingBoxAscent * k };
  };
  const inkOf = (r, el) => {
    const { m, k, kx, base } = placed(r, el);
    return { top: base - m.actualBoundingBoxAscent * k, bottom: base + m.actualBoundingBoxDescent * k, left: r.left - m.actualBoundingBoxLeft * kx, right: r.left + m.actualBoundingBoxRight * kx };
  };
  const splitLines = (node) => {
    const range = document.createRange();
    const lines = [];
    for (let i = 0; i < node.length; i++) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const r = range.getClientRects()[0];
      if (!r || !r.width) continue;
      const last = lines.at(-1);
      if (!node.nodeValue[i].trim()) { if (last) last.text += node.nodeValue[i]; continue; }
      if (last && Math.abs(last.top - r.top) < r.height * 0.5) { last.text += node.nodeValue[i]; last.right = Math.max(last.right, r.right); last.left = Math.min(last.left, r.left); } else lines.push({ text: node.nodeValue[i], left: r.left, right: r.right, top: r.top, height: r.height });
    }
    return lines;
  };

  // Closed menus are often hidden with clip-path; hit testing knows what is really on screen.
  const onScreen = (el, r) => {
    const x = (Math.max(r.left, 0) + Math.min(r.right, W)) / 2, y = (Math.max(r.top, 0) + Math.min(r.bottom, H)) / 2;
    return style(el).pointerEvents === "none" || document.elementsFromPoint(x, y).some((e) => el.contains(e));
  };

  // Each line runs from its first letter to its last; spaces at the ends may or may not be drawn.
  const linesOf = (node, rects) => {
    if (rects.length !== 1) return splitLines(node);
    const text = node.nodeValue, range = document.createRange();
    range.setStart(node, text.search(/\S/));
    range.setEnd(node, text.trimEnd().length);
    const { left, right, top, height } = range.getBoundingClientRect();
    return [{ text, left, right, top, height }];
  };
  // Glyph bounds come rounded to whole pixels; at the sides tight letter-spacing adds a few more nobody can see.
  const allowed = (side, size) => (side === "left" || side === "right" ? Math.max(3, size * 0.05) : Math.max(1.5, size * 0.025));
  const overflow = (ink, c) => ({ top: c.y ? c.top - ink.top : 0, bottom: c.y ? ink.bottom - c.bottom : 0, left: c.x ? c.left - ink.left : 0, right: c.x ? ink.right - c.right : 0 });

  const hiddenByLayer = (el, x, y) => {
    if (x < 0 || y < 0 || x >= W || y >= H || style(el).pointerEvents === "none") return false;
    const top = document.elementFromPoint(x, y);
    if (!top || top.contains(el) || el.contains(top)) return false;
    // Cut-out pictures are see-through in places, so only photo formats count as solid.
    return alpha(style(top).backgroundColor) > 0.9 || top.tagName === "VIDEO" || (top.tagName === "IMG" && /\.jpe?g|images\.(pexels|unsplash)\.com/i.test(top.currentSrc));
  };

  // Where texts found earlier are now: against the window, against the boxes that cut them, and whether every stroke shows.
  if (follow) return follow.map((key) => {
    const { node, line: n, other } = window.__finishFound.get(key);
    const el = node.parentElement;
    if (!el?.isConnected) return null;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
    const line = rects.length ? linesOf(node, rects)[n] : null;
    if (!line) return null;
    const cs = style(el), size = parseFloat(cs.fontSize), clips = clippers(el), ink = inkOf(line, el);
    const beside = document.createRange();
    if (other) beside.selectNodeContents(other);
    const o = other && beside.getBoundingClientRect();
    return {
      left: rects[0].left,
      apart: o ? [rects[0].left - o.left, rects[0].top - o.top] : [],
      offsets: clips.flatMap((c) => [ink.left - c.left, ink.top - c.top]),
      gone: clips.some((c) => c.bottom <= 0 || c.top >= H),
      whole: ink.top >= 0 && ink.bottom <= H && ink.left >= 0 && ink.right <= W && opacity(el) >= 0.3
        && clips.every((c) => Object.entries(overflow(ink, c)).every(([side, amount]) => amount <= allowed(side, size)))
        && !hiddenByLayer(el, (ink.left + ink.right) / 2, (ink.top + ink.bottom) / 2),
    };
  });

  const laid = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode()); ) {
    const el = node.parentElement;
    if (!node.nodeValue.trim() || !el || el.closest("script,style,noscript,svg,template,option,textarea")) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
    if (!rects.length || rects.every((r) => r.bottom <= 0 || r.top >= H || r.right <= 0 || r.left >= W)) continue;
    if (!el.checkVisibility({ visibilityProperty: true }) || opacity(el) < 0.3) continue;
    const angle = Math.abs(turn(el)) % 180;
    const sideways = angle > 80 && angle < 100;
    if (!(angle < 0.6 || angle > 179.4 || sideways)) continue;
    const cs = style(el);
    if (!cs.writingMode.startsWith("horizontal")) continue;
    // Screen-reader-only text lives in a 1px box.
    if (clippers(el).some((c) => c.right - c.left < 3 || c.bottom - c.top < 3)) continue;
    laid.push({ node, el, cs, rects, sideways, size: parseFloat(cs.fontSize) });
  }
  const texts = laid.filter((t) => t.rects.some((r) => r.bottom > 0 && r.top < H && r.right > 0 && r.left < W && onScreen(t.el, r)));

  const add = (type, t, r, amount, { extra = "", by, line = 0, near = false, atWindow = false, other, areas } = {}) => {
    const key = `${type}|${path(t.el)}|${[...t.el.childNodes].indexOf(t.node)}|${extra}${near ? "|near" : ""}`;
    (window.__finishFound ??= new Map()).set(key, { node: t.node, line, atWindow, other });
    out.push({
      type, key, text: t.node.nodeValue.trim().replace(/\s+/g, " ").slice(0, 60),
      amount: Math.round(amount * 10) / 10, size: Math.round(t.size), extra, by, near, areas,
      rect: { x: r.left, y: r.top, width: r.right - r.left, height: (r.bottom ?? r.top + r.height) - r.top },
    });
  };

  // The closest box that scrolls sideways.
  const slides = cached((el) => (!el || el === document.body ? null : /auto|scroll/.test(style(el).overflowX) && el.scrollWidth > el.clientWidth + 1 ? el : slides(el.parentElement)));
  // Pushed aside by a transform: carousels and canvases to drag. Moving by half its own width only centres something.
  const shifted = cached((el) => {
    if (!el || el === document.body) return false;
    const cs = style(el);
    const [move] = cs.translate === "none" ? ["0"] : cs.translate.split(" ");
    const x = (move.endsWith("%") ? (parseFloat(move) / 100) * el.offsetWidth : parseFloat(move)) + (cs.transform === "none" ? 0 : new DOMMatrix(cs.transform).m41);
    return (cs.display !== "inline" && Math.abs(x) > 1 && Math.abs(Math.abs(x) - el.offsetWidth / 2) > 1) || shifted(el.parentElement);
  });
  // One of several equally wide things side by side that need more room than the window has: cards to swipe through.
  const inRow = cached((el) => {
    if (!el || el === document.body) return false;
    const b = box(el);
    const beside = [...el.parentElement.children].filter((s) => s.tagName === el.tagName).map(box).filter((r) => r.width > 1 && Math.abs(r.width - b.width) < 2
      && (r.left >= b.right - 2 || r.right <= b.left + 2) && Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top) > Math.min(r.height, b.height) * 0.5);
    return (beside.length > 0 && Math.max(b.right, ...beside.map((r) => r.right)) - Math.min(b.left, ...beside.map((r) => r.left)) > W) || inRow(el.parentElement);
  });

  // text-cut
  for (const t of texts) {
    if (t.sideways || decorative(t.el)) continue;
    const clips = clippers(t.el);
    const framed = t.size >= 20 && clips.length > 0;
    const slide = slides(t.el);
    const runsOut = t.rects.some((r) => r.left < slack || r.right > W - slack) && !slide && !shifted(t.el) && !inRow(t.el);
    if (!framed && !runsOut && !slide) continue;
    linesOf(t.node, t.rects).forEach((line, i) => {
      const ink = inkOf(line, t.el);
      const cx = (ink.left + ink.right) / 2, cy = (ink.top + ink.bottom) / 2;
      if (cy < 0 || cy > H || clips.some((c) => c.y && (cy < c.top || cy > c.bottom))) return;
      const cutByBox = (more) => {
        // Mostly outside a clipping box means parked there (next slide, rolled-up word), not cut.
        if (!framed || clips.some((c) => c.x && (cx < c.left || cx > c.right)) || hiddenByLayer(t.el, cx, cy)) return;
        for (const c of clips) {
          const [side, amount] = Object.entries(overflow(ink, c)).sort((a, b) => b[1] - a[1])[0];
          if (amount <= allowed(side, t.size) - more) continue;
          // Sliding rows cut their items at the sides by nature. A box that ends at the window's side is left to cutByWindow.
          if ((side === "left" || side === "right") && (c.el.scrollWidth > c.el.clientWidth * 1.3 || c.left <= 1 || c.right >= W - 1)) continue;
          return { side, amount, near: more > 0 };
        }
      };
      // The window's sides cut type of any size, and nobody can scroll there. Only what the text's own boxes let through counts.
      const cutByWindow = (more) => {
        if (!runsOut) return;
        const left = Math.max(ink.left, ...clips.filter((c) => c.x && Math.abs(c.left) > 1).map((c) => c.left));
        const right = Math.min(ink.right, ...clips.filter((c) => c.x && Math.abs(c.right - W) > 1).map((c) => c.right));
        const [side, amount] = -left > right - W ? ["left", -left] : ["right", right - W];
        if (right <= Math.max(left, 0) || left >= W || amount <= allowed(side, t.size) - more) return;
        if (hiddenByLayer(t.el, (Math.max(left, 0) + Math.min(right, W)) / 2, cy)) return;
        return { side, amount, near: more > 0, atWindow: true };
      };
      // Scrolling brings any part of a row into view, but never the whole of a line longer than the box is wide.
      const cutBySlide = (more) => {
        if (!slide) return;
        const b = box(slide), amount = ink.right - ink.left - Math.min(b.width, W);
        if (amount <= allowed("right", t.size) - more || hiddenByLayer(t.el, (Math.max(ink.left, b.left, 0) + Math.min(ink.right, b.right, W)) / 2, cy)) return;
        return { side: "right", amount, near: more > 0, atWindow: true };
      };
      const cut = cutByBox(0) ?? cutByWindow(0) ?? cutBySlide(0) ?? (slack ? cutByBox(slack) ?? cutByWindow(slack) ?? cutBySlide(slack) : undefined);
      if (cut) add("text-cut", t, { left: ink.left, right: ink.right, top: ink.top, bottom: ink.bottom }, cut.amount, { extra: `${cut.side}${i}`, line: i, near: cut.near, atWindow: cut.atWindow });
    });
  }

  // edge-gap
  for (const t of texts) {
    if (t.sideways || decorative(t.el) || pinned(t.el) || slides(t.el)) continue;
    const word = t.node.nodeValue.trim();
    if (t.size >= W * 0.12 && !/\s/.test(word)) continue;
    const closest = (more) => {
      const at = t.rects.map((r) => ({ r, gap: Math.min(r.left, W - r.right) })).filter(({ r }) => r.left >= -2 - more && r.right <= W + 2 + more && r.bottom > 0 && r.top < H
        // Cropped by its own frame: a product shot or slide running off on purpose.
        && !clippers(t.el).some((c) => c.x && (r.left < c.left - 1 - more || r.right > c.right + 1 + more))).sort((a, b) => a.gap - b.gap)[0];
      return at && at.gap < minMargin - 0.5 + more && !hiddenByLayer(t.el, (at.r.left + at.r.right) / 2, (at.r.top + at.r.bottom) / 2) ? { ...at, near: more > 0 } : undefined;
    };
    const edge = closest(0) ?? (slack ? closest(slack) : undefined);
    if (edge) add("edge-gap", t, edge.r, edge.gap, { near: edge.near });
  }

  // control-overlap. Hidden from screen readers or not, covered type looks broken, so decoration counts here.
  const controls = [...document.querySelectorAll("button, [role=button], [role=switch], select, summary, [data-lang], input[type=submit], a")].filter((el) => {
    const r = box(el);
    return r.width > 4 && r.height > 4 && r.bottom > 0 && r.top < H && r.right > 0 && r.left < W && r.width * r.height < W * H * 0.15
      && el.checkVisibility({ visibilityProperty: true }) && opacity(el) >= 0.3 && !decorative(el) && (atTop || !pinned(el));
  });
  // Line boxes of tightly set links overlap although their letters do not, so compare letters.
  const letters = (t, r) => {
    if (t.sideways) return { left: r.left + r.width * 0.2, right: r.right - r.width * 0.2, top: r.top, bottom: r.bottom };
    if (t.size >= 20 && t.rects.length === 1) return inkOf(linesOf(t.node, t.rects)[0], t.el);
    return { left: r.left, right: r.right, top: r.top + r.height * 0.2, bottom: r.bottom - r.height * 0.2 };
  };
  for (const el of controls) {
    const cs = style(el);
    const painted = alpha(cs.backgroundColor) >= 0.3 || cs.backgroundImage !== "none" || parseFloat(cs.borderTopWidth) > 0 || cs.backdropFilter !== "none";
    const areas = painted ? [box(el)] : texts.filter((t) => el.contains(t.el)).flatMap((t) => t.rects.map((r) => letters(t, r)));
    for (const t of texts) {
      if (el.contains(t.el) || t.el.contains(el) || t.el.closest("[data-lang]")) continue;
      for (const r of t.rects) {
        const ink = letters(t, r);
        const hit = areas.map((b) => ({ left: Math.max(b.left, ink.left), right: Math.min(b.right, ink.right), top: Math.max(b.top, ink.top), bottom: Math.min(b.bottom, ink.bottom) })).find((h) => h.right - h.left >= 4 && h.bottom - h.top >= 3);
        if (!hit) continue;
        const x = (hit.left + hit.right) / 2, y = (hit.top + hit.bottom) / 2;
        const top = document.elementFromPoint(x, y);
        if (!top || !el.contains(top)) continue;
        // A solid panel that carries the control covers the text by itself: layered on purpose.
        let panel = false;
        for (let a = el.parentElement; a && !a.contains(t.el); a = a.parentElement) {
          const b = box(a);
          if ((alpha(style(a).backgroundColor) > 0.6 || style(a).backgroundImage !== "none") && b.left <= x && b.right >= x && b.top <= y && b.bottom >= y) panel = true;
        }
        if (!panel) add("control-overlap", t, hit, Math.min(hit.right - hit.left, hit.bottom - hit.top), { extra: path(el), by: (el.getAttribute("aria-label") || el.textContent).trim().replace(/\s+/g, " ").slice(0, 30) });
        break;
      }
    }
  }

  // text-overlap: two texts printed over each other, strokes on strokes. Whether both are to be seen there is asked of the picture (both-seen.mjs):
  // elementsFromPoint leaves out layers that take no clicks, and text that sticks out of its own box (Fine Signals).
  const rgba = cached((color) => {
    const c = new OffscreenCanvas(1, 1).getContext("2d");
    c.fillStyle = color;
    c.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = c.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  });
  const fill = (t) => rgba(t.cs.webkitTextFillColor);
  const paper = cached((el) => (!el ? [255, 255, 255] : alpha(style(el).backgroundColor) > 0.9 ? rgba(style(el).backgroundColor) : paper(el.parentElement)));
  const light = (t) => {
    const [r, g, b, a] = fill(t), cover = a * opacity(t.el), under = paper(t.el);
    const [x, y, z] = [r, g, b].map((v, i) => (v * cover + under[i] * (1 - cover)) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };
  const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  // What a line may call its own: its ink, inside its own line height and its frames. Rows set tightly on purpose touch only outside of it.
  const rowsOf = cached((t) => linesOf(t.node, t.rects).map((line) => {
    const ink = inkOf(line, t.el), { m, k } = placed(line, t.el);
    const half = ((t.cs.lineHeight === "normal" ? m.fontBoundingBoxAscent + m.fontBoundingBoxDescent : parseFloat(t.cs.lineHeight)) * k) / 2, middle = line.top + line.height / 2;
    const room = { line, left: ink.left, right: ink.right, top: Math.max(ink.top, middle - half), bottom: Math.min(ink.bottom, middle + half) };
    for (const c of clippers(t.el)) {
      if (c.x) Object.assign(room, { left: Math.max(room.left, c.left), right: Math.min(room.right, c.right) });
      if (c.y) Object.assign(room, { top: Math.max(room.top, c.top), bottom: Math.min(room.bottom, c.bottom) });
    }
    return room;
  }));
  const shared = (p, q) => ({ left: Math.max(p.left, q.left), right: Math.min(p.right, q.right), top: Math.max(p.top, q.top), bottom: Math.min(p.bottom, q.bottom) });
  const meets = (h) => h.right - h.left >= 4 && h.bottom - h.top >= 3;
  const strokes = (t, line, hit) => {
    const { k, kx, base } = placed(line, t.el), w = Math.ceil(hit.right - hit.left), h = Math.ceil(hit.bottom - hit.top);
    const c = new OffscreenCanvas(w, h).getContext("2d");
    Object.assign(c, { font: ctx.font, letterSpacing: ctx.letterSpacing });
    c.setTransform(kx, 0, 0, k, line.left - hit.left, base - hit.top);
    c.fillText(shownAs(line.text, t.cs).trim(), 0, 0);
    return c.getImageData(0, 0, w, h).data.filter((_, i) => i % 4 === 3).map((a) => (a > 127 ? 1 : 0));
  };
  /** How many pixels each one's strokes cover in the shared area, and which share of the smaller one lies on the other. */
  const press = (a, b, p, q, hit) => {
    const one = strokes(a, p.line, hit), two = strokes(b, q.line, hit), sum = (list) => list.reduce((n, v) => n + v, 0);
    const ink = [sum(one), sum(two)];
    return { ink, touch: sum(one.map((v, i) => v & two[i])) / Math.max(1, Math.min(...ink)) };
  };
  const heading = (t) => t.el.closest("h1, h2, h3, h4, h5, h6, [role=heading]");
  const words = (t) => t.node.nodeValue.trim().replace(/\s+/g, " ");
  // Why two texts whose lines meet are still fine; empty when they are not.
  const meant = (a, b, p, q, touch) => {
    if (heading(a) && heading(a) === heading(b)) return "same heading";
    if (words(a) === words(b) && Math.abs(p.left - q.left) < a.size * 0.25 && Math.abs(p.top - q.top) < a.size * 0.25) return "an effect made of copies";
    if (Math.max(a.size, b.size) >= Math.min(a.size, b.size) * 2 && contrast(a, b) >= 3) return "small type on a big word in another colour";
    return touch < 0.05 ? "strokes do not touch" : "";
  };
  // A fill that is mostly see-through is outlined or gradient type: its colour is not known here.
  const printed = laid.filter((t) => !t.sideways && !decorative(t.el) && (atTop || !pinned(t.el)) && t.cs.mixBlendMode === "normal" && fill(t)[3] >= 0.3)
    .map((t) => ({ t, left: Math.min(...t.rects.map((r) => r.left)), right: Math.max(...t.rects.map((r) => r.right)), top: Math.min(...t.rects.map((r) => r.top)), bottom: Math.max(...t.rects.map((r) => r.bottom)) }));
  printed.forEach((one, n) => {
    for (const two of printed.slice(n + 1)) {
      const a = one.t, b = two.t;
      if (!meets(shared(one, two)) || a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const areas = [];
      for (const [p, q, hit] of rowsOf(a).flatMap((p) => rowsOf(b).map((q) => [p, q, shared(p, q)]))) {
        const x = (hit.left + hit.right) / 2, y = (hit.top + hit.bottom) / 2;
        if (!meets(hit) || x < 0 || x >= W || y < 0 || y >= H) continue;
        const { ink, touch } = press(a, b, p, q, hit);
        if (!meant(a, b, p, q, touch)) areas.push({ x: hit.left, y: hit.top, width: hit.right - hit.left, height: hit.bottom - hit.top, ink });
      }
      if (!areas.length) continue;
      const [{ x, y, width, height }] = areas;
      // The opacity is part of the key: slides that fade into each other never stay the same.
      const faded = Math.round(opacity(a.el) * 50) + Math.round(opacity(b.el) * 50) / 100;
      add("text-overlap", a, { left: x, right: x + width, top: y, bottom: y + height }, Math.min(width, height), { extra: `${path(b.el)}|${[...b.el.childNodes].indexOf(b.node)}|${faded}`, by: words(b).slice(0, 60), other: b.node, areas });
    }
  });

  // label-wrap
  const LABEL = "button, [role=button], [role=tab], [data-lang], label, summary, nav a, header a, [class*=btn i], [class*=button i], [class*=badge i], [class*=pill i], [class*=chip i], [class*=tag i]";
  for (const t of texts) {
    const label = t.el.closest(LABEL);
    if (!label || t.rects.length < 2 || t.size >= 28 || t.sideways || decorative(t.el) || t.el.querySelector("br") || /\n/.test(t.cs.whiteSpace === "normal" ? "" : t.node.nodeValue.trim())) continue;
    const word = label.textContent.trim().replace(/\s+/g, " ");
    const short = /[\u4e00-\u9fff]/.test(word) ? word.length <= 8 : word.length <= 20;
    const tops = new Set(t.rects.map((r) => Math.round(r.top / (t.size * 0.6))));
    if (short && tops.size >= 2) add("label-wrap", t, { left: Math.min(...t.rects.map((r) => r.left)), right: Math.max(...t.rects.map((r) => r.right)), top: Math.min(...t.rects.map((r) => r.top)), bottom: Math.max(...t.rects.map((r) => r.bottom)) }, tops.size);
  }
  return out;
};

// Makes the first (0) or second (1) text of a text-overlap see-through; null shows both again but keeps their transitions off, so that
// nothing fades between two pictures. Without a number everything is put back.
window.__finishHide = (key, hide) => {
  const CLEAR = { color: "transparent", "-webkit-text-fill-color": "transparent", "-webkit-text-stroke-color": "transparent", "text-decoration-color": "transparent", "text-shadow": "none" };
  const { node, other } = window.__finishFound.get(key), both = [node.parentElement, other.parentElement];
  if (!window.__finishStill) {
    window.__finishStill = new CSSStyleSheet();
    window.__finishStill.replaceSync(":is([data-finish-still], [data-finish-still] *) { transition: none !important; }");
    document.adoptedStyleSheets.push(window.__finishStill);
  }
  for (const el of both) el?.setAttribute("data-finish-still", "");
  for (const { el, bare, old } of window.__finishHidden ?? []) {
    for (const [name, value, priority] of old) el.style.setProperty(name, value, priority);
    if (bare && !el.style.length) el.removeAttribute("style");
  }
  window.__finishHidden = [];
  const el = both[hide];
  if (el) {
    window.__finishHidden.push({ el, bare: !el.hasAttribute("style"), old: Object.keys(CLEAR).map((name) => [name, el.style.getPropertyValue(name), el.style.getPropertyPriority(name)]) });
    for (const [name, value] of Object.entries(CLEAR)) el.style.setProperty(name, value, "important");
  }
  if (hide !== undefined) return;
  // The colours have to be back before transitions are, or they would fade in.
  document.body.getBoundingClientRect();
  for (const one of both) one?.removeAttribute("data-finish-still");
};

// Which of these findings are only on their way past: text that a scroll effect carries across a clipping box or the window's side.
// It has to move whichever way the page scrolls; text that has come to rest cut or at the edge does not. A cut title must also show
// whole at some scroll position, and at the top of the page nothing excuses it: that is what people see first. Leaves the page where it was.
window.__finishPassing = async (keys) => {
  const home = scrollY, last = document.documentElement.scrollHeight - innerHeight, nudge = innerHeight * 0.08;
  const go = async (y, rest) => {
    scrollTo({ top: y, behavior: "instant" });
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, rest))));
  };
  const look = (follow) => window.__finishProbe({ follow });
  const start = look(keys), nearby = [];
  for (const y of [home - nudge, home + nudge]) if (y >= 0 && y <= last) { await go(y, 60); nearby.push(look(keys)); }
  const moves = (i, by) => nearby.length > 0 && nearby.every((at) => at[i] && start[i] && by(at[i], start[i]));
  const atSide = (key) => key.startsWith("edge-gap") || window.__finishFound.get(key).atWindow;
  const passing = keys.filter((key, i) => atSide(key) && moves(i, (a, b) => Math.abs(a.left - b.left) > 1));
  // Two texts that pass over each other move apart whichever way the page scrolls.
  const pair = (key) => key.startsWith("text-overlap");
  passing.push(...keys.filter((key, i) => pair(key) && home >= nudge && moves(i, (a, b) => a.apart.some((v, n) => Math.abs(v - b.apart[n]) > 1))));
  let cut = keys.filter((key, i) => !atSide(key) && !pair(key) && home >= nudge && moves(i, (a, b) => a.offsets.some((v, n) => Math.abs(v - b.offsets[n]) > 1)));
  for (const step of [-innerHeight / 10, innerHeight / 10]) {
    let left = cut;
    for (let y = home + step, n = 0; left.length && y >= 0 && y <= last && n < 150; y += step, n++) {
      await go(y, 0);
      const at = look(left);
      passing.push(...left.filter((_, i) => at[i]?.whole));
      left = left.filter((_, i) => at[i] && !at[i].whole && !at[i].gone);
    }
    cut = cut.filter((key) => !passing.includes(key));
  }
  await go(home, 200);
  return passing;
};
