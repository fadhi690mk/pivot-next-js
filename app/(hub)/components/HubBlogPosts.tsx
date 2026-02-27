"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { getMediaUrl, hubFetch, hubUploadFile } from "@/lib/api";
import { STATUS_BADGE, type HubBlogPost, type ContentStatus } from "../data/mockHubData";
import { ImageUpload, SeoFields, CmsModal, StatusToggle, DeleteConfirm } from "./CmsFormElements";
import RichTextEditor from "./RichTextEditor";
import { Search, Plus, Edit, Trash2, ExternalLink, Eye, Loader2 } from "lucide-react";

function estimateReadTime(htmlOrText: string): string {
  const text = (htmlOrText || "").replace(/<[^>]+>/g, " ").trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  const min = Math.max(1, Math.ceil(words / 200));
  return `${min} min read`;
}

function mapApiBlogPost(r: Record<string, unknown>): HubBlogPost {
  const cat = r.category as { id?: string; title?: string } | null;
  const pub = r.published_at as string | null;
  const img = r.image as string | null | undefined;
  return {
    id: String(r.id),
    title: (r.title as string) ?? "",
    slug: (r.slug as string) ?? "",
    category: (cat?.title as string) ?? "",
    categoryId: cat?.id ? String(cat.id) : null,
    status: ((r.status as string) ?? "published") as ContentStatus,
    author: (r.author_name as string) ?? "",
    publishedAt: pub || undefined,
    updatedAt: pub ? pub.slice(0, 10) : "",
    views: Number(r.views) ?? 0,
    readTime: (r.read_time as string) ?? "—",
    excerpt: (r.excerpt as string) ?? "",
    content: (r.content as string) ?? "",
    image: img ? (String(img).startsWith("http") ? String(img) : (img as string)) : "",
    tags: Array.isArray(r.tags) ? (r.tags as string[]) : [],
    metaTitle: (r.meta_title as string) ?? "",
    metaDescription: (r.meta_description as string) ?? "",
    metaKeywords: "",
  };
}

type ServiceOption = { id: string; title: string };

