"use client";

import { Box, Check, ExternalLink, ImagePlus, Loader2, RefreshCw, Save, Star, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { categoriesOf, type Scope, SCOPE_LABEL, SOURCE_LANGS, type SourceLang, type Status, type VaultItem } from "@/lib/types";
import { TemplatePreview } from "../template-preview";
import { DropZone } from "./drop-zone";
import { type PreviewInput, SourcePicker } from "./source-picker";
import { compactField, field, ghostButton, KIND_LABEL, Label, Panel, primaryButton, ProgressBar, Segmented, StatusBadge, postForm, requestJson } from "./ui";

type FileAction = "preview" | "cover" | "clearCover" | "model" | "clearModel";

export function TemplateEditor({ item: initial }: { item: VaultItem }) {
  const router = useRouter();
  const [item, setItem] = useState(initial);
  // 替换文件后递增,让预览的文件地址带上新的查询参数
  const [version, setVersion] = useState(0);

  // 元数据表单
  const [title, setTitle] = useState(initial.title);
  const [scope, setScope] = useState<Scope>(initial.scope);
  const [category, setCategory] = useState(initial.category);
  const [tags, setTags] = useState(initial.tags.join(", "));
  const [description, setDescription] = useState(initial.description);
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
    setCategory(categoriesOf(next)[0]);
  }

  async function save() {
    if (!title.trim()) return setError("标题不能为空");
    setSaving(true);
    setError("");
    try {
      const updated = await requestJson<VaultItem>(`/api/items/${item.id}`, "PATCH", {
        title: title.trim(),
        scope,
        category,
        tags: tags.split(/[,，]/).map((t) => t.trim()).filter(Boolean),
        description,
        prompt,
        source: code.trim() ? { code, lang } : null,
        status,
      });
      setItem(updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "保存失败");
    } finally {
      setSaving(false);
    }
  }

  async function toggleFeatured() {
    try {
      setItem(await requestJson<VaultItem>(`/api/items/${item.id}`, "PATCH", { featured: !item.featured }));
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "操作失败");
    }
  }

  async function putFiles(kind: FileAction) {
    const form = new FormData();
    if (kind === "preview") {
      if (preview.kind === "file") form.set("file", preview.file);
      else if (preview.kind === "html") form.set("htmlCode", preview.code);
      else return;
    } else if (kind === "cover") {
      if (!cover[0]) return;
      form.set("cover", cover[0]);
    } else if (kind === "model") {
      if (!model[0]) return;
      form.set("model", model[0]);
    } else if (kind === "clearModel") {
      form.set("clearModel", "1");
    } else {
      form.set("clearCover", "1");
    }
    setReplacing(kind);
    setProgress(0);
    setFileError("");
    try {
      const updated = await postForm<VaultItem>(`/api/items/${item.id}/files`, form, setProgress, "PUT");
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
      setFileError(err instanceof Error ? err.message : "替换失败");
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
      setError(err instanceof Error ? err.message : "删除失败");
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="mr-auto min-w-0 truncate text-2xl font-semibold tracking-tight text-white sm:text-3xl">{item.title}</h1>
        <StatusBadge status={item.status} />
        <button type="button" onClick={toggleFeatured} className={`${ghostButton} h-9`}>
          <Star className={`size-4 ${item.featured ? "fill-amber-400 text-amber-400" : ""}`} />
          {item.featured ? "已精选" : "设为精选"}
        </button>
        <Link href={`/t/${item.id}`} target="_blank" className={`${ghostButton} h-9`}>
          <ExternalLink className="size-4" /> 在前台查看
        </Link>
      </header>

      <div className="grid items-start gap-5 xl:grid-cols-2">
        {/* 左列:元数据与内容 */}
        <div className="space-y-5">
          <Panel title="基本信息">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-4">
                <div>
                  <Label>状态</Label>
                  <Segmented
                    options={[
                      { value: "published", label: "已发布" },
                      { value: "draft", label: "草稿" },
                    ]}
                    value={status}
                    onChange={setStatus}
                  />
                </div>
                <div>
                  <Label>类型</Label>
                  <Segmented
                    options={(["section", "site"] as const).map((s) => ({ value: s, label: SCOPE_LABEL[s] }))}
                    value={scope}
                    onChange={pickScope}
                  />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
                <div>
                  <Label>标题</Label>
                  <input value={title} onChange={(e) => setTitle(e.target.value)} className={field} />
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
                <input value={tags} onChange={(e) => setTags(e.target.value)} className={field} />
              </div>
              <div>
                <Label hint="可选">简介</Label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className={field} />
              </div>
            </div>
          </Panel>

          <Panel title="提示词与源码">
            <div className="space-y-4">
              <div>
                <Label hint="按 docs/design-prompt-spec.md 规范">设计提示词</Label>
                <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={14} spellCheck={false} className={`${field} font-mono text-[12.5px]`} />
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
                <textarea value={code} onChange={(e) => setCode(e.target.value)} rows={14} spellCheck={false} className={`${field} font-mono text-[12.5px]`} />
              </div>
            </div>
          </Panel>

          {error && <p className="text-sm text-red-400">{error}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" disabled={saving} onClick={save} className={primaryButton}>
              {saving ? <Loader2 className="size-4 animate-spin" /> : saved ? <Check className="size-4 text-emerald-300" /> : <Save className="size-4" />}
              {saved ? "已保存" : "保存修改"}
            </button>
            <span className="text-xs text-white/45">保存会同时写入状态、类型、分类、标签、简介、提示词和源码</span>
          </div>
        </div>

        {/* 右列:预览与文件 */}
        <div className="space-y-5 xl:sticky xl:top-6">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-white/55">
              <span>
                当前预览:{KIND_LABEL[item.kind]}
                {item.file && ` · ${item.file}`}
              </span>
              {item.cover && <span>封面:{ownCover ? item.cover : "使用媒体本身"}</span>}
            </div>
            <TemplatePreview item={item} version={version} maxHeight="60vh" />
          </div>

          <Panel title="替换预览文件" description="上传新的文件夹 / zip / HTML / 截图,或粘贴 HTML;旧的预览文件会被删除">
            <SourcePicker key={pickerKey} value={preview} onChange={setPreview} allowNone={false} />
            {replacing === "preview" && (
              <div className="mt-4">
                <ProgressBar ratio={progress} />
              </div>
            )}
            <div className="mt-4 flex justify-end">
              <button type="button" disabled={preview.kind === "none" || Boolean(replacing)} onClick={() => putFiles("preview")} className={primaryButton}>
                {replacing === "preview" ? <Loader2 className="size-4 animate-spin" /> : <RefreshCw className="size-4" />} 替换预览
              </button>
            </div>
          </Panel>

          {item.kind !== "media" && (
            <Panel title="封面" description="卡片上展示的截图或录屏;不传则直接缩放预览页面">
              <DropZone files={cover} onFiles={setCover} accept="image/*,video/mp4,video/webm" title="选择新封面" hint="png / jpg / webp / mp4 / webm" icon={ImagePlus} compact />
              {replacing === "cover" && (
                <div className="mt-4">
                  <ProgressBar ratio={progress} />
                </div>
              )}
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                {ownCover && (
                  <button type="button" disabled={Boolean(replacing)} onClick={() => putFiles("clearCover")} className={ghostButton}>
                    {replacing === "clearCover" ? <Loader2 className="size-4 animate-spin" /> : <X className="size-4" />} 移除封面
                  </button>
                )}
                <button type="button" disabled={cover.length === 0 || Boolean(replacing)} onClick={() => putFiles("cover")} className={primaryButton}>
                  {replacing === "cover" ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />} 更新封面
                </button>
              </div>
            </Panel>
          )}

          <Panel title="3D 模型" description="可选;访客在详情页可以下载。支持 glb / gltf / fbx / obj,带贴图的 gltf 打成 zip 上传">
            {item.model && (
              <p className="mb-3 truncate text-xs text-white/55">
                当前模型:{item.modelName ?? item.model}
              </p>
            )}
            <DropZone files={model} onFiles={setModel} accept=".glb,.gltf,.fbx,.obj,.zip" title={item.model ? "选择新模型" : "选择 3D 模型"} hint="glb / gltf / fbx / obj / zip" icon={Box} compact />
            {(replacing === "model" || replacing === "clearModel") && (
              <div className="mt-4">
                <ProgressBar ratio={progress} />
              </div>
            )}
            <div className="mt-4 flex flex-wrap justify-end gap-2">
              {item.model && (
                <button type="button" disabled={Boolean(replacing)} onClick={() => putFiles("clearModel")} className={ghostButton}>
                  {replacing === "clearModel" ? <Loader2 className="size-4 animate-spin" /> : <X className="size-4" />} 移除模型
                </button>
              )}
              <button type="button" disabled={model.length === 0 || Boolean(replacing)} onClick={() => putFiles("model")} className={primaryButton}>
                {replacing === "model" ? <Loader2 className="size-4 animate-spin" /> : <Box className="size-4" />} {item.model ? "更新模型" : "上传模型"}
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
            <span className="mr-auto text-sm text-white/60">删除后文件和数据都无法恢复。</span>
            <button type="button" onClick={() => setConfirmDelete(false)} className={ghostButton}>
              取消
            </button>
            <button type="button" disabled={deleting} onClick={remove} className={`${ghostButton} border-red-400/40 text-red-300 hover:bg-red-500/20`}>
              {deleting ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />} 确认删除
            </button>
          </>
        ) : (
          <button type="button" onClick={() => setConfirmDelete(true)} className={`${ghostButton} text-red-300`}>
            <Trash2 className="size-4" /> 删除模板
          </button>
        )}
      </div>
    </div>
  );
}
