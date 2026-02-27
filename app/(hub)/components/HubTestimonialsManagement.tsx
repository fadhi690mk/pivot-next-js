"use client";

import { useState, useEffect, useCallback } from "react";
import { hubFetch, getMediaUrl, hubUploadFile } from "@/lib/api";
import { STATUS_BADGE, type HubTestimonial } from "../data/mockHubData";
import { ImageUpload, CmsModal, StatusToggle, DeleteConfirm } from "./CmsFormElements";
import { Plus, Edit, Trash2, Star, GripVertical, Loader2 } from "lucide-react";

type ContentStatus = "published" | "draft" | "archived";

function mapApiTestimonial(r: Record<string, unknown>): HubTestimonial {
  const img = r.image as string | null | undefined;
  return {
    id: String(r.id),
    name: (r.name as string) ?? "",
    role: (r.role as string) ?? "",
    company: (r.company as string) ?? "",
    content: (r.content as string) ?? "",
    rating: Number(r.rating) ?? 5,
    image: img ? (String(img).startsWith("http") ? String(img) : getMediaUrl(img)) : "",
    status: (r.status as ContentStatus) ?? "draft",
    sortOrder: Number(r.sort_order) ?? 0,
  };
}

export default function HubTestimonialsManagement() {
  const [testimonials, setTestimonials] = useState<HubTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<Record<string, unknown>[]>("/api/hub/cms/testimonials/");
      setTestimonials((Array.isArray(data) ? data : []).map(mapApiTestimonial));
    } catch {
      setTestimonials([]);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);
  const [editModal, setEditModal] = useState<HubTestimonial | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [imageUploading, setImageUploading] = useState(false);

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
      const { path } = await hubUploadFile("/api/hub/cms/upload-image/", val, "file", { upload_to: "testimonials/" });
      setEditModal({ ...editModal, image: path });
    } finally {
      setImageUploading(false);
    }
  };

  const openNew = () => {
    setIsNew(true);
    setEditModal({ id: `t${Date.now()}`, name: "", role: "", company: "", content: "", rating: 5, image: "", status: "draft", sortOrder: testimonials.length + 1 });
  };

  const [saveError, setSaveError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!editModal) return;
    setSaveError(null);
    try {
      const payload: Record<string, unknown> = {
        name: editModal.name,
        role: editModal.role,
        company: editModal.company,
        content: editModal.content,
        rating: editModal.rating,
        status: editModal.status,
        sort_order: editModal.sortOrder,
      };
      if (editModal.image === "" || !editModal.image) payload.image_path = "";
      else if (!editModal.image.startsWith("http")) payload.image_path = editModal.image;
      if (isNew) {
        const created = await hubFetch<Record<string, unknown>>("/api/hub/cms/testimonials/", { method: "POST", body: JSON.stringify(payload) });
        setTestimonials((prev) => [...prev, mapApiTestimonial(created)]);
      } else {
        const updated = await hubFetch<Record<string, unknown>>(`/api/hub/cms/testimonials/${editModal.id}/`, { method: "PATCH", body: JSON.stringify(payload) });
        setTestimonials((prev) => prev.map((t) => (t.id === editModal.id ? mapApiTestimonial(updated) : t)));
      }
      setEditModal(null);
      setIsNew(false);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Failed to save");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await hubFetch(`/api/hub/cms/testimonials/${deleteId}/`, { method: "DELETE" });
      setTestimonials((prev) => prev.filter((t) => t.id !== deleteId));
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Testimonials</h1>
          <p className="text-sm text-slate-500">{testimonials.length} testimonials displayed on homepage</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800">
          <Plus className="h-4 w-4" /> Add Testimonial
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...testimonials].sort((a, b) => a.sortOrder - b.sortOrder).map((t) => (
          <div key={t.id} className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-xs font-bold text-slate-500">
                  {t.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
              <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[t.status]}`}>{t.status}</span>
            </div>
            <p className="text-sm text-slate-600 mb-3 line-clamp-3">&quot;{t.content}&quot;</p>
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />)}
              </div>
              <div className="flex gap-1">
                <button onClick={() => { setEditModal(t); setIsNew(false); }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><Edit className="h-3.5 w-3.5" /></button>
                <button onClick={() => setDeleteId(t.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); setSaveError(null); }} title={isNew ? "Add Testimonial" : "Edit Testimonial"} onSave={handleSave}>
        {editModal && (
          <div className="space-y-4">
            {saveError && <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{saveError}</p>}
            <StatusToggle status={editModal.status} onChange={(s) => setEditModal({ ...editModal, status: s })} />
            <div className="grid grid-cols-2 gap-3">
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Name</label><input type="text" value={editModal.name} onChange={(e) => setEditModal({ ...editModal, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Role / Title</label><input type="text" value={editModal.role} onChange={(e) => setEditModal({ ...editModal, role: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            </div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Company</label><input type="text" value={editModal.company} onChange={(e) => setEditModal({ ...editModal, company: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Testimonial Content</label><textarea value={editModal.content} onChange={(e) => setEditModal({ ...editModal, content: e.target.value })} rows={4} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((r) => (
                  <button key={r} type="button" onClick={() => setEditModal({ ...editModal, rating: r })} className="p-1">
                    <Star className={`h-5 w-5 ${r <= editModal.rating ? "fill-yellow-400 text-yellow-400" : "text-slate-300"}`} />
                  </button>
                ))}
              </div>
            </div>
            <ImageUpload label="Client Photo" value={editModal.image ? (editModal.image.startsWith("http") ? editModal.image : getMediaUrl(editModal.image)) : ""} onChange={handleImageChange} uploading={imageUploading} />
          </div>
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="testimonial" />
    </div>
  );
}
