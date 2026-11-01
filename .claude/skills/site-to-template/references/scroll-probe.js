// 滚动探针:一边把页面从头滚到底、再滚回顶,一边记录哪些元素在滚动过程中「出现」了
// (opacity 从 <1 变成 1、transform 从位移变成 none),也就是滚动触发的入场动画。
// 同时顺带触发懒加载,所以要在 extract.js 之前跑。
//
// 用法:把整个文件作为 function 参数传给 mcp__playwright__browser_evaluate(它是 async 函数,工具会等它跑完)。
//
// 返回:
// {
//   pageHeight,
//   reveals: [{ top, count, tags, from: { opacity, transform }, transition, animation }],
//       // 按页面纵向位置分组(每 ~300px 一组):多少个元素在这附近被揭示、揭示前的初始状态、过渡参数
//   sticky: [{ tag, top, height }],        // 粘性元素(吸顶栏、侧栏)
//   scrollDriven: number,                   // 用 animation-timeline: scroll()/view() 的元素数
//   marquee: number,                        // 无限循环平移的元素数(logo 走马灯之类)
//   parallaxHint: boolean,                  // 有元素的 transform 随滚动连续变化(不是一次性揭示)
// }

async () => {
  const cs = (el) => getComputedStyle(el);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const vh = window.innerHeight;
  window.scrollTo(0, 0);
  await wait(300);

  // 候选:有过渡/动画/初始透明/初始位移的元素(最多 3000 个)
  const all = document.body.querySelectorAll("*");
  const watched = [];
  for (let i = 0; i < all.length && watched.length < 3000; i++) {
    const el = all[i];
    const s = cs(el);
    if (s.display === "none") continue;
    const r = el.getBoundingClientRect();
    if (r.width < 20 || r.height < 20) continue;
    const interesting =
      parseFloat(s.opacity) < 1 ||
      (s.transform !== "none" && s.transform !== "matrix(1, 0, 0, 1, 0, 0)") ||
      s.transitionDuration !== "0s" ||
      s.animationName !== "none";
    if (!interesting) continue;
    watched.push({ el, opacity: parseFloat(s.opacity), transform: s.transform, changes: 0, lastTransform: s.transform });
  }

  const revealed = new Map(); // el -> info
  let parallaxHint = false;
  const H = document.documentElement.scrollHeight;
  for (let y = 0; y <= H; y += Math.round(vh * 0.6)) {
    window.scrollTo(0, y);
    await wait(260);
    for (const w of watched) {
      const s = cs(w.el);
      const op = parseFloat(s.opacity);
      const tf = s.transform;
      if (!revealed.has(w.el) && ((w.opacity < 1 && op >= 0.99) || (w.transform !== tf && (tf === "none" || tf === "matrix(1, 0, 0, 1, 0, 0)")))) {
        const r = w.el.getBoundingClientRect();
        revealed.set(w.el, {
          top: Math.round(r.top + window.scrollY),
          tag: w.el.tagName.toLowerCase(),
          from: { opacity: w.opacity, transform: w.transform },
          transition: `${s.transitionProperty} ${s.transitionDuration} ${s.transitionTimingFunction} ${s.transitionDelay}`.slice(0, 140),
          animation: s.animationName !== "none" ? `${s.animationName} ${s.animationDuration} ${s.animationTimingFunction}` : null,
        });
      }
      if (tf !== w.lastTransform) {
        w.changes++;
        w.lastTransform = tf;
        if (w.changes >= 4) parallaxHint = true; // 每一步都在变,说明是跟随滚动的连续变化
      }
    }
  }
  window.scrollTo(0, 0);
  await wait(400);

  // 按纵向位置分组
  const groups = [];
  for (const info of Array.from(revealed.values()).sort((a, b) => a.top - b.top)) {
    const g = groups[groups.length - 1];
    if (g && info.top - g.top < 300) {
      g.count++;
      if (!g.tags.includes(info.tag) && g.tags.length < 5) g.tags.push(info.tag);
    } else {
      groups.push({ top: info.top, count: 1, tags: [info.tag], from: info.from, transition: info.transition, animation: info.animation });
    }
  }

  const sticky = [];
  let scrollDriven = 0;
  let marquee = 0;
  for (let i = 0; i < all.length && i < 8000; i++) {
    const el = all[i];
    const s = cs(el);
    if (s.position === "sticky") {
      const r = el.getBoundingClientRect();
      if (r.width > 100 && sticky.length < 8) sticky.push({ tag: el.tagName.toLowerCase(), top: s.top, height: Math.round(r.height) });
    }
    const tl = s.animationTimeline;
    if (tl && tl !== "auto" && tl !== "none") scrollDriven++;
    if (s.animationIterationCount === "infinite" && s.animationName !== "none" && /translate|scroll|marquee|slide/i.test(s.animationName)) marquee++;
  }

  return { pageHeight: H, reveals: groups.slice(0, 20), sticky, scrollDriven, marquee, parallaxHint };
}
