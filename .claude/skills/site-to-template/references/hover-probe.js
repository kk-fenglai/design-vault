// 悬停探针(兜底用):extract.js 的 interactions.hoverAccessible 为 false(样式表跨域读不到)时,
// 真的把鼠标移上去,前后各读一次样式对比。
//
// 用法:先 browser_evaluate 一次拿「悬停前」,再 browser_hover 到目标元素,再 browser_evaluate 一次拿「悬停后」。
// 两次都把本文件作为 function 参数,并传 element + target(同一个选择器或 ref),工具会把元素作为参数传进来。
// 对比两次返回值里不同的字段,就是悬停变化。

(el) => {
  const s = getComputedStyle(el);
  const r = el.getBoundingClientRect();
  return {
    width: Math.round(r.width),
    height: Math.round(r.height),
    backgroundColor: s.backgroundColor,
    color: s.color,
    borderColor: s.borderColor,
    boxShadow: s.boxShadow,
    transform: s.transform,
    opacity: s.opacity,
    filter: s.filter,
    textDecoration: s.textDecorationLine,
    transition: `${s.transitionProperty} ${s.transitionDuration} ${s.transitionTimingFunction}`,
  };
}
