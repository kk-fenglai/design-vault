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

-- 用户(邮箱验证码登录);email 是规范化后的邮箱(防别名刷号),email_display 是用户输入的原样
create table if not exists users (
  id text primary key,
  email text not null unique,
  email_display text not null,
  invite_code text not null unique,
  invited_by text references users (id) on delete set null,
  -- 邀请成功后永久解锁全部模板的时间
  unlocked_at timestamptz,
  -- 用免费次数解锁的那个模板(只能用一次)
  free_item_id text,
  marketing_opt_in boolean not null default false,
  marketing_opt_in_at timestamptz,
  signup_ip text,
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);
create index if not exists users_invited_by on users (invited_by);
create index if not exists users_signup_ip on users (signup_ip, created_at);

-- 登录验证码(只存 HMAC 哈希)
create table if not exists login_codes (
  email text primary key,
  code_hash text not null,
  ip text,
  attempts integer not null default 0,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- 发验证码的记录,用来限制同一 IP 每小时的发送次数
create table if not exists code_sends (
  ip text not null,
  created_at timestamptz not null default now()
);
create index if not exists code_sends_ip on code_sends (ip, created_at);

-- 密码登录(2026-10-26):scrypt 哈希,格式 scrypt$<salt>$<key>;只用验证码注册、还没设密码的用户为空
alter table users add column if not exists password_hash text;

-- iOS App 的 Expo 推送令牌(2026-11-22):模板发布时按 locale 发中文或英文通知;user_id 跟着 App 当前登录的账号,退出后为空;
-- ip 只用来限制同一 IP 每小时新登记的令牌数;Expo 回执 DeviceNotRegistered 的令牌会被删除
create table if not exists push_tokens (
  token text primary key,
  user_id text references users (id) on delete set null,
  locale text not null default 'en',
  ip text,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
create index if not exists push_tokens_ip on push_tokens (ip, created_at);
