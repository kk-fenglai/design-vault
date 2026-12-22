export interface PurgeSteps {
  /** 把这些模板转成草稿,返回实际存在的 id */
  hide(ids: string[]): Promise<string[]>;
  /** 删掉模板的所有文件;没有文件也算成功 */
  removeFiles(id: string): Promise<unknown>;
  /** 删掉模板的数据库记录 */
  removeRow(id: string): Promise<unknown>;
}

/**
 * 删除模板:先转草稿,再删文件,最后删记录。记录在,后台就还看得到这个模板,任何一步失败都能再删一次;
 * 记录没了,就说明文件已经删干净。各模板互不影响,没删完的放进 failed。
 */
export async function purgeItems(ids: string[], steps: PurgeSteps): Promise<{ removed: string[]; failed: string[] }> {
  const found = await steps.hide(ids);
  const removed: string[] = [];
  const failed: string[] = [];
  await Promise.all(
    found.map(async (id) => {
      try {
        await steps.removeFiles(id);
        await steps.removeRow(id);
        removed.push(id);
      } catch (err) {
        console.error("purgeItems", id, err instanceof Error ? `${err.name}: ${err.message}` : err);
        failed.push(id);
      }
    }),
  );
  return { removed, failed };
}