export default function HubBlogPosts() {
  const [posts, setPosts] = useState<HubBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState<ServiceOption[]>([]);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<{ results?: Record<string, unknown>[] }>("/api/hub/cms/blog/");
      setPosts((Array.isArray(data?.results) ? data.results : []).map(mapApiBlogPost));
    } catch {
      setPosts([]);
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
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [editModal, setEditModal] = useState<HubBlogPost | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [previewModal, setPreviewModal] = useState<HubBlogPost | null>(null);
  const [imageUploading, setImageUploading] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const filtered = posts.filter((p) => {
    const q = search.toLowerCase();
    return (!q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) && (statusFilter === "all" || p.status === statusFilter);
  });

  const openNew = () => {
    setIsNew(true);
    setEditModal({ id: "", title: "", slug: "", category: "", categoryId: null, status: "published", author: "", updatedAt: "", views: 0, readTime: "", excerpt: "", content: "", image: "", tags: [], metaTitle: "", metaDescription: "", metaKeywords: "" });
  };

  const handleSave = async () => {
    if (!editModal) return;
    setSaveError(null);
    try {
      const payload: Record<string, unknown> = {
        title: editModal.title,
        category: editModal.categoryId || null,
        author_name: editModal.author,
        status: editModal.status,
        excerpt: editModal.excerpt,
        content: editModal.content,
        read_time: (editModal.readTime ?? "").trim() || "",
        tags: editModal.tags,
        meta_title: editModal.metaTitle || "",
        meta_description: editModal.metaDescription || "",
      };
      if (editModal.publishedAt) payload.published_at = editModal.publishedAt;
      if (editModal.image === "" || !editModal.image) payload.image_path = "";
      else if (!editModal.image.startsWith("http")) payload.image_path = editModal.image;
      if (isNew) {
        await hubFetch("/api/hub/cms/blog/", { method: "POST", body: JSON.stringify(payload) });
      } else {
        await hubFetch(`/api/hub/cms/blog/${editModal.slug}/`, { method: "PATCH", body: JSON.stringify(payload) });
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
    const post = posts.find((p) => p.id === deleteId);
    if (post) {
      try {
        await hubFetch(`/api/hub/cms/blog/${post.slug}/`, { method: "DELETE" });
        await load();
      } finally {
        setDeleteId(null);
      }
    } else setDeleteId(null);
  };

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
      const { path } = await hubUploadFile("/api/hub/cms/upload-image/", val, "file", { upload_to: "blog/" });
      setEditModal({ ...editModal, image: path });
    } finally {
      setImageUploading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div><h1 className="text-xl font-bold text-slate-900">Blog Posts</h1><p className="text-sm text-slate-500">{posts.length} posts total</p></div>
        <button onClick={openNew} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800"><Plus className="h-4 w-4" /> New Post</button>
      </div>
      <div className="flex items-center gap-3 bg-white rounded-xl border border-slate-200 p-3">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" /><input type="text" placeholder="Search posts..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"><option value="all">All Status</option><option value="published">Published</option><option value="draft">Draft</option><option value="archived">Archived</option></select>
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
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Status</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Author</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Read</th>
            <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Views</th>
            <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Actions</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((post) => (
              <tr key={post.id} className="hover:bg-slate-50">
                <td className="px-4 py-3"><p className="font-medium text-slate-900 max-w-xs truncate">{post.title}</p><p className="text-xs text-slate-400">/blog/{post.slug}</p></td>
                <td className="px-4 py-3 text-slate-600 text-xs">{post.category}</td>
                <td className="px-4 py-3"><span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[post.status]}`}>{post.status}</span></td>
                <td className="px-4 py-3 text-slate-600 text-xs">{post.author}</td>
                <td className="px-4 py-3 text-slate-500 text-xs">{post.readTime ?? "—"}</td>
                <td className="px-4 py-3 text-right text-slate-900 font-medium">{post.views.toLocaleString()}</td>
                <td className="px-4 py-3"><div className="flex items-center justify-end gap-1">
                  <button onClick={() => setPreviewModal(post)} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600" title="Preview"><Eye className="h-3.5 w-3.5" /></button>
                  {post.status === "published" && <Link href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><ExternalLink className="h-3.5 w-3.5" /></Link>}
                  <button onClick={async () => { try { const full = await hubFetch<Record<string, unknown>>(`/api/hub/cms/blog/${post.slug}/`); setEditModal(mapApiBlogPost(full)); setIsNew(false); } catch { setSaveError("Failed to load post"); } }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><Edit className="h-3.5 w-3.5" /></button>
                  <button onClick={() => setDeleteId(post.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); setSaveError(null); }} title={isNew ? "New Blog Post" : "Edit Blog Post"} onSave={handleSave} wide>
        {editModal && (
          <div className="space-y-4">
            {saveError && <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{saveError}</p>}
            <StatusToggle status={editModal.status} onChange={(s) => setEditModal({ ...editModal, status: s })} />
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Title</label><input type="text" value={editModal.title} onChange={(e) => setEditModal({ ...editModal, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Category (Service)</label>
                <select
                  value={editModal.categoryId ?? ""}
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
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Author</label><input type="text" value={editModal.author} onChange={(e) => setEditModal({ ...editModal, author: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            </div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Excerpt</label><textarea value={editModal.excerpt} onChange={(e) => setEditModal({ ...editModal, excerpt: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900" /></div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Read time</label>
              <input
                type="text"
                value={editModal.readTime ?? ""}
                onChange={(e) => setEditModal({ ...editModal, readTime: e.target.value })}
                placeholder="e.g. 5 min read (leave blank to auto-calculate from content)"
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900"
              />
              {editModal.content && !(editModal.readTime ?? "").trim() && (
                <p className="mt-1 text-xs text-slate-500">Estimated: {estimateReadTime(editModal.content)}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Content (Rich Text)</label>
              <RichTextEditor value={editModal.content} onChange={(v) => setEditModal({ ...editModal, content: v })} />
            </div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Tags (comma-separated)</label><input type="text" value={editModal.tags.join(", ")} onChange={(e) => setEditModal({ ...editModal, tags: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            <ImageUpload label="Featured Image" value={editModal.image ? (editModal.image.startsWith("http") ? editModal.image : getMediaUrl(editModal.image)) : ""} onChange={handleImageChange} uploading={imageUploading} />
            <SeoFields metaTitle={editModal.metaTitle} metaDescription={editModal.metaDescription} metaKeywords={editModal.metaKeywords} onMetaTitleChange={(v) => setEditModal({ ...editModal, metaTitle: v })} onMetaDescriptionChange={(v) => setEditModal({ ...editModal, metaDescription: v })} onMetaKeywordsChange={(v) => setEditModal({ ...editModal, metaKeywords: v })} />
          </div>
        )}
      </CmsModal>
      <CmsModal isOpen={!!previewModal} onClose={() => setPreviewModal(null)} title="Post Preview" wide>
        {previewModal && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[previewModal.status]}`}>{previewModal.status}</span>
              <span className="text-xs text-slate-500">{previewModal.category}</span>
              <span className="text-xs text-slate-400">by {previewModal.author}</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">{previewModal.title}</h2>
            <p className="text-sm text-slate-600 italic">{previewModal.excerpt}</p>
            <div className="prose prose-sm max-w-none border-t border-slate-200 pt-4" dangerouslySetInnerHTML={{ __html: previewModal.content }} />
            {previewModal.tags.length > 0 && <div className="flex flex-wrap gap-1 pt-2">{previewModal.tags.map((t) => <span key={t} className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">{t}</span>)}</div>}
          </div>
        )}
      </CmsModal>
      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="blog post" />
    </div>
  );
}
