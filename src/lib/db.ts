import postgres from "postgres";

// 标准 Postgres 连接(Neon 现在用,以后换 AWS 只改 DATABASE_URL)
// postgres() 不会立刻连接,第一次查询时才连;开发热更新会重复执行模块,所以缓存在 globalThis 上
const g = globalThis as unknown as { __sql?: postgres.Sql };

export const sql: postgres.Sql = (g.__sql ??= postgres(process.env.DATABASE_URL ?? "", { max: 1, prepare: false }));
