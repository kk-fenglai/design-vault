/** 结构化数据(schema.org JSON-LD),服务端输出到 HTML 里给搜索引擎和 AI 读 */
export function JsonLd({ data }: { data: unknown }) {
  // 转义 <,防止内容里的 </script> 提前结束标签
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
