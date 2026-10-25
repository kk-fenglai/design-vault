-- Design Vault 表结构(Neon / 任何 Postgres 通用),可重复执行
create table if not exists items (
  id text primary key,
  -- ItemSummary 去掉 views / hasPrompt / hasSource / excerpt 后的字段
  meta jsonb not null,
  prompt text,
  source jsonb,
  views integer not null default 0,
  -- 该条目在对象存储里的文件总字节数(存储占用统计用)
  bytes bigint not null default 0,
  created_at timestamptz not null
);
create index if not exists items_created_at on items (created_at desc);

create table if not exists login_failures (
  ip text primary key,
  count integer not null default 0,
  locked_until timestamptz
);
