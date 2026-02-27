"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { getMediaUrl, hubFetch, hubUploadFile } from "@/lib/api";
import { STATUS_BADGE, type HubNewsItem, type ContentStatus } from "../data/mockHubData";
import { ImageUpload, SeoFields, CmsModal, StatusToggle, DeleteConfirm } from "./CmsFormElements";
import RichTextEditor from "./RichTextEditor";
import { Plus, Edit, Trash2, ExternalLink, Search, Eye, Loader2 } from "lucide-react";

function mapApiNewsItem(r: Record<string, unknown>): HubNewsItem {
  const pub = r.published_at as string | null;
  const img = r.image as string | null | undefined;
  const cat = r.category as { id?: string; title?: string } | null | undefined;
  return {
    id: String(r.id),
    title: (r.title as string) ?? "",
    slug: (r.slug as string) ?? "",
    excerpt: (r.excerpt as string) ?? "",
    content: (r.content as string) ?? "",
    category: cat?.title ?? "",
    categoryId: cat?.id ?? null,
    image: img ? (String(img).startsWith("http") ? String(img) : (img as string)) : "",
    source: (r.source as string) ?? "",
    status: ((r.status as string) ?? "published") as ContentStatus,
    publishedAt: pub ? (typeof pub === "string" ? pub.slice(0, 10) : undefined) : undefined,
    updatedAt: pub ? (typeof pub === "string" ? pub.slice(0, 10) : new Date().toISOString().split("T")[0]) : new Date().toISOString().split("T")[0],
    metaTitle: (r.meta_title as string) ?? "",
    metaDescription: (r.meta_description as string) ?? "",
    metaKeywords: "",
  };
}

type ServiceOption = { id: string; title: string };

