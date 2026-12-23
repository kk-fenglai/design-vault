/**
 * 最多 limit 个并行地处理 items。一个失败就中止:通知进行中的停下(signal),不再取下一个,
 * 等所有进行中的都结束后才抛出第一个错误,这样调用方清理时不会再有文件传上去。
 */
export async function runPool<T>(items: readonly T[], limit: number, run: (item: T, signal: AbortSignal) => Promise<void>): Promise<void> {
  const stop = new AbortController();
  let next = 0;
  const worker = async () => {
    while (next < items.length && !stop.signal.aborted) {
      try {
        await run(items[next++], stop.signal);
      } catch (err) {
        stop.abort(err);
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  if (stop.signal.aborted) throw stop.signal.reason;
}
