// 只读 zip 末尾的中央目录,列出里面的文件名,不解压、不读文件内容。
// 浏览器用 File.slice 读,服务端用对象存储的 Range 读,100MB 的包也只读几十 KB 到几 MB。

/** 读 [start, end) 这一段 */
export type ReadRange = (start: number, end: number) => Promise<Uint8Array>;

/** 不是 zip、已损坏,或目录大得不正常 */
export class ZipDirectoryError extends Error {}

const EOCD = 0x06054b50;
const EOCD_BYTES = 22;
const MAX_COMMENT = 0xffff;
const ZIP64_LOCATOR = 0x07064b50;
const ZIP64_LOCATOR_BYTES = 20;
const ZIP64_EOCD = 0x06064b50;
const ZIP64_EOCD_BYTES = 56;
const ENTRY = 0x02014b50;
const ENTRY_BYTES = 46;
/** 服务端函数内存有限;正常整站包几千个文件也就几百 KB */
const MAX_DIRECTORY_BYTES = 16 * 1024 * 1024;

const view = (b: Uint8Array) => new DataView(b.buffer, b.byteOffset, b.byteLength);

async function readExactly(read: ReadRange, size: number, start: number, length: number) {
  if (start < 0 || start + length > size) throw new ZipDirectoryError("range outside file");
  const bytes = await read(start, start + length);
  if (bytes.length !== length) throw new ZipDirectoryError("short read");
  return bytes;
}

async function locate(size: number, read: ReadRange): Promise<{ offset: number; length: number }> {
  if (size < EOCD_BYTES) throw new ZipDirectoryError("too small");
  const tailStart = Math.max(0, size - EOCD_BYTES - MAX_COMMENT - ZIP64_LOCATOR_BYTES);
  const tail = view(await readExactly(read, size, tailStart, size - tailStart));
  let at = tail.byteLength - EOCD_BYTES;
  while (at >= 0 && tail.getUint32(at, true) !== EOCD) at--;
  if (at < 0) throw new ZipDirectoryError("no end of central directory");

  const count = tail.getUint16(at + 10, true);
  const length = tail.getUint32(at + 12, true);
  const offset = tail.getUint32(at + 16, true);
  if (count !== 0xffff && length !== 0xffffffff && offset !== 0xffffffff) return { offset, length };

  const locator = at - ZIP64_LOCATOR_BYTES;
  if (locator < 0 || tail.getUint32(locator, true) !== ZIP64_LOCATOR) return { offset, length };
  const recordAt = Number(tail.getBigUint64(locator + 8, true));
  const record = view(await readExactly(read, size, recordAt, ZIP64_EOCD_BYTES));
  if (record.getUint32(0, true) !== ZIP64_EOCD) throw new ZipDirectoryError("bad zip64 record");
  return { length: Number(record.getBigUint64(40, true)), offset: Number(record.getBigUint64(48, true)) };
}

export async function zipEntryNames(size: number, read: ReadRange): Promise<string[]> {
  const { offset, length } = await locate(size, read);
  if (length > MAX_DIRECTORY_BYTES) throw new ZipDirectoryError("central directory too large");
  if (length === 0) return [];
  const bytes = await readExactly(read, size, offset, length);
  const dir = view(bytes);
  const decoder = new TextDecoder();
  const names: string[] = [];
  let at = 0;
  while (at < length) {
    if (at + ENTRY_BYTES > length || dir.getUint32(at, true) !== ENTRY) throw new ZipDirectoryError("bad directory entry");
    const nameEnd = at + ENTRY_BYTES + dir.getUint16(at + 28, true);
    if (nameEnd > length) throw new ZipDirectoryError("bad directory entry");
    names.push(decoder.decode(bytes.subarray(at + ENTRY_BYTES, nameEnd)));
    at = nameEnd + dir.getUint16(at + 30, true) + dir.getUint16(at + 32, true);
  }
  return names;
}
