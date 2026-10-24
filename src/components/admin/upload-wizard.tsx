"use client";

import { ArrowLeft, ArrowRight, Box, Check, CheckCircle2, FileEdit, ImagePlus, Loader2, Plus, Rocket, XCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { formatBytes } from "@/lib/format";
import { extOf, mediaTypeOf } from "@/lib/mime";
import { categoriesOf, type Scope, SCOPE_LABEL, SOURCE_LANGS, type SourceLang, type Status, type VaultItem } from "@/lib/types";
import { DropZone } from "./drop-zone";
import { type PreviewInput, SourcePicker } from "./source-picker";
import { compactField, field, ghostButton, Label, Panel, primaryButton, ProgressBar, Segmented, postForm } from "./ui";

const STEPS = ["网站来源", "基本信息", "提示词与源码"];

// docs/design-prompt-spec.md 第五节的检查清单摘要
const CHECKLIST = [
  "开场列出了全部依赖库(React、Tailwind v4、motion/react、lucide-react……)",
  "字体有 @font-face 原文或 Google Fonts 链接,并指定 Tailwind 变量",
  "每个特殊视觉效果都有可直接粘贴的 CSS",
  "每个外部素材都有完整 URL,或明确的占位说明",
  "每个区块都有容器类名、布局类名、逐字文案",
  "所有动画都有具体参数(时长、延迟、缓动)",
  "图标写 lucide 组件名和尺寸,logo 是完整 SVG",
  "没有形容词式描述、相对引用和二选一",
];

export function UploadWizard() {
  const [mode, setMode] = useState<"single" | "batch">("single");
  // 「再传一个」时换 key 重置向导
  const [round, setRound] = useState(0);

  return (
    <div className="space-y-5">
      <Segmented
        options={[
          { value: "single", label: "单个模板" },
          { value: "batch", label: "批量导入" },
        ]}
        value={mode}
        onChange={setMode}
      />
      {mode === "single" ? <SingleUpload key={round} onReset={() => setRound((r) => r + 1)} /> : <BatchUpload />}
    </div>
  );
}

function Steps({ current, onJump }: { current: number; onJump: (i: number) => void }) {
  return (
    <ol className="flex flex-wrap items-center gap-2 text-sm">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex items-center gap-2">
            <button
              type="button"
              disabled={!done}
              onClick={() => onJump(i)}
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors ${
                active ? "bg-white/15 text-white" : done ? "text-white/80 hover:bg-white/10" : "text-white/40"
              }`}
            >
              <span
                className={`flex size-5 items-center justify-center rounded-full text-[11px] ${
                  done ? "bg-emerald-400 text-black" : active ? "bg-white text-black" : "border border-white/30"
                }`}
              >
                {done ? <Check className="size-3" /> : i + 1}
              </span>
              {label}
            </button>
            {i < STEPS.length - 1 && <span className="h-px w-6 bg-white/15" />}
          </li>
        );
      })}
    </ol>
  );
}

function SingleUpload({ onReset }: { onReset: () => void }) {
  const [step, setStep] = useState(0);
  const [preview, setPreview] = useState<PreviewInput>({ kind: "none" });
  const [scope, setScope] = useState<Scope>("site");
  const [category, setCategory] = useState<string>(categoriesOf("site")[0]);
  const [title, setTitle] = useState("");
  const [titleTouched, setTitleTouched] = useState(false);
  const [tags, setTags] = useState("");
  const [description, setDescription] = useState("");
  const [cover, setCover] = useState<File[]>([]);
  const [model, setModel] = useState<File[]>([]);
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState("");
  const [lang, setLang] = useState<SourceLang>("tsx");
  const [busy, setBusy] = useState<Status | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const [done, setDone] = useState<VaultItem | null>(null);

  const isMedia = preview.kind === "file" && mediaTypeOf(preview.file.name) !== null;
  const hasContent = preview.kind !== "none" || prompt.trim() || code.trim();

  function pickPreview(next: PreviewInput) {
    setPreview(next);
    // 标题默认取文件名,用户改过就不再覆盖
    if (next.kind === "file" && !titleTouched) setTitle(next.title);
  }

  function pickScope(next: Scope) {
    setScope(next);
    setCategory(categoriesOf(next)[0]);
  }

  async function submit(status: Status) {
    if (!hasContent) return setError("请提供预览(文件或 HTML 代码),或填写提示词 / 源码");
    setBusy(status);
    setProgress(0);
    setError("");
    const form = new FormData();
    form.set("title", title.trim());
    form.set("scope", scope);
    form.set("category", category);
    form.set("tags", tags);
    form.set("description", description);
    form.set("status", status);
    form.set("prompt", prompt);
    form.set("sourceCode", code);
    form.set("sourceLang", lang);
    if (preview.kind === "file") form.set("file", preview.file);
    if (preview.kind === "html") form.set("htmlCode", preview.code);
    if (cover[0] && !isMedia) form.set("cover", cover[0]);
    if (model[0]) form.set("model", model[0]);
    try {
      setDone(await postForm<VaultItem>("/api/items", form, setProgress));
    } catch (err) {
      setError(err instanceof Error ? err.message : "上传失败");
    } finally {
      setBusy(null);
    }
  }

  if (done) {
    return (
      <Panel>
        <div className="flex flex-col items-center py-8 text-center">
          <CheckCircle2 className="size-10 text-emerald-400" />
          <h2 className="mt-4 text-xl font-semibold text-white">
            {done.status === "published" ? "已发布" : "已存为草稿"}:{done.title}
          </h2>
          <p className="mt-2 text-sm text-white/60">
            {done.status === "published" ? "前台已经可以看到这个模板。" : "草稿只有你能看到,补齐内容后在编辑页发布。"}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link href={`/admin/templates/${done.id}`} className={primaryButton}>
              <FileEdit className="size-4" /> 继续编辑
            </Link>
            <Link href={`/t/${done.id}`} target="_blank" className={ghostButton}>
              查看页面
            </Link>
            <button type="button" onClick={onReset} className={ghostButton}>
              <Plus className="size-4" /> 再传一个
            </button>
          </div>
        </div>
      </Panel>
    );
  }

  return (
    <div className="space-y-5">
      <Steps current={step} onJump={setStep} />

      {step === 0 && (
        <Panel title="第 1 步 · 网站从哪来" description="选一种来源;只有提示词或源码的话选「暂不提供」">
          <SourcePicker value={preview} onChange={pickPreview} />
          <div className="mt-5 flex justify-end">
            <button type="button" onClick={() => setStep(1)} className={primaryButton}>
              {preview.kind === "none" ? "跳过,下一步" : "下一步"} <ArrowRight className="size-4" />
            </button>
          </div>
        </Panel>
      )}

      {step === 1 && (
        <Panel title="第 2 步 · 基本信息" description="标题必填,其余可以之后在编辑页补">
          <div className="space-y-4">
            <div>
              <Label>类型</Label>
              <Segmented
                options={(["section", "site"] as const).map((s) => ({ value: s, label: SCOPE_LABEL[s] }))}
                value={scope}
                onChange={pickScope}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
              <div>
                <Label>标题</Label>
                <input
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setTitleTouched(true);
                  }}
                  placeholder="例如:Lumina 液态玻璃页脚"
                  className={field}
                />
              </div>
              <div>
                <Label>分类</Label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
                  {categoriesOf(scope).map((c) => (
                    <option key={c} className="bg-[#181818]">
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <Label hint="用逗号分隔">标签</Label>
              <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="暗色, 玻璃拟态, 3D" className={field} />
            </div>
            <div>
              <Label hint="可选">简介</Label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} placeholder="一句话说明这个模板" className={field} />
            </div>
            {!isMedia && (
              <div>
                <Label hint="可选;不传则卡片上直接缩放预览页面">封面</Label>
                <DropZone files={cover} onFiles={setCover} accept="image/*,video/mp4,video/webm" title="封面截图或录屏" hint="png / jpg / webp / mp4 / webm" icon={ImagePlus} compact />
              </div>
            )}
            <div>
              <Label hint="可选;访客可在详情页下载">3D 模型</Label>
              <DropZone files={model} onFiles={setModel} accept=".glb,.gltf,.fbx,.obj,.zip" title="选择 3D 模型" hint="glb / gltf / fbx / obj / zip" icon={Box} compact />
            </div>
          </div>
          <div className="mt-5 flex justify-between">
            <button type="button" onClick={() => setStep(0)} className={ghostButton}>
              <ArrowLeft className="size-4" /> 上一步
            </button>
            <button type="button" disabled={!title.trim()} onClick={() => setStep(2)} className={primaryButton}>
              下一步 <ArrowRight className="size-4" />
            </button>
          </div>
        </Panel>
      )}

      {step === 2 && (
        <div className="grid gap-5 xl:grid-cols-[1fr_300px]">
          <Panel title="第 3 步 · 提示词与源码" description="两者都可选;访客会一键复制交给 AI 构建">
            <div className="space-y-4">
              <div>
                <Label hint="按 docs/design-prompt-spec.md 规范">设计提示词</Label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={12}
                  spellCheck={false}
                  placeholder={"Create a React frontend using Tailwind CSS v4, the `motion/react` library …"}
                  className={`${field} font-mono text-[12.5px]`}
                />
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <Label inline>源码</Label>
                  <select value={lang} onChange={(e) => setLang(e.target.value as SourceLang)} className={`${compactField} w-28 py-1.5`}>
                    {SOURCE_LANGS.map((l) => (
                      <option key={l} className="bg-[#181818]">
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  rows={12}
                  spellCheck={false}
                  placeholder="React + Tailwind 组件源码"
                  className={`${field} font-mono text-[12.5px]`}
                />
              </div>
            </div>

            {busy && (
              <div className="mt-5 space-y-2">
                <ProgressBar ratio={progress} />
                <p className="flex items-center gap-2 text-xs text-white/60">
                  <Loader2 className="size-3.5 animate-spin" />
                  {progress < 1 ? `上传中 ${Math.round(progress * 100)}%` : "服务器处理中…"}
                </p>
              </div>
            )}
            {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

            <div className="mt-5 flex flex-wrap justify-between gap-2">
              <button type="button" disabled={Boolean(busy)} onClick={() => setStep(1)} className={ghostButton}>
                <ArrowLeft className="size-4" /> 上一步
              </button>
              <div className="flex gap-2">
                <button type="button" disabled={Boolean(busy)} onClick={() => submit("draft")} className={ghostButton}>
                  {busy === "draft" ? <Loader2 className="size-4 animate-spin" /> : <FileEdit className="size-4" />} 存为草稿
                </button>
                <button type="button" disabled={Boolean(busy)} onClick={() => submit("published")} className={primaryButton}>
                  {busy === "published" ? <Loader2 className="size-4 animate-spin" /> : <Rocket className="size-4" />} 发布
                </button>
              </div>
            </div>
          </Panel>

          <Panel title="提示词检查清单" className="self-start">
            <ul className="space-y-2.5 text-xs leading-relaxed text-white/70">
              {CHECKLIST.map((c) => (
                <li key={c} className="flex gap-2">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-white/40" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] text-white/40">只凭文字就能还原页面,才算合格。</p>
          </Panel>
        </div>
      )}
    </div>
  );
}

type BatchRow = { file: File; status: "pending" | "uploading" | "done" | "error"; progress: number; id?: string; error?: string };

/** 批量导入:多个 zip / html,各自生成草稿 */
function BatchUpload() {
  const [rows, setRows] = useState<BatchRow[]>([]);
  const [scope, setScope] = useState<Scope>("site");
  const [category, setCategory] = useState<string>(categoriesOf("site")[0]);
  const [running, setRunning] = useState(false);
  const [skipped, setSkipped] = useState(0);

  const finished = rows.length > 0 && rows.every((r) => r.status === "done" || r.status === "error");
  const doneCount = rows.filter((r) => r.status === "done").length;

  function pick(files: File[]) {
    const ok = files.filter((f) => ["zip", "html", "htm"].includes(extOf(f.name)));
    setSkipped(files.length - ok.length);
    setRows(ok.map((file) => ({ file, status: "pending", progress: 0 })));
  }

  function pickScope(next: Scope) {
    setScope(next);
    setCategory(categoriesOf(next)[0]);
  }

  function patch(i: number, p: Partial<BatchRow>) {
    setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...p } : r)));
  }

  async function start() {
    setRunning(true);
    for (let i = 0; i < rows.length; i++) {
      if (rows[i].status === "done") continue;
      patch(i, { status: "uploading", progress: 0, error: undefined });
      const form = new FormData();
      form.set("title", rows[i].file.name.replace(/\.[^.]+$/, ""));
      form.set("scope", scope);
      form.set("category", category);
      form.set("status", "draft");
      form.set("file", rows[i].file);
      try {
        const item = await postForm<VaultItem>("/api/items", form, (ratio) => patch(i, { progress: ratio }));
        patch(i, { status: "done", progress: 1, id: item.id });
      } catch (err) {
        patch(i, { status: "error", error: err instanceof Error ? err.message : "上传失败" });
      }
    }
    setRunning(false);
  }

  return (
    <Panel title="批量导入" description="一次拖入多个 zip 或 html,每个文件生成一个草稿,标题取文件名;之后在列表里逐个补提示词和源码">
      <div className="space-y-4">
        <DropZone
          files={rows.map((r) => r.file)}
          onFiles={pick}
          multiple
          accept=".zip,.html,.htm"
          title="拖入或点击选择多个 .zip / .html"
          hint="其他类型的文件会被忽略"
        />
        {skipped > 0 && <p className="text-xs text-amber-300">已忽略 {skipped} 个不支持的文件</p>}

        <div className="flex flex-wrap items-end gap-4">
          <div>
            <Label>类型</Label>
            <Segmented
              options={(["section", "site"] as const).map((s) => ({ value: s, label: SCOPE_LABEL[s] }))}
              value={scope}
              onChange={pickScope}
            />
          </div>
          <div className="w-48">
            <Label>统一分类</Label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
              {categoriesOf(scope).map((c) => (
                <option key={c} className="bg-[#181818]">
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {rows.length > 0 && (
          <ul className="divide-y divide-white/10 rounded-2xl border border-white/10">
            {rows.map((r) => (
              <li key={r.file.name + r.file.size} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                <span className="w-5 shrink-0">
                  {r.status === "done" && <CheckCircle2 className="size-4 text-emerald-400" />}
                  {r.status === "error" && <XCircle className="size-4 text-red-400" />}
                  {r.status === "uploading" && <Loader2 className="size-4 animate-spin text-white/70" />}
                </span>
                <span className="min-w-0 flex-1 truncate text-white">{r.file.name}</span>
                <span className="shrink-0 text-xs text-white/45">{formatBytes(r.file.size)}</span>
                <span className="w-28 shrink-0 text-right text-xs">
                  {r.status === "uploading" && <ProgressBar ratio={r.progress} />}
                  {r.status === "error" && <span className="text-red-400">{r.error}</span>}
                  {r.status === "done" && r.id && (
                    <Link href={`/admin/templates/${r.id}`} className="text-white/70 hover:text-white">
                      编辑草稿 →
                    </Link>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-white/50">{finished ? `完成:${doneCount} / ${rows.length} 个已生成草稿` : rows.length > 0 ? `共 ${rows.length} 个文件` : ""}</p>
          <div className="flex gap-2">
            {finished && doneCount > 0 && (
              <Link href="/admin/templates?status=draft" className={ghostButton}>
                查看草稿
              </Link>
            )}
            <button type="button" disabled={running || rows.length === 0 || (finished && doneCount === rows.length)} onClick={start} className={primaryButton}>
              {running ? <Loader2 className="size-4 animate-spin" /> : <Rocket className="size-4" />}
              {finished && doneCount < rows.length ? "重试失败的" : "开始导入"}
            </button>
          </div>
        </div>
      </div>
    </Panel>
  );
}
