"use client";

import { ArrowLeft, ArrowRight, Box, Check, CheckCircle2, FileEdit, ImagePlus, Loader2, Plus, Rocket, XCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { formatBytes } from "@/lib/format";
import { categoryLabel } from "@/lib/i18n";
import { extOf, mediaTypeOf } from "@/lib/mime";
import { hasBilingualText, type Scope, SCOPE_CATEGORIES, SCOPES, SOURCE_LANGS, type SourceLang, type Status, type VaultItem } from "@/lib/types";
import { useT } from "../locale";
import { DropZone } from "./drop-zone";
import { type PreviewInput, SourcePicker } from "./source-picker";
import { compactField, field, ghostButton, Label, Panel, primaryButton, ProgressBar, Segmented, requestJson } from "./ui";
import { abortUpload, uploadDirect } from "./direct-upload";

// 步骤名和检查清单(docs/design-prompt-spec.md 第五节的摘要)在 i18n 的 admin.upload 里

export function UploadWizard() {
  const { t } = useT();
  const [mode, setMode] = useState<"single" | "batch">("single");
  // 「再传一个」时换 key 重置向导
  const [round, setRound] = useState(0);

  return (
    <div className="space-y-5">
      <Segmented
        options={[
          { value: "single", label: t.admin.upload.single },
          { value: "batch", label: t.admin.upload.batch },
        ]}
        value={mode}
        onChange={setMode}
      />
      {mode === "single" ? <SingleUpload key={round} onReset={() => setRound((r) => r + 1)} /> : <BatchUpload />}
    </div>
  );
}

function Steps({ current, onJump }: { current: number; onJump: (i: number) => void }) {
  const steps = useT().t.admin.upload.steps;
  return (
    <ol className="flex flex-wrap items-center gap-1 text-xs sm:gap-2 sm:text-sm">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex items-center gap-2">
            <button
              type="button"
              disabled={!done}
              onClick={() => onJump(i)}
              className={`flex items-center gap-1.5 rounded-full px-2 py-1.5 transition-colors sm:gap-2 sm:px-3 ${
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
            {i < steps.length - 1 && <span className="h-px w-2 bg-white/15 sm:w-6" />}
          </li>
        );
      })}
    </ol>
  );
}

function SingleUpload({ onReset }: { onReset: () => void }) {
  const { locale, t: m } = useT();
  const t = m.admin.upload;
  const f = m.admin.form;
  const [step, setStep] = useState(0);
  const [preview, setPreview] = useState<PreviewInput>({ kind: "none" });
  const [scope, setScope] = useState<Scope>("site");
  const [category, setCategory] = useState<string>(SCOPE_CATEGORIES.site[0]);
  const [title, setTitle] = useState("");
  const [titleTouched, setTitleTouched] = useState(false);
  const [titleZh, setTitleZh] = useState("");
  const [tags, setTags] = useState("");
  const [tagsZh, setTagsZh] = useState("");
  const [description, setDescription] = useState("");
  const [descriptionZh, setDescriptionZh] = useState("");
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
  const splitTags = (s: string) => s.split(/[,，]/).map((t) => t.trim()).filter(Boolean);
  const bilingualOk = hasBilingualText({ title, titleZh, description, descriptionZh, tags: splitTags(tags), tagsZh: splitTags(tagsZh) });

  function pickPreview(next: PreviewInput) {
    setPreview(next);
    // 标题默认取文件名,用户改过就不再覆盖
    if (next.kind === "file" && !titleTouched) setTitle(next.title);
  }

  function pickScope(next: Scope) {
    setScope(next);
    setCategory(SCOPE_CATEGORIES[next][0]);
  }

  async function submit(status: Status) {
    if (!hasContent) return setError(t.needContent);
    if (!bilingualOk) return setError(f.needBilingual);
    setBusy(status);
    setProgress(0);
    setError("");
    let uploaded: Awaited<ReturnType<typeof uploadDirect>> = null;
    try {
      uploaded = await uploadDirect(
        undefined,
        {
          preview: preview.kind === "file" ? preview.file : undefined,
          cover: cover[0] && !isMedia ? cover[0] : undefined,
          model: model[0],
        },
        setProgress,
      );
      setDone(
        await requestJson<VaultItem>("/api/items", "POST", {
          title: title.trim(),
          titleZh: titleZh.trim(),
          scope,
          category,
          tags,
          tagsZh,
          description,
          descriptionZh,
          status,
          prompt,
          sourceCode: code,
          sourceLang: lang,
          htmlCode: preview.kind === "html" ? preview.code : undefined,
          itemId: uploaded?.itemId,
          plan: uploaded?.plan,
        }),
      );
    } catch (err) {
      if (uploaded) await abortUpload(uploaded.itemId);
      setError(err instanceof Error ? err.message : m.admin.uploadFailed);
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
            {done.status === "published" ? t.donePublished(done.title) : t.doneDraft(done.title)}
          </h2>
          <p className="mt-2 text-sm text-white/60">
            {done.status === "published" ? t.donePublishedBody : t.doneDraftBody}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link href={`/admin/templates/${done.id}`} className={primaryButton}>
              <FileEdit className="size-4" /> {t.keepEditing}
            </Link>
            <Link href={`/t/${done.id}`} target="_blank" className={ghostButton}>
              {t.viewPage}
            </Link>
            <button type="button" onClick={onReset} className={ghostButton}>
              <Plus className="size-4" /> {t.another}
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
        <Panel title={t.step1} description={t.step1Body}>
          <SourcePicker value={preview} onChange={pickPreview} />
          <div className="mt-5 flex justify-end">
            <button type="button" onClick={() => setStep(1)} className={primaryButton}>
              {preview.kind === "none" ? t.skipNext : t.next} <ArrowRight className="size-4" />
            </button>
          </div>
        </Panel>
      )}

      {step === 1 && (
        <Panel title={t.step2} description={t.step2Body}>
          <div className="space-y-4">
            <div>
              <Label>{f.scope}</Label>
              <Segmented
                options={SCOPES.map((s) => ({ value: s, label: m.scope[s] }))}
                value={scope}
                onChange={pickScope}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
              <div>
                <Label hint={f.required}>{f.title}</Label>
                <input
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setTitleTouched(true);
                  }}
                  placeholder={t.titlePlaceholder}
                  className={field}
                />
              </div>
              <div>
                <Label>{f.category}</Label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
                  {SCOPE_CATEGORIES[scope].map((c) => (
                    <option key={c} value={c} className="bg-[#181818]">
                      {categoryLabel(c, locale)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <Label hint={f.bilingualHint}>{f.titleZh}</Label>
              <input value={titleZh} onChange={(e) => setTitleZh(e.target.value)} placeholder={t.titleZhPlaceholder} className={field} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label hint={f.tagsHint}>{f.tags}</Label>
                <input value={tags} onChange={(e) => setTags(e.target.value)} placeholder={t.tagsPlaceholder} className={field} />
              </div>
              <div>
                <Label hint={f.tagsHint}>{f.tagsZh}</Label>
                <input value={tagsZh} onChange={(e) => setTagsZh(e.target.value)} placeholder={t.tagsZhPlaceholder} className={field} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label hint={f.pairedHint}>{f.description}</Label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} placeholder={t.descriptionPlaceholder} className={field} />
              </div>
              <div>
                <Label hint={f.pairedHint}>{f.descriptionZh}</Label>
                <textarea value={descriptionZh} onChange={(e) => setDescriptionZh(e.target.value)} rows={2} placeholder={t.descriptionZhPlaceholder} className={field} />
              </div>
            </div>
            {!isMedia && (
              <div>
                <Label hint={t.coverHint}>{t.cover}</Label>
                <DropZone files={cover} onFiles={setCover} accept="image/*,video/mp4,video/webm" title={t.coverTitle} hint="png / jpg / webp / mp4 / webm" icon={ImagePlus} compact />
              </div>
            )}
            <div>
              <Label hint={t.modelHint}>{t.model}</Label>
              <DropZone files={model} onFiles={setModel} accept=".glb,.gltf,.fbx,.obj,.zip" title={t.modelTitle} hint="glb / gltf / fbx / obj / zip" icon={Box} compact />
            </div>
          </div>
          <div className="mt-5 flex justify-between">
            <button type="button" onClick={() => setStep(0)} className={ghostButton}>
              <ArrowLeft className="size-4" /> {t.back}
            </button>
            <button type="button" disabled={!bilingualOk} title={bilingualOk ? undefined : f.needBilingual} onClick={() => setStep(2)} className={primaryButton}>
              {t.next} <ArrowRight className="size-4" />
            </button>
          </div>
        </Panel>
      )}

      {step === 2 && (
        <div className="grid gap-5 xl:grid-cols-[1fr_300px]">
          <Panel title={t.step3} description={t.step3Body}>
            <div className="space-y-4">
              <div>
                <Label hint={f.promptHint}>{f.prompt}</Label>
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
                  <Label inline>{f.source}</Label>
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
                  placeholder={t.sourcePlaceholder}
                  className={`${field} font-mono text-[12.5px]`}
                />
              </div>
            </div>

            {busy && (
              <div className="mt-5 space-y-2">
                <ProgressBar ratio={progress} />
                <p className="flex items-center gap-2 text-xs text-white/60">
                  <Loader2 className="size-3.5 animate-spin" />
                  {progress < 1 ? t.uploading(Math.round(progress * 100)) : t.processing}
                </p>
              </div>
            )}
            {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

            <div className="mt-5 flex flex-wrap justify-between gap-2">
              <button type="button" disabled={Boolean(busy)} onClick={() => setStep(1)} className={ghostButton}>
                <ArrowLeft className="size-4" /> {t.back}
              </button>
              <div className="flex gap-2">
                <button type="button" disabled={Boolean(busy)} onClick={() => submit("draft")} className={ghostButton}>
                  {busy === "draft" ? <Loader2 className="size-4 animate-spin" /> : <FileEdit className="size-4" />} {t.saveDraft}
                </button>
                <button type="button" disabled={Boolean(busy)} onClick={() => submit("published")} className={primaryButton}>
                  {busy === "published" ? <Loader2 className="size-4 animate-spin" /> : <Rocket className="size-4" />} {t.publish}
                </button>
              </div>
            </div>
          </Panel>

          <Panel title={t.checklistTitle} className="self-start">
            <ul className="space-y-2.5 text-xs leading-relaxed text-white/70">
              {t.checklist.map((c) => (
                <li key={c} className="flex gap-2">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-white/40" />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] text-white/40">{t.checklistNote}</p>
          </Panel>
        </div>
      )}
    </div>
  );
}

type BatchRow = { file: File; status: "pending" | "uploading" | "done" | "error"; progress: number; id?: string; error?: string };

/** 批量导入:多个 zip / html,各自生成草稿 */
function BatchUpload() {
  const { locale, t: m } = useT();
  const t = m.admin.upload;
  const [rows, setRows] = useState<BatchRow[]>([]);
  const [scope, setScope] = useState<Scope>("site");
  const [category, setCategory] = useState<string>(SCOPE_CATEGORIES.site[0]);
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
    setCategory(SCOPE_CATEGORIES[next][0]);
  }

  function patch(i: number, p: Partial<BatchRow>) {
    setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...p } : r)));
  }

  async function start() {
    setRunning(true);
    for (let i = 0; i < rows.length; i++) {
      if (rows[i].status === "done") continue;
      patch(i, { status: "uploading", progress: 0, error: undefined });
      let uploaded: Awaited<ReturnType<typeof uploadDirect>> = null;
      try {
        uploaded = await uploadDirect(undefined, { preview: rows[i].file }, (ratio) => patch(i, { progress: ratio }));
        const item = await requestJson<VaultItem>("/api/items", "POST", {
          title: rows[i].file.name.replace(/\.[^.]+$/, ""),
          scope,
          category,
          status: "draft",
          batch: true,
          itemId: uploaded?.itemId,
          plan: uploaded?.plan,
        });
        patch(i, { status: "done", progress: 1, id: item.id });
      } catch (err) {
        if (uploaded) await abortUpload(uploaded.itemId);
        patch(i, { status: "error", error: err instanceof Error ? err.message : m.admin.uploadFailed });
      }
    }
    setRunning(false);
  }

  return (
    <Panel title={t.batch} description={t.batchBody}>
      <div className="space-y-4">
        <DropZone
          files={rows.map((r) => r.file)}
          onFiles={pick}
          multiple
          accept=".zip,.html,.htm"
          title={t.batchTitle}
          hint={t.batchHint}
        />
        {skipped > 0 && <p className="text-xs text-amber-300">{t.skipped(skipped)}</p>}

        <div className="flex flex-wrap items-end gap-4">
          <div>
            <Label>{m.admin.form.scope}</Label>
            <Segmented
              options={SCOPES.map((s) => ({ value: s, label: m.scope[s] }))}
              value={scope}
              onChange={pickScope}
            />
          </div>
          <div className="w-48">
            <Label>{t.batchCategory}</Label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
              {SCOPE_CATEGORIES[scope].map((c) => (
                <option key={c} value={c} className="bg-[#181818]">
                  {categoryLabel(c, locale)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {rows.length > 0 && (
          <ul className="divide-y divide-white/10 rounded-2xl border border-white/10">
            {rows.map((r) => (
              <li key={r.file.name + r.file.size} className="flex flex-wrap items-center gap-3 px-4 py-2.5 text-sm">
                <span className="w-5 shrink-0">
                  {r.status === "done" && <CheckCircle2 className="size-4 text-emerald-400" />}
                  {r.status === "error" && <XCircle className="size-4 text-red-400" />}
                  {r.status === "uploading" && <Loader2 className="size-4 animate-spin text-white/70" />}
                </span>
                <span className="min-w-0 flex-1 truncate text-white">{r.file.name}</span>
                <span className="shrink-0 text-xs text-white/45">{formatBytes(r.file.size)}</span>
                <span className="w-28 shrink-0 text-right text-xs">
                  {r.status === "uploading" && <ProgressBar ratio={r.progress} />}
                  {r.status === "done" && r.id && (
                    <Link href={`/admin/templates/${r.id}`} className="text-white/70 hover:text-white">
                      {t.editDraft}
                    </Link>
                  )}
                </span>
                {r.status === "error" && <p className="w-full break-words pl-8 text-xs text-red-400">{r.error}</p>}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-white/50">{finished ? t.batchDone(doneCount, rows.length) : rows.length > 0 ? t.batchCount(rows.length) : ""}</p>
          <div className="flex gap-2">
            {finished && doneCount > 0 && (
              <Link href="/admin/templates?status=draft" className={ghostButton}>
                {t.viewDrafts}
              </Link>
            )}
            <button type="button" disabled={running || rows.length === 0 || (finished && doneCount === rows.length)} onClick={start} className={primaryButton}>
              {running ? <Loader2 className="size-4 animate-spin" /> : <Rocket className="size-4" />}
              {finished && doneCount < rows.length ? t.retry : t.startImport}
            </button>
          </div>
        </div>
      </div>
    </Panel>
  );
}
