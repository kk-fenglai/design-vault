// 建表:node --env-file=.env.local scripts/db-init.mjs(可重复执行)
import { readFile } from "node:fs/promises";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL, { max: 1, onnotice: () => {} });
await sql.unsafe(await readFile(new URL("../db/schema.sql", import.meta.url), "utf8"));
console.log("schema ok");
await sql.end();
