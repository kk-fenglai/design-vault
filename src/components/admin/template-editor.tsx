"use client";

import { Box, Check, ExternalLink, ImagePlus, Loader2, RefreshCw, Save, Star, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { categoryLabel, itemText } from "@/lib/i18n";
import { hasBilingualText, type Scope, SCOPE_CATEGORIES, SCOPES, SOURCE_LANGS, type SourceLang, type Status, type VaultItem } from "@/lib/types";
import { useT } from "../locale";
import { TemplatePreview } from "../template-preview";
import { DropZone } from "./drop-zone";
import { type PreviewInput, SourcePicker } from "./source-picker";
import { compactField, field, ghostButton, Label, Panel, primaryButton, ProgressBar, Segmented, StatusBadge, requestJson } from "./ui";
import { uploadDirect } from "./direct-upload";

type FileAction = "preview" | "cover" | "clearCover" | "model" | "clearModel";

export function TemplateEditor({ item: initial, draftBase }: { item: VaultItem; draftBase: string }) {
  const { locale, t: m } = useT();
  const t = m.admin.editor;
  const f = m.admin.form;
  const router = useRouter();
  const [item, setItem] = useState(initial);
  // 替换文件后递增,让预览的文件地址带上新的查询参数
  const [version, setVersion] = useState(0);

  // 元数据表单
  const [title, setTitle] = useState(initial.title);
  const [titleZh, setTitleZh] = useState(initial.titleZh ?? "");
  const [scope, setScope] = useState<Scope>(initial.scope);
  const [category, setCategory] = useState(initial.category);
  const [tags, setTags] = useState(initial.tags.join(", "));
  const [tagsZh, setTagsZh] = useState((initial.tagsZh ?? []).join(", "));
  const [description, setDescription] = useState(initial.description);
  const [descriptionZh, setDescriptionZh] = useState(initial.descriptionZh ?? "");
  const [prompt, setPrompt] = useState(initial.prompt ?? "");
  const [code, setCode] = useState(initial.source?.code ?? "");
  const [lang, setLang] = useState<SourceLang>(initial.source?.lang ?? "tsx");
  const [status, setStatus] = useState<Status>(initial.status);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // 替换预览 / 封面
  const [preview, setPreview] = useState<PreviewInput>({ kind: "none" });
  const [pickerKey, setPickerKey] = useState(0);
  const [cover, setCover] = useState<File[]>([]);
  const [model, setModel] = useState<File[]>([]);
  const [replacing, setReplacing] = useState<FileAction | null>(null);
  const [progress, setProgress] = useState(0);
  const [fileError, setFileError] = useState("");

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // 单独上传的封面:旧命名 cover.<ext>,新命名 cover-<时间>.<ext>
  const ownCover = /^cover[.-]/.test(item.cover ?? "");

  function pickScope(next: Scope) {
    setScope(next);
    setCategory(SCOPE_CATEGORIES[next][0]);
  }

  async function save() {
    const splitTags = (s: string) => s.split(/[,，]/).map((t) => t.trim()).filter(Boolean);
    if (!hasBilingualText({ title, titleZh, description, descriptionZh, tags: splitTags(tags), tagsZh: splitTags(tagsZh) })) return setError(f.needBilingual);
    setSaving(true);
    setError("");
    try {
      const updated = await requestJson<VaultItem>(`/api/items/${item.id}`, "PATCH", {
        title: title.trim(),
        titleZh: titleZh.trim(),
        scope,
        category,
        tags: tags.split(/[,，]/).map((t) => t.trim()).filter(Boolean),
        tagsZh: tagsZh.split(/[,，]/).map((t) => t.trim()).filter(Boolean),
        description,
        descriptionZh,
        prompt,
        source: code.trim() ? { code, lang } : null,
        status,
      });
      setItem(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.saveFailed);
    } finally {
      setSaving(false);
    }
  }

  async function toggleFeatured() {
    try {
      setItem(await requestJson<VaultItem>(`/api/items/${item.id}`, "PATCH", { featured: !item.featured }));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : m.admin.actionFailed);
    }
  }

  async function putFiles(kind: FileAction) {
    if (kind === "preview" && preview.kind === "none") return;
    if (kind === "cover" && !cover[0]) return;
    if (kind === "model" && !model[0]) return;
    setReplacing(kind);
    setProgress(0);
    setFileError("");
    try {
      let body: Record<string, unknown>;
      if (kind === "preview" && preview.kind === "html") body = { htmlCode: preview.code };
      else if (kind === "clearModel") body = { clearModel: true };
      else if (kind === "clearCover") body = { clearCover: true };
      else {
        const inputs = kind === "preview" && preview.kind === "file" ? { preview: preview.file } : kind === "cover" ? { cover: cover[0] } : { model: model[0] };
        body = { plan: (await uploadDirect(item.id, inputs, setProgress))?.plan };
      }
      const updated = await requestJson<VaultItem>(`/api/items/${item.id}/files`, "PUT", body);
      setItem(updated);
      setVersion((v) => v + 1);
      if (kind === "preview") {
        setPreview({ kind: "none" });
        setPickerKey((k) => k + 1);
      } else if (kind === "model" || kind === "clearModel") {
        setModel([]);
      } else {
        setCover([]);
      }
      router.refresh();
    } catch (err) {
      setFileError(err instanceof Error ? err.message : t.replaceFailed);
    } finally {
      setReplacing(null);
    }
  }

  async function remove() {
    setDeleting(true);
    try {
      await requestJson(`/api/items/${item.id}`, "DELETE");
      router.push("/admin/templates");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.deleteFailed);
      // 没删完的模板已被转成草稿,重新取一次,免得保存时又把它发布出去
      const now = await requestJson<VaultItem>(`/api/items/${item.id}`, "GET").catch(() => null);
      if (now) {
        setItem(now);
        setStatus(now.status);
      }
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="mr-auto min-w-0 truncate text-2xl font-semibold tracking-tight text-white sm:text-3xl">{itemText(item, locale).title}</h1>
        <StatusBadge status={item.status} />
        <button type="button" onClick={toggleFeatured} className={`${ghostButton} h-9`}>
          <Star className={`size-4 ${item.featured ? "fill-amber-400 text-amber-400" : ""}`} />
          {item.featured ? m.admin.featured : m.admin.feature}
        </button>
        <Link href={`/t/${item.id}`} target="_blank" className={`${ghostButton} h-9`}>
          <ExternalLink className="size-4" /> {m.admin.viewOnSite}
        </Link>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        {/* 左列:元数据与内容 */}
        <div className="space-y-5">
          <Panel title={t.basics}>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <div>
                  <Label>{f.status}</Label>
                  <Segmented
                    options={[
                      { value: "published", label: m.admin.status.published },
                      { value: "draft", label: m.admin.status.draft },
                    ]}
                    value={status}
                    onChange={setStatus}
                  />
                </div>
                <div>
                  <Label>{f.scope}</Label>
                  <Segmented
                    options={SCOPES.map((s) => ({ value: s, label: m.scope[s] }))}
                    value={scope}
                    onChange={pickScope}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
                <div>
                  <Label hint={f.required}>{f.title}</Label>
                  <input value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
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
                <input value={titleZh} onChange={(e) => setTitleZh(e.target.value)} className={field} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label hint={f.tagsHint}>{f.tags}</Label>
                  <input value={tags} onChange={(e) => setTags(e.target.value)} className={field} />
                </div>
                <div>
                  <Label hint={f.tagsHint}>{f.tagsZh}</Label>
                  <input value={tagsZh} onChange={(e) => setTagsZh(e.target.value)} className={field} />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label hint={f.pairedHint}>{f.description}</Label>
                  <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className={field} />
                </div>
                <div>
                  <Label hint={f.pairedHint}>{f.descriptionZh}</Label>
                  <textarea value={descriptionZh} onChange={(e) => setDescriptionZh(e.target.value)} rows={2} className={field} />
                </div>
              </div>
            </div>
          </Panel>

          <Panel title={t.content}>
            <div className="space-y-4">
              <div>
                <Label hint={f.promptHint}>{f.prompt}</Label>
                <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={14} spellCheck={false} className={`${field} font-mono text-[12.5px]`} />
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
                <textarea value={code} onChange={(e) => setCode(e.target.value)} rows={14} spellCheck={false} className={`${field} font-mono text-[12.5px]`} />
              </div>
            </div>
          </Panel>

          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" disabled={saving} onClick={save} className={primaryButton}>
              {saving ? <Loader2 className="size-4 animate-spin" /> : saved ? <Check className="size-4 text-emerald-300" /> : <Save className="size-4" />}
              {saved ? t.saved : t.save}
            </button>
            <span className="text-xs text-white/45">{t.saveNote}</span>
          </div>
        </div>

        {/* 右列:预览与文件 */}
        <div className="space-y-5 xl:sticky xl:top-6">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-white/55">
              <span>
                {t.currentPreview(m.admin.kind[item.kind])}
                {item.file && ` · ${item.file}`}
              </span>
              {item.cover && <span>{t.cover(ownCover ? item.cover : t.coverIsMedia)}</span>}
            </div>
            <TemplatePreview item={item} draftBase={draftBase} version={version} maxHeight="60vh" />
          </div>

          <Panel title={t.replacePreview} description={t.replacePreviewBody}>
            <SourcePicker key={pickerKey} value={preview} onChange={setPreview} allowNone={false} />
            {replacing === "preview" && (
              <div className="mt-4">
                <ProgressBar ratio={progress} />
              </div>
            )}
            <div className="mt-4 flex justify-end">
              <button type="button" disabled={preview.kind === "none" || Boolean(replacing)} onClick={() => putFiles("preview")} className={primaryButton}>
                {replacing === "preview" ? <Loader2 className="size-4 animate-spin" /> : <RefreshCw className="size-4" />} {t.replace}
              </button>
            </div>
          </Panel>

          {item.kind !== "media" && (
            <Panel title={t.coverTitle} description={t.coverBody}>
              <DropZone files={cover} onFiles={setCover} accept="image/*,video/mp4,video/webm" title={t.newCover} hint="png / jpg / webp / mp4 / webm" icon={ImagePlus} compact />
              {replacing === "cover" && (
                <div className="mt-4">
                  <ProgressBar ratio={progress} />
                </div>
              )}
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                {ownCover && (
                  <button type="button" disabled={Boolean(replacing)} onClick={() => putFiles("clearCover")} className={ghostButton}>
                    {replacing === "clearCover" ? <Loader2 className="size-4 animate-spin" /> : <X className="size-4" />} {t.removeCover}
                  </button>
                )}
                <button type="button" disabled={cover.length === 0 || Boolean(replacing)} onClick={() => putFiles("cover")} className={primaryButton}>
                  {replacing === "cover" ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />} {t.updateCover}
                </button>
              </div>
            </Panel>
          )}

          <Panel title={t.modelTitle} description={t.modelBody}>
            {item.model && (
              <p className="mb-3 truncate text-xs text-white/55">
                {t.currentModel(item.modelName ?? item.model)}
              </p>
            )}
            <DropZone files={model} onFiles={setModel} accept=".glb,.gltf,.fbx,.obj,.zip" title={item.model ? t.newModel : t.pickModel} hint="glb / gltf / fbx / obj / zip" icon={Box} compact />
            {(replacing === "model" || replacing === "clearModel") && (
              <div className="mt-4">
                <ProgressBar ratio={progress} />
              </div>
            )}
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              {item.model && (
                <button type="button" disabled={Boolean(replacing)} onClick={() => putFiles("clearModel")} className={ghostButton}>
                  {replacing === "clearModel" ? <Loader2 className="size-4 animate-spin" /> : <X className="size-4" />} {t.removeModel}
                </button>
              )}
              <button type="button" disabled={model.length === 0 || Boolean(replacing)} onClick={() => putFiles("model")} className={primaryButton}>
                {replacing === "model" ? <Loader2 className="size-4 animate-spin" /> : <Box className="size-4" />} {item.model ? t.updateModel : t.uploadModel}
              </button>
            </div>
          </Panel>
          {fileError && <p className="text-sm text-red-400">{fileError}</p>}
        </div>
      </div>

      {/* 危险操作 */}
      <div className="flex flex-wrap items-center justify-end gap-2 border-t border-white/10 pt-5">
        {confirmDelete ? (
          <>
            <span className="mr-auto text-sm text-white/60">{t.deleteWarning}</span>
            <button type="button" onClick={() => setConfirmDelete(false)} className={ghostButton}>
              {m.admin.cancel}
            </button>
            <button type="button" disabled={deleting} onClick={remove} className={`${ghostButton} border-red-400/40 text-red-300 hover:bg-red-500/20`}>
              {deleting ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />} {t.confirmDelete}
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setConfirmDelete(true)} className={`${ghostButton} text-red-300`}>
            <Trash2 className="size-4" /> {t.deleteTemplate}
          </button>
        )}
      </div>
    </div>
  );
}