export default function HubNewsManagement() {
  const [news, setNews] = useState<HubNewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState<ServiceOption[]>([]);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<{ results?: Record<string, unknown>[] }>("/api/hub/cms/news/");
      setNews((Array.isArray(data?.results) ? data.results : []).map(mapApiNewsItem));
    } catch {
      setNews([]);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);
  useEffect(() => {
    hubFetch<{ results?: { id: string; title: string }[] }>("/api/hub/cms/services/")
      .then((d) => setServices((Array.isArray(d?.results) ? d.results : []).map((s) => ({ id: String(s.id), title: s.title ?? "" }))))
      .catch(() => setServices([]));
  }, []);
  const [search, setSearch] = useState("");
  const [editModal, setEditModal] = useState<HubNewsItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [previewModal, setPreviewModal] = useState<HubNewsItem | null>(null);
  const [imageUploading, setImageUploading] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const filtered = news.filter((n) => {
    const q = search.toLowerCase();
    return !q || n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q);
  });

  const openNew = () => {
    setIsNew(true);
    setEditModal({ id: "", title: "", slug: "", excerpt: "", content: "", category: "", categoryId: null, image: "", source: "", status: "published", updatedAt: new Date().toISOString().split("T")[0], metaTitle: "", metaDescription: "", metaKeywords: "" });
  };

  const handleSave = async () => {
    if (!editModal) return;
    setSaveError(null);
    try {
      const payload: Record<string, unknown> = {
        title: editModal.title,
        excerpt: editModal.excerpt,
        content: editModal.content,
        category: editModal.categoryId || null,
        source: editModal.source || "",
        status: editModal.status,
        meta_title: editModal.metaTitle || "",
        meta_description: editModal.metaDescription || "",
      };
      if (editModal.publishedAt) payload.published_at = editModal.publishedAt;
      if (editModal.image === "" || !editModal.image) payload.image_path = "";
      else if (!editModal.image.startsWith("http")) payload.image_path = editModal.image;
      if (isNew) {
        await hubFetch("/api/hub/cms/news/", { method: "POST", body: JSON.stringify(payload) });
      } else {
        await hubFetch(`/api/hub/cms/news/${editModal.slug}/`, { method: "PATCH", body: JSON.stringify(payload) });
      }
      await load();
      setEditModal(null);
      setIsNew(false);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Failed to save");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const item = news.find((n) => n.id === deleteId);
    if (item) {
      try {
        await hubFetch(`/api/hub/cms/news/${item.slug}/`, { method: "DELETE" });
        await load();
      } finally {
        setDeleteId(null);
      }
    } else setDeleteId(null);
  };

  function estimateReadTime(htmlOrText: string): string {
    const text = (htmlOrText || "").replace(/<[^>]+>/g, " ").trim();
    const words = text.split(/\s+/).filter(Boolean).length;
    const min = Math.max(1, Math.ceil(words / 200));
    return `${min} min read`;
  }

  const handleImageChange = async (val: string | File) => {
    if (!editModal) return;
    if (val === "") {
      setEditModal({ ...editModal, image: "" });
      return;
    }
    if (typeof val === "string") {
      setEditModal({ ...editModal, image: val });
      return;
    }
    setImageUploading(true);
    try {
      const { path } = await hubUploadFile("/api/hub/cms/upload-image/", val, "file", { upload_to: "news/" });
      setEditModal({ ...editModal, image: path });
    } finally {
      setImageUploading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-bold text-slate-900">News</h1><p className="text-sm text-slate-500">{loading ? "…" : `${news.length} news articles`}</p></div>
        <button onClick={openNew} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800"><Plus className="h-4 w-4" /> Add News</button>
      </div>

      <div className="flex items-center gap-3 bg-white rounded-xl border border-slate-200 p-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" /><input type="text" placeholder="Search news..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      )}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-slate-100 bg-slate-50/50">
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Title</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Category</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Source</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Status</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Date</th>
            <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="px-4 py-3"><p className="font-medium text-slate-900 max-w-xs truncate">{item.title}</p><p className="text-xs text-slate-400">/news/{item.slug}</p></td>
                <td className="px-4 py-3 text-slate-600 text-xs">{item.category}</td>
                <td className="px-4 py-3 text-slate-500 text-xs">{item.source}</td>
                <td className="px-4 py-3"><span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[item.status]}`}>{item.status}</span></td>
                <td className="px-4 py-3 text-xs text-slate-500">{item.publishedAt || item.updatedAt}</td>
                <td className="px-4 py-3"><div className="flex items-center justify-end gap-1">
                  <button onClick={() => setPreviewModal(item)} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600" title="Preview"><Eye className="h-3.5 w-3.5" /></button>
                  {item.status === "published" && <Link href={`/news/${item.slug}`} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><ExternalLink className="h-3.5 w-3.5" /></Link>}
                  <button onClick={async () => { try { const full = await hubFetch<Record<string, unknown>>(`/api/hub/cms/news/${item.slug}/`); setEditModal(mapApiNewsItem(full)); setIsNew(false); } catch { setSaveError("Failed to load article"); } }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><Edit className="h-3.5 w-3.5" /></button>
                  <button onClick={() => setDeleteId(item.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); setSaveError(null); }} title={isNew ? "Add News Article" : "Edit News Article"} onSave={handleSave} wide>
        {editModal && (
          <div className="space-y-4">
            {saveError && <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{saveError}</p>}
            <StatusToggle status={editModal.status} onChange={(s) => setEditModal({ ...editModal, status: s })} />
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Title</label><input type="text" value={editModal.title} onChange={(e) => setEditModal({ ...editModal, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Category (Service)</label>
              <select
                value={editModal.categoryId ?? (editModal.category ? (services.find((s) => s.title === editModal.category)?.id ?? "") : "")}
                onChange={(e) => {
                  const id = e.target.value || null;
                  const title = id ? (services.find((s) => s.id === id)?.title ?? "") : "";
                  setEditModal({ ...editModal, categoryId: id, category: title });
                }}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900"
              >
                <option value="">No category</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>{s.title}</option>
                ))}
              </select>
            </div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Source</label><input type="text" value={editModal.source} onChange={(e) => setEditModal({ ...editModal, source: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="e.g. Gulf News" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Excerpt</label><textarea value={editModal.excerpt} onChange={(e) => setEditModal({ ...editModal, excerpt: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900" /></div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Content (Rich Text)</label>
              <RichTextEditor value={editModal.content} onChange={(v) => setEditModal({ ...editModal, content: v })} />
              <p className="mt-1.5 text-xs text-slate-500">Estimated read time: {editModal.content ? estimateReadTime(editModal.content) : "—"}</p>
            </div>
            <ImageUpload label="Featured Image" value={editModal.image ? (editModal.image.startsWith("http") ? editModal.image : getMediaUrl(editModal.image)) : ""} onChange={handleImageChange} uploading={imageUploading} />
            <SeoFields metaTitle={editModal.metaTitle} metaDescription={editModal.metaDescription} metaKeywords={editModal.metaKeywords} onMetaTitleChange={(v) => setEditModal({ ...editModal, metaTitle: v })} onMetaDescriptionChange={(v) => setEditModal({ ...editModal, metaDescription: v })} onMetaKeywordsChange={(v) => setEditModal({ ...editModal, metaKeywords: v })} />
          </div>
        )}
      </CmsModal>

      <CmsModal isOpen={!!previewModal} onClose={() => setPreviewModal(null)} title="News Preview" wide>
        {previewModal && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[previewModal.status]}`}>{previewModal.status}</span>
              <span className="text-xs text-slate-500">{previewModal.category}</span>
              <span className="text-xs text-slate-400">Source: {previewModal.source}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">{previewModal.title}</h2>
            <p className="text-sm text-slate-600 italic">{previewModal.excerpt}</p>
            <div className="prose prose-sm max-w-none border-t border-slate-200 pt-4" dangerouslySetInnerHTML={{ __html: previewModal.content }} />
          </div>
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="news article" />
    </div>
  );
}
