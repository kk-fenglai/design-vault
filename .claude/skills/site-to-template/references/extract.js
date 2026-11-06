// 在目标页面里通过 Playwright 的 browser_evaluate 运行,把整个文件作为 function 参数传入。
// 采集「视觉语言」,刻意不采内容:文案只记长度,图片只记比例,不取 src、不取 innerText。
//
// 返回结构:
// {
//   url, title, viewport: { width, height }, pageHeight,
//   tokens: {
//     cssVars: { "--name": "value" },            // :root / html 上声明的自定义属性(最多 60 个)
//     pageBackground, backgroundColors[], textColors[], accentColors[], borderColors[],
//     fonts: { families[], googleFonts: boolean, fontFaceNames[] },
//     type: { h1, h2, h3, h4, body, small, button },  // { size, weight, lineHeight, letterSpacing, family }
//     containerMaxWidth, containerPaddingX,
//     radii[], shadows[],
//   },
//   nav: { present, height, position, backdropFilter, background, linkCount, visibleLinks, hasMenuButton,
//          hasCta, logoType, linkPaths[] },
//   sections: [{                                  // 每个区块元素会被打上 data-s2t="<index>",方便按区块截图
//     index, tag, roleGuess, confidence, tooTall, top, height, background, color, paddingY, paddingX, textAlign,
//     layout: { display, columns, gap, maxWidth, align },
//     counts: { h1, h2, h3, p, buttons, links, images, icons, inputs, cards, items },
//     textLengths: { h1, h2, h3, pAvg, buttonAvg },
//     headingSize: { h1, h2, h3 },
//     images: [{ ratio, widthPct, rounded }],
//     cards: { count, radius, background, border, shadow, paddingAvg } | null,
//     effects: { gradient, backdropFilter, animated },
//   }],
//   buttons: { primary, secondary }   // { height, paddingX, radius, background, color, fontSize, fontWeight, border, count }
//   interactions: { hoverAccessible, targets: [{ kind, transition, hover: ["background-color: …", …] }] }
//                                     // 从样式表里的 :hover 规则读出来的悬停变化;跨域样式表读不到时 hoverAccessible=false
//   effects: { animations[], transitions[], gradients[], backdropFilters[], keyframeNames[] },
//   signals: { reducedMotion, focusVisible, darkScheme },
// }

() => {
  const MAX_ELEMENTS = 8000;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // ---------- helpers ----------
  const cs = (el) => getComputedStyle(el);
  const rect = (el) => el.getBoundingClientRect();
  const isRendered = (el) => {
    const s = cs(el);
    if (s.display === "none" || s.visibility === "hidden") return false;
    const r = rect(el);
    return r.width > 0 && r.height > 0;
  };
  // 只给读屏器看的「视觉隐藏」元素(sr-only / visually-hidden / u-vhide:1px 大小、clip 成 0、挪到屏幕外)
  // 不算进文字色和字体:它们常常没设样式,会带进浏览器默认的 #0000ee,页面上却看不到
  const isVisuallyHidden = (el) => {
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const s = cs(e);
      const r = rect(e);
      if (r.width <= 2 && r.height <= 2) return true;
      if (/rect\(0(px)?,? 0(px)?,? 0(px)?,? 0(px)?\)/.test(s.clip) || /inset\(50%\)/.test(s.clipPath)) return true;
      if ((s.position === "absolute" || s.position === "fixed") && (r.right < -500 || r.bottom < -500)) return true;
    }
    return false;
  };
  const bump = (map, key, n = 1) => {
    if (!key) return;
    map.set(key, (map.get(key) || 0) + n);
  };
  const top = (map, n) =>
    Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
      .map(([k]) => k);
  // 颜色统一转成 hex(+ 透明度)。Chrome 对 Tailwind v4 / color-mix 的计算值会给 oklab()/oklch(),这里一并转换
  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const gamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
  const oklabToRgb = (L, a, b) => {
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.291485548 * b;
    const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
    return [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ].map((c) => Math.round(clamp01(gamma(clamp01(c))) * 255));
  };
  // CIELAB(D50)→ 线性 sRGB,Chrome 对 Tailwind v4 的部分颜色会给 lab()/lch()
  const labToRgb = (L, a, b) => {
    const fy = (L + 16) / 116, fx = fy + a / 500, fz = fy - b / 200;
    const inv = (t) => (t ** 3 > 0.008856 ? t ** 3 : (116 * t - 16) / 903.3);
    const X = inv(fx) * 0.9504559, Y = (L > 8 ? fy ** 3 : L / 903.3), Z = inv(fz) * 1.0890578;
    return [
      3.1338561 * X - 1.6168667 * Y - 0.4906146 * Z,
      -0.9787684 * X + 1.9161415 * Y + 0.033454 * Z,
      0.0719453 * X - 0.2289914 * Y + 1.4052427 * Z,
    ].map((c) => Math.round(clamp01(gamma(clamp01(c))) * 255));
  };
  const parseColor = (str) => {
    if (!str) return null;
    const m = str.match(/^(rgba?|oklab|oklch|lab|lch|color)\(([^)]+)\)/);
    if (!m) return null;
    const fn = m[1];
    let body = m[2].trim();
    let alpha = 1;
    if (body.includes("/")) {
      const [c, a] = body.split("/");
      body = c.trim();
      alpha = a.trim().endsWith("%") ? parseFloat(a) / 100 : parseFloat(a);
    }
    const nums = body.replace(/^[a-z][a-z0-9-]*\s+/, "").split(/[\s,]+/).filter(Boolean);
    const num = (v, pct = 1) => (v.endsWith("%") ? (parseFloat(v) / 100) * pct : parseFloat(v));
    let rgb;
    if (fn === "rgb" || fn === "rgba") {
      rgb = nums.slice(0, 3).map((v) => Math.round(num(v, 255)));
      if (nums[3] !== undefined) alpha = num(nums[3]);
    } else if (fn === "oklab") {
      rgb = oklabToRgb(num(nums[0]), num(nums[1], 0.4), num(nums[2], 0.4));
    } else if (fn === "oklch") {
      const L = num(nums[0]), C = num(nums[1], 0.4), h = ((parseFloat(nums[2]) || 0) * Math.PI) / 180;
      rgb = oklabToRgb(L, C * Math.cos(h), C * Math.sin(h));
    } else if (fn === "lab") {
      rgb = labToRgb(num(nums[0], 100), num(nums[1], 125), num(nums[2], 125));
    } else if (fn === "lch") {
      const L = num(nums[0], 100), C = num(nums[1], 150), h = ((parseFloat(nums[2]) || 0) * Math.PI) / 180;
      rgb = labToRgb(L, C * Math.cos(h), C * Math.sin(h));
    } else {
      rgb = nums.slice(0, 3).map((v) => Math.round(num(v) * 255));
    }
    if (rgb.some((c) => Number.isNaN(c))) return null;
    return { rgb, alpha: Number.isNaN(alpha) ? 1 : alpha };
  };
  const transparent = (c) => {
    if (!c || c === "transparent") return true;
    const p = parseColor(c);
    return p ? p.alpha <= 0.01 : false;
  };
  const toHex = (str) => {
    const p = parseColor(str);
    if (!p) return str;
    const h = (n) => n.toString(16).padStart(2, "0");
    const hex = "#" + p.rgb.map(h).join("");
    return p.alpha < 1 ? `${hex} @${Math.round(p.alpha * 100)}%` : hex;
  };
  const normRadius = (r) => (parseFloat(r) > 1000 ? "9999px" : r);
  // 把一段 CSS 文本(渐变、阴影)里的颜色都换成 hex
  const hexify = (str) => (str || "").replace(/(rgba?|oklab|oklch|lab|lch|color)\([^()]*\)/g, (m) => toHex(m));
  const family = (s) => (s.fontFamily || "").split(",")[0].replace(/['"]/g, "").trim();
  const typeOf = (el) => {
    const s = cs(el);
    return { size: s.fontSize, weight: s.fontWeight, lineHeight: s.lineHeight, letterSpacing: s.letterSpacing, family: family(s) };
  };
  const textLen = (el) => (el.textContent || "").trim().length;
  const avg = (arr) => (arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0);
  const px = (v) => Math.round(parseFloat(v) || 0);

  // ---------- 收集已渲染元素 ----------
  const all = document.body ? document.body.querySelectorAll("*") : [];
  const els = [];
  for (let i = 0; i < all.length && els.length < MAX_ELEMENTS; i++) if (isRendered(all[i])) els.push(all[i]);

  // ---------- tokens ----------
  const cssVars = {};
  let reducedMotion = false;
  let focusVisible = false;
  const keyframeNames = new Set();
  const hoverRules = []; // { selectors: [去掉 :hover 的选择器], css }
  let hoverAccessible = false;
  const walkRules = (rules) => {
    for (const rule of rules) {
      if (rule.cssRules && rule.cssRules.length && rule.type !== CSSRule.KEYFRAMES_RULE) {
        walkRules(rule.cssRules);
        continue;
      }
      const text = rule.cssText || "";
      if (rule.type === CSSRule.KEYFRAMES_RULE && keyframeNames.size < 20) keyframeNames.add(rule.name);
      if (text.includes("prefers-reduced-motion")) reducedMotion = true;
      if (text.includes(":focus-visible")) focusVisible = true;
      if (!rule.style || !rule.selectorText) continue;
      if (/^(:root|html|body)$/.test(rule.selectorText)) {
        for (let i = 0; i < rule.style.length && Object.keys(cssVars).length < 60; i++) {
          const name = rule.style[i];
          if (name.startsWith("--")) cssVars[name] = rule.style.getPropertyValue(name).trim().slice(0, 80);
        }
      }
      if (rule.selectorText.includes(":hover") && hoverRules.length < 400) {
        const selectors = rule.selectorText
          .split(",")
          .map((x) => x.trim())
          .filter((x) => x.includes(":hover"))
          .map((x) => x.replace(/:hover/g, "").trim());
        if (selectors.length && rule.style.cssText) hoverRules.push({ selectors, css: rule.style.cssText.slice(0, 240) });
      }
    }
  };
  try {
    for (const sheet of document.styleSheets) {
      let rules;
      try {
        rules = sheet.cssRules;
      } catch (_) {
        continue; // 跨域样式表
      }
      hoverAccessible = true;
      walkRules(rules);
    }
  } catch (_) {}
  // 某个元素的悬停变化:找所有去掉 :hover 后仍匹配它的规则
  const hoverOf = (el) => {
    const out = [];
    for (const r of hoverRules) {
      for (const sel of r.selectors) {
        try {
          if (sel && el.matches(sel)) {
            out.push(r.css);
            break;
          }
        } catch (_) {}
      }
      if (out.length >= 6) break;
    }
    return out;
  };

  const bg = new Map();
  const fg = new Map();
  const border = new Map();
  const families = new Map();
  const radii = new Map();
  const shadows = new Map();
  const transitions = new Map();
  const animations = new Map();
  const gradients = new Map();
  const backdrops = new Map();
  const maxWidths = new Map();

  for (const el of els) {
    const s = cs(el);
    const r = rect(el);
    const area = Math.max(0, r.width * r.height);
    if (!transparent(s.backgroundColor)) bump(bg, s.backgroundColor, area);
    if (Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim()) && !isVisuallyHidden(el)) {
      bump(fg, s.color, textLen(el));
      bump(families, family(s), textLen(el));
    }
    if (s.borderStyle !== "none" && px(s.borderWidth) > 0 && !transparent(s.borderColor)) bump(border, s.borderColor);
    if (s.borderRadius && s.borderRadius !== "0px") bump(radii, normRadius(s.borderRadius));
    if (s.boxShadow && s.boxShadow !== "none") bump(shadows, hexify(s.boxShadow).slice(0, 160));
    if (s.transitionDuration && s.transitionDuration !== "0s") bump(transitions, `${s.transitionProperty} ${s.transitionDuration} ${s.transitionTimingFunction}`.slice(0, 120));
    if (s.animationName && s.animationName !== "none") bump(animations, `${s.animationName} ${s.animationDuration} ${s.animationTimingFunction} ${s.animationIterationCount}`.slice(0, 120));
    if (s.backgroundImage && s.backgroundImage.includes("gradient")) bump(gradients, hexify(s.backgroundImage).slice(0, 220));
    const bf = s.backdropFilter || s.webkitBackdropFilter;
    if (bf && bf !== "none") bump(backdrops, bf);
    if (/^\d+(\.\d+)?px$/.test(s.maxWidth) && parseFloat(s.maxWidth) > 400 && r.width > vw * 0.5 && r.width < vw) bump(maxWidths, s.maxWidth);
  }

  const accent = new Map();
  document.querySelectorAll("button, a, [role='button']").forEach((el) => {
    if (!isRendered(el)) return;
    const s = cs(el);
    if (!transparent(s.backgroundColor)) bump(accent, s.backgroundColor);
  });

  const pick = (sel) => {
    const el = Array.from(document.querySelectorAll(sel)).find(isRendered);
    return el ? typeOf(el) : null;
  };
  const paragraphs = Array.from(document.querySelectorAll("main p, article p, section p, p")).filter(isRendered);
  const bodyEl = paragraphs.find((p) => textLen(p) > 40) || paragraphs.find((p) => textLen(p) > 12) || null;
  const smallEl = Array.from(document.querySelectorAll("footer *, small, [class*='caption']")).find((e) => isRendered(e) && textLen(e) > 3 && px(cs(e).fontSize) < 14);
  const container = Array.from(document.querySelectorAll("main, header > *, section > *, [class*='container'], [class*='wrapper']")).find((e) => {
    if (!isRendered(e)) return false;
    const w = rect(e).width;
    return w > vw * 0.5 && w < vw - 16;
  });

  const tokens = {
    cssVars,
    pageBackground: (() => {
      const bodyBg = document.body ? cs(document.body).backgroundColor : null;
      if (!transparent(bodyBg)) return toHex(bodyBg);
      const htmlBg = cs(document.documentElement).backgroundColor;
      if (!transparent(htmlBg)) return toHex(htmlBg);
      return top(bg, 1).map(toHex)[0] || "#ffffff";
    })(),
    backgroundColors: top(bg, 8).map(toHex),
    textColors: top(fg, 6).map(toHex),
    accentColors: top(accent, 5).map(toHex),
    borderColors: top(border, 4).map(toHex),
    fonts: {
      families: top(families, 4),
      googleFonts: Boolean(document.querySelector("link[href*='fonts.googleapis.com'], link[href*='fonts.gstatic.com']")),
      fontFaceNames: Array.from(new Set(Array.from(document.fonts || []).map((f) => f.family))).slice(0, 8),
    },
    type: {
      h1: pick("h1"),
      h2: pick("h2"),
      h3: pick("h3"),
      h4: pick("h4"),
      body: bodyEl ? typeOf(bodyEl) : null,
      small: smallEl ? typeOf(smallEl) : null,
      button: pick("button, a[class*='btn'], a[class*='button']"),
    },
    containerMaxWidth: top(maxWidths, 1)[0] || (container ? Math.round(rect(container).width) + "px" : "none"),
    containerPaddingX: container ? cs(container).paddingLeft : null,
    radii: top(radii, 6),
    shadows: top(shadows, 4),
  };

  // ---------- nav ----------
  const navEl =
    Array.from(document.querySelectorAll("header, nav, [role='banner'], [role='navigation']")).find((e) => isRendered(e) && rect(e).top < 200) ||
    els.find((e) => {
      const s = cs(e);
      const r = rect(e);
      return (s.position === "fixed" || s.position === "sticky") && r.top < 100 && r.height >= 40 && r.height <= 120 && r.width >= vw * 0.6 && e.querySelectorAll("a").length >= 2;
    }) || null;
  let nav = { present: false };
  if (navEl) {
    const s = cs(navEl);
    const links = Array.from(navEl.querySelectorAll("a")).filter(isRendered);
    const paths = [];
    const seen = new Set();
    const skip = /\/(login|logout|signup|sign-in|register|auth|account|checkout|cart|password)\b/i;
    for (const a of links) {
      try {
        const u = new URL(a.href);
        if (u.hostname !== location.hostname || skip.test(u.pathname) || seen.has(u.pathname) || u.pathname === "/") continue;
        seen.add(u.pathname);
        paths.push(u.pathname);
      } catch (_) {}
    }
    const logo = navEl.querySelector("a img, a svg, a[class*='logo'], [class*='logo']");
    nav = {
      present: true,
      height: Math.round(rect(navEl).height),
      position: s.position,
      backdropFilter: s.backdropFilter || s.webkitBackdropFilter || "none",
      background: toHex(s.backgroundColor),
      linkCount: links.length,
      visibleLinks: links.filter((a) => rect(a).width > 0 && rect(a).top < 120).length,
      hasMenuButton: Boolean(Array.from(navEl.querySelectorAll("button")).find((b) => /menu|nav|open|toggle|☰/i.test(b.getAttribute("aria-label") || b.className || "") && isRendered(b))),
      hasCta: Boolean(Array.from(navEl.querySelectorAll("a, button")).find((b) => isRendered(b) && !transparent(cs(b).backgroundColor))),
      logoType: logo ? (logo.tagName === "IMG" ? "img" : logo.tagName === "svg" ? "svg" : "text") : "text",
      linkPaths: paths.slice(0, 8),
    };
  }

  // ---------- sections ----------
  // 区块候选:够高、够宽、不是固定定位的背景/遮罩、不是媒体元素
  const blocky = (e) =>
    isRendered(e) &&
    !/^(video|img|canvas|svg|iframe|picture|script|style)$/i.test(e.tagName) &&
    cs(e).position !== "fixed" &&
    !e.closest("[data-s2t-ignore]") && // 预览页的舞台 / 填充层(功能区模板用)不算区块
    rect(e).height >= 80 &&
    rect(e).width >= vw * 0.6;
  // Framer 等站点把区块包在 display:contents 的层里(自身 0×0),取子元素时要穿透这一层
  const kidsOf = (e) => Array.from(e.children).flatMap((k) => (cs(k).display === "contents" ? kidsOf(k) : [k]));
  const dedupe = (list) => list.filter((e) => !list.some((o) => o !== e && o.contains(e)));
  // 一个候选比视口还高、而且里面有 ≥2 个够高的子块,说明它只是包裹层,往下拆
  const expand = (list, depth) => {
    const out = [];
    for (let e of list) {
      let kids = kidsOf(e).filter(blocky);
      // 穿过只有一个子块的包裹层
      let hops = 0;
      while (kids.length === 1 && rect(kids[0]).height >= rect(e).height * 0.8 && hops < 6) {
        e = kids[0];
        kids = kidsOf(e).filter(blocky);
        hops++;
      }
      if (depth < 8 && rect(e).height > vh * 1.1 && kids.length >= 2) out.push(...expand(kids, depth + 1));
      else out.push(e);
    }
    return out;
  };
  document.querySelectorAll("[data-s2t]").forEach((e) => e.removeAttribute("data-s2t"));
  const candidates = dedupe(
    Array.from(document.querySelectorAll("header, nav, footer, section, main > *, body > div > *, [class*='section' i]")).filter(blocky),
  );
  const flat = dedupe(expand(candidates, 0));
  flat.sort((a, b) => rect(a).top - rect(b).top);
  // 同一位置、同一高度的两个元素(绝对定位的叠层)只留第一个
  for (let i = flat.length - 1; i > 0; i--) {
    const a = rect(flat[i - 1]), b = rect(flat[i]);
    if (Math.abs(a.top - b.top) < 4 && Math.abs(a.height - b.height) < 4) flat.splice(i, 1);
  }
  // 包裹层只有一个撑满的子块时(如 div > footer),用子块,拿到更准的语义标签
  const unwrapSingle = (e) => {
    for (let i = 0; i < 4; i++) {
      const kids = kidsOf(e).filter(blocky);
      if (kids.length === 1 && rect(kids[0]).height >= rect(e).height * 0.9) e = kids[0];
      else break;
    }
    return e;
  };
  const sections = flat.slice(0, 14).map((outer, index) => {
    const el = unwrapSingle(outer);
    el.setAttribute("data-s2t", String(index));
    const s = cs(el);
    const r = rect(el);
    const q = (sel) => Array.from(el.querySelectorAll(sel)).filter(isRendered);
    const h1 = q("h1"), h2 = q("h2"), h3 = q("h3"), ps = q("p"), imgs = q("img, video, picture");
    const btns = q("button, a[class*='btn'], a[class*='button'], [role='button']");
    const inputs = q("input, textarea, select");
    const icons = q("svg").filter((x) => rect(x).width <= 48 && rect(x).height <= 48);
    const cards = q("*").filter((x) => {
      const xs = cs(x);
      const xr = rect(x);
      return x.children.length > 0 && xr.width > 160 && xr.width < 720 && xr.height > 80 && xr.height < 720 && parseFloat(xs.borderRadius) > 0 &&
        (xs.boxShadow !== "none" || (px(xs.borderWidth) > 0 && xs.borderStyle !== "none") || !transparent(xs.backgroundColor));
    }).filter((x, i, arr) => !arr.some((o) => o !== x && o.contains(x)));

    // 布局:找第一个多列的 grid / flex-row
    let layout = { display: "block", columns: 1, gap: "0px", maxWidth: null, align: s.textAlign };
    for (const x of [el, ...q("*")].slice(0, 400)) {
      const xs = cs(x);
      if (xs.display === "grid") {
        const cols = xs.gridTemplateColumns.split(/\s+(?![^()]*\))/).filter(Boolean);
        if (cols.length >= 2 && rect(x).width > vw * 0.4) {
          layout = { display: "grid", columns: cols.length, gap: xs.gap, maxWidth: xs.maxWidth, align: s.textAlign };
          break;
        }
      }
      if (xs.display === "flex" && xs.flexDirection.startsWith("row") && x.children.length >= 2 && rect(x).width > vw * 0.4) {
        const kids = Array.from(x.children).filter(isRendered);
        const widths = kids.map((k) => rect(k).width);
        if (kids.length >= 2 && Math.max(...widths) - Math.min(...widths) < 80) {
          layout = { display: "flex", columns: kids.length, gap: xs.gap, maxWidth: xs.maxWidth, align: s.textAlign };
          break;
        }
      }
    }

    const tag = el.tagName.toLowerCase();
    const text = (el.textContent || "");
    // 规则只给一个猜测,最终角色由第 2 步看每个区块的截图定
    let role = "other";
    let confidence = "low";
    const cls = (typeof el.className === "string" ? el.className : "") + " " + el.id;
    if (tag === "nav" || (tag === "header" && (r.height < 160 || q("a").length >= 3)) || (index === 0 && r.height < 140)) { role = "nav"; confidence = "high"; }
    else if (tag === "footer" || el.querySelector("footer") || (index === flat.length - 1 && flat.length >= 3 && q("a").length >= 6)) { role = "footer"; confidence = "high"; } // 「最后一块且链接多」只在页面有 ≥ 3 块时才算页脚:功能区模板的预览只有一块,不能按位置判
    else if (h1.length && index <= 2) { role = "hero"; confidence = "high"; }
    else if (q("details, [aria-expanded]").length >= 3 || /faq|frequently/i.test(cls)) { role = "faq"; confidence = "medium"; }
    else if ((text.match(/[$€£¥]\s?\d/g) || []).length >= 2 || /pricing|price/i.test(cls)) { role = "pricing"; confidence = "medium"; }
    else if (q("blockquote").length || /testimonial|review|quote/i.test(cls)) { role = "testimonials"; confidence = "medium"; }
    else if (r.height < 1500 && q("h2, h3, p, span, div").filter((x) => /^[+\d][\d.,]*\s?[%+kKmM×x]?$/.test((x.textContent || "").trim()) && px(cs(x).fontSize) >= 28).length >= 2) role = "stats";
    else if (inputs.length && btns.length && r.height < 600) role = "cta";
    else if (cards.length >= 3 && imgs.length >= 3) role = "grid";
    else if (h3.length >= 3 || (cards.length >= 3 && icons.length >= 3)) role = "features";
    else if (h2.length && btns.length && ps.length <= 2 && r.height < 500) role = "cta";
    else if (h2.length) role = "content";

    const sampleBtn = btns[0] ? cs(btns[0]) : null;
    return {
      index,
      tag,
      roleGuess: role,
      confidence,
      // 比 2.5 屏还高的块多半是几个区块没拆开,第 2 步看截图手动拆
      tooTall: r.height > vh * 2.5,
      top: Math.round(r.top + window.scrollY),
      height: Math.round(r.height),
      background: toHex(s.backgroundColor),
      color: toHex(s.color),
      paddingY: `${s.paddingTop} / ${s.paddingBottom}`,
      paddingX: s.paddingLeft,
      textAlign: (h1[0] || h2[0]) ? cs(h1[0] || h2[0]).textAlign : s.textAlign,
      layout,
      counts: { h1: h1.length, h2: h2.length, h3: h3.length, p: ps.length, buttons: btns.length, links: q("a").length, images: imgs.length, icons: icons.length, inputs: inputs.length, cards: cards.length, items: q("li").length },
      textLengths: { h1: h1[0] ? textLen(h1[0]) : 0, h2: h2[0] ? textLen(h2[0]) : 0, h3: avg(h3.map(textLen)), pAvg: avg(ps.map(textLen)), buttonAvg: avg(btns.map(textLen)) },
      headingSize: { h1: h1[0] ? cs(h1[0]).fontSize : null, h2: h2[0] ? cs(h2[0]).fontSize : null, h3: h3[0] ? cs(h3[0]).fontSize : null },
      images: imgs.slice(0, 6).map((im) => {
        const ir = rect(im);
        return { ratio: ir.height ? (ir.width / ir.height).toFixed(2) + ":1" : null, widthPct: Math.round((ir.width / vw) * 100), rounded: cs(im).borderRadius };
      }),
      cards: cards.length
        ? (() => {
            const c = cs(cards[0]);
            return { count: cards.length, radius: normRadius(c.borderRadius), background: toHex(c.backgroundColor), border: px(c.borderWidth) ? `${c.borderWidth} ${toHex(c.borderColor)}` : "none", shadow: c.boxShadow === "none" ? "none" : hexify(c.boxShadow).slice(0, 120), paddingAvg: c.padding };
          })()
        : null,
      effects: {
        gradient: hexify([el, ...q("*").slice(0, 200)].map((x) => cs(x).backgroundImage).find((b) => b && b.includes("gradient")) || "") || null,
        backdropFilter: [el, ...q("*").slice(0, 200)].map((x) => cs(x).backdropFilter || cs(x).webkitBackdropFilter).find((b) => b && b !== "none") || null,
        // 有动画,或者有针对 opacity/transform 的过渡(揭示动画结束后 transform 可能是 none,也可能是单位矩阵,两种都算)
        animated: q("*").slice(0, 300).some((x) => {
          const s = cs(x);
          if (s.animationName !== "none") return true;
          if (s.transitionDuration.split(",").every((d) => parseFloat(d) === 0)) return false;
          return s.transform !== "none" || /(^|,\s*)(opacity|transform)\b/.test(s.transitionProperty);
        }),
      },
      sampleButton: sampleBtn ? { height: Math.round(rect(btns[0]).height), background: toHex(sampleBtn.backgroundColor), radius: normRadius(sampleBtn.borderRadius) } : null,
      cardHover: cards[0] ? { transition: cs(cards[0]).transition.slice(0, 120), hover: hoverOf(cards[0]) } : null,
    };
  });

  // ---------- buttons ----------
  const btnGroups = new Map();
  document.querySelectorAll("button, a, [role='button']").forEach((el) => {
    if (!isRendered(el)) return;
    const s = cs(el);
    const r = rect(el);
    if (transparent(s.backgroundColor) && px(s.borderWidth) === 0) return;
    if (r.height < 28 || r.height > 72 || r.width < 60 || r.width > 400) return;
    const key = `${s.backgroundColor}|${s.borderRadius}`;
    const g = btnGroups.get(key) || { height: Math.round(r.height), paddingX: s.paddingLeft, radius: normRadius(s.borderRadius), background: toHex(s.backgroundColor), color: toHex(s.color), fontSize: s.fontSize, fontWeight: s.fontWeight, border: px(s.borderWidth) ? `${s.borderWidth} ${toHex(s.borderColor)}` : "none", transition: s.transition.slice(0, 120), count: 0, el };
    g.count++;
    btnGroups.set(key, g);
  });
  const groups = Array.from(btnGroups.values()).sort((a, b) => b.count - a.count);
  const strip = (g) => {
    if (!g) return null;
    const { el, ...rest } = g;
    return rest;
  };
  const buttons = { primary: strip(groups[0]), secondary: strip(groups[1]) };

  // ---------- 悬停(从样式表读 :hover 规则,不用真的把鼠标移上去) ----------
  const navLink = navEl ? Array.from(navEl.querySelectorAll("a")).find((a) => isRendered(a) && transparent(cs(a).backgroundColor)) : null;
  const hoverTargets = [
    groups[0] && { kind: "primary-button", el: groups[0].el },
    groups[1] && { kind: "secondary-button", el: groups[1].el },
    navLink && { kind: "nav-link", el: navLink },
  ].filter(Boolean);
  const interactions = {
    hoverAccessible,
    targets: hoverTargets.map((t) => ({ kind: t.kind, transition: cs(t.el).transition.slice(0, 120), hover: hoverOf(t.el) })),
  };

  return {
    url: location.href,
    title: document.title.slice(0, 80),
    viewport: { width: vw, height: vh },
    pageHeight: document.documentElement.scrollHeight,
    tokens,
    nav,
    sections,
    buttons,
    interactions,
    effects: {
      animations: top(animations, 8),
      transitions: top(transitions, 6),
      gradients: top(gradients, 6),
      backdropFilters: top(backdrops, 4),
      keyframeNames: Array.from(keyframeNames),
    },
    signals: { reducedMotion, focusVisible, darkScheme: (() => { const m = cs(document.documentElement).colorScheme; return m === "dark" || (document.body && cs(document.body).backgroundColor && toHex(cs(document.body).backgroundColor) < "#808080"); })() },
  };
}
