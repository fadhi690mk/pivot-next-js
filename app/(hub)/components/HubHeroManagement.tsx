"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { hubFetch, getMediaUrl, hubUploadFile } from "@/lib/api";
import { STATUS_BADGE, type HubHeroSlide } from "../data/mockHubData";
import { ImageUpload, CmsModal, StatusToggle, DeleteConfirm, INPUT_CLASS, TEXTAREA_CLASS, INPUT_CLASS_SM } from "./CmsFormElements";
import { Plus, Edit, Trash2, GripVertical, Eye, Loader2 } from "lucide-react";

type ContentStatus = "published" | "draft" | "archived";

function mapApiSlide(r: Record<string, unknown>): HubHeroSlide {
  const stats = (r.stats as Array<{ value?: string; label?: string }>) ?? [];
  const rawImage = (r.image ?? r.og_image) as string | null | undefined;
  return {
    id: String(r.id ?? ""),
    badge: String(r.badge ?? ""),
    title: String(r.title ?? ""),
    highlight: String(r.highlight ?? ""),
    subtitle: String(r.subtitle ?? ""),
    description: String(r.description ?? ""),
    image: getMediaUrl(rawImage),
    imagePath: rawImage ? String(rawImage) : undefined,
    keyServices: Array.isArray(r.key_services) ? (r.key_services as string[]) : [],
    stats: stats.map((s) => ({ value: String(s?.value ?? ""), label: String(s?.label ?? "") })),
    status: ((r.status as ContentStatus) ?? "draft") as ContentStatus,
    sortOrder: Number(r.sort_order) ?? 0,
  };
}

function HeroSlideForm({
  slide,
  onChange,
  onImageUpload,
}: {
  slide: HubHeroSlide;
  onChange: (s: HubHeroSlide) => void;
  onImageUpload: (file: File) => Promise<string>;
}) {
  const s = slide;
  const [uploading, setUploading] = useState(false);
  const set = (partial: Partial<HubHeroSlide>) => onChange({ ...s, ...partial });
  const setStat = (index: number, field: "value" | "label", value: string) => {
    const stats = [...(s.stats ?? [])];
    while (stats.length <= index) stats.push({ value: "", label: "" });
    stats[index] = { ...stats[index], [field]: value };
    set({ stats });
  };
  const handleImageChange = async (val: string | File) => {
    if (val === "") {
      set({ image: "", imagePath: "" });
      return;
    }
    if (typeof val !== "object" || !(val instanceof File)) return;
    setUploading(true);
    try {
      const path = await onImageUpload(val);
      set({ image: getMediaUrl(path), imagePath: path });
    } catch {
      // keep current image on error
    } finally {
      setUploading(false);
    }
  };
  return (
    <div className="space-y-4">
      <StatusToggle status={s.status ?? "draft"} onChange={(status) => set({ status })} />
      <div className="flex gap-4 items-center">
        <div className="w-24">
          <label className="block text-xs font-medium text-slate-500 mb-1">Sort order</label>
          <input
            type="number"
            min={0}
            value={s.sortOrder ?? 0}
            onChange={(e) => set({ sortOrder: parseInt(String(e.target.value), 10) || 0 })}
            className={INPUT_CLASS_SM}
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Badge Text</label>
        <input
          type="text"
          value={s.badge ?? ""}
          onChange={(e) => set({ badge: e.target.value })}
          className={INPUT_CLASS}
          placeholder="e.g. Complete Business Solutions"
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Title (before highlight)</label>
          <input type="text" value={s.title ?? ""} onChange={(e) => set({ title: e.target.value })} className={INPUT_CLASS} />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Highlight (gold text)</label>
          <input type="text" value={s.highlight ?? ""} onChange={(e) => set({ highlight: e.target.value })} className={INPUT_CLASS} />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Subtitle (after highlight)</label>
          <input type="text" value={s.subtitle ?? ""} onChange={(e) => set({ subtitle: e.target.value })} className={INPUT_CLASS} />
        </div>
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Description</label>
        <textarea value={s.description ?? ""} onChange={(e) => set({ description: e.target.value })} rows={2} className={TEXTAREA_CLASS} />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Key Services (one per line)</label>
        <textarea
          value={(s.keyServices ?? []).join("\n")}
          onChange={(e) => set({ keyServices: e.target.value.split("\n") })}
          rows={3}
          className={TEXTAREA_CLASS + " font-mono"}
          placeholder="One service per line (press Enter for next)"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Stats (3 items)</label>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-1">
              <input
                type="text"
                placeholder="Value"
                value={s.stats?.[i]?.value ?? ""}
                onChange={(e) => setStat(i, "value", e.target.value)}
                className={INPUT_CLASS_SM + " w-1/2"}
              />
              <input
                type="text"
                placeholder="Label"
                value={s.stats?.[i]?.label ?? ""}
                onChange={(e) => setStat(i, "label", e.target.value)}
                className={INPUT_CLASS_SM + " w-1/2"}
              />
            </div>
          ))}
        </div>
      </div>
      <ImageUpload label="Hero Image" value={s.image ?? ""} onChange={handleImageChange} uploading={uploading} />
    </div>
  );
}

export default function HubHeroManagement() {
  const [slides, setSlides] = useState<HubHeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<Record<string, unknown>[]>("/api/hub/cms/hero/");
      setSlides((Array.isArray(data) ? data : []).map(mapApiSlide));
    } catch {
      setSlides([]);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);
  const [editModal, setEditModal] = useState<HubHeroSlide | null>(null);
  const [loadingEditId, setLoadingEditId] = useState<string | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [dropIndex, setDropIndex] = useState<number | null>(null);
  const [savingOrder, setSavingOrder] = useState(false);
  const dragNodeRef = useRef<HTMLDivElement | null>(null);

  const openNew = () => {
    setIsNew(true);
    setEditModal({
      id: `hs${Date.now()}`, badge: "", title: "", highlight: "", subtitle: "", description: "",
      image: "", keyServices: [], stats: [{ value: "", label: "" }, { value: "", label: "" }, { value: "", label: "" }],
      status: "draft", sortOrder: slides.length + 1,
    });
  };

  const openEdit = async (slide: HubHeroSlide) => {
    setIsNew(false);
    setEditModal(null);
    setLoadingEditId(slide.id);
    try {
      const raw = await hubFetch<Record<string, unknown>>(`/api/hub/cms/hero/${slide.id}/`);
      const data: Record<string, unknown> =
        raw && typeof raw === "object" && "id" in raw
          ? raw
          : (() => {
              if (raw && typeof raw === "object" && "data" in raw && raw.data && typeof raw.data === "object") return raw.data as Record<string, unknown>;
              if (raw && typeof raw === "object" && "result" in raw && raw.result && typeof raw.result === "object") return raw.result as Record<string, unknown>;
              return (raw ?? {}) as Record<string, unknown>;
            })();
      const mapped = mapApiSlide(data);
      const stats = (mapped.stats ?? []).slice(0, 3).map((s) => ({ value: s?.value ?? "", label: s?.label ?? "" }));
      while (stats.length < 3) stats.push({ value: "", label: "" });
      const toSet: HubHeroSlide = {
        ...mapped,
        stats,
      };
      setEditModal(toSet);
    } catch {
      setEditModal(null);
    } finally {
      setLoadingEditId(null);
    }
  };

  const handleSave = async () => {
    if (!editModal) return;
    try {
      const payload: Record<string, unknown> = {
        badge: editModal.badge,
        title: editModal.title,
        highlight: editModal.highlight,
        subtitle: editModal.subtitle,
        description: editModal.description,
        key_services: (editModal.keyServices ?? []).filter((k) => String(k).trim() !== ""),
        stats: editModal.stats.map((s) => ({ value: s.value, label: s.label })),
        status: editModal.status,
        sort_order: editModal.sortOrder,
      };
      if (editModal.imagePath !== undefined && editModal.imagePath !== "") {
        payload.image_path = editModal.imagePath;
      }
      if (isNew) {
        const created = await hubFetch<Record<string, unknown>>("/api/hub/cms/hero/", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setSlides((prev) => [...prev, mapApiSlide(created)]);
      } else {
        const updated = await hubFetch<Record<string, unknown>>(`/api/hub/cms/hero/${editModal.id}/`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setSlides((prev) => prev.map((s) => (s.id === editModal.id ? mapApiSlide(updated) : s)));
      }
      setEditModal(null);
      setIsNew(false);
    } catch {
      // Modal keeps open on error
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await hubFetch(`/api/hub/cms/hero/${deleteId}/`, { method: "DELETE" });
      setSlides((prev) => prev.filter((s) => s.id !== deleteId));
    } finally {
      setDeleteId(null);
    }
  };

  const orderedSlides = [...slides].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  const handleDragStart = (e: React.DragEvent, slideId: string) => {
    setDragId(slideId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", slideId);
    dragNodeRef.current = e.currentTarget as HTMLDivElement;
    (e.target as HTMLElement).style.opacity = "0.5";
  };

  const handleDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).style.opacity = "1";
    setDragId(null);
    setDropIndex(null);
    dragNodeRef.current = null;
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragId == null) return;
    const fromIndex = orderedSlides.findIndex((s) => s.id === dragId);
    if (fromIndex === -1 || fromIndex === index) return;
    setDropIndex(index);
  };

  const handleDragLeave = () => {
    setDropIndex(null);
  };

  const handleDrop = async (e: React.DragEvent, toIndex: number) => {
    e.preventDefault();
    const slideId = e.dataTransfer.getData("text/plain");
    if (!slideId) return;
    setDropIndex(null);
    setDragId(null);
    (e.target as HTMLElement).style.opacity = "1";
    const fromIndex = orderedSlides.findIndex((s) => s.id === slideId);
    if (fromIndex === -1 || fromIndex === toIndex) return;
    const reordered = orderedSlides.slice();
    const [removed] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, removed);
    const withNewOrder = reordered.map((s, i) => ({ ...s, sortOrder: i + 1 }));
    setSlides(withNewOrder);
    setSavingOrder(true);
    try {
      await Promise.all(
        withNewOrder.map((s) =>
          hubFetch(`/api/hub/cms/hero/${s.id}/`, {
            method: "PATCH",
            body: JSON.stringify({ sort_order: s.sortOrder }),
          })
        )
      );
    } catch {
      load();
    } finally {
      setSavingOrder(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Hero Slides</h1>
          <p className="text-sm text-slate-500">{slides.length} slides on the homepage carousel</p>
        </div>
        <div className="flex gap-2">
          <Link href="/" className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50" target="_blank" rel="noopener noreferrer">
            <Eye className="h-4 w-4" /> Preview
          </Link>
          <button onClick={openNew} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800">
            <Plus className="h-4 w-4" /> Add Slide
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      )}
      {!loading && slides.length > 0 && (
        <div className="flex items-center gap-4 px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
          <span className="w-5 shrink-0" />
          <span className="w-24 shrink-0">Preview</span>
          <span className="w-10 text-center shrink-0">Order</span>
          <span className="flex-1 min-w-0">Content</span>
          <span className="shrink-0">Status</span>
          <span className="shrink-0 w-[140px] text-right">Actions</span>
        </div>
      )}
      {savingOrder && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-2">
          <Loader2 className="h-4 w-4 animate-spin" /> Saving order…
        </div>
      )}
      <div className="space-y-3">
        {orderedSlides.map((slide, index) => (
          <div
            key={slide.id}
            draggable
            onDragStart={(e) => handleDragStart(e, slide.id)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, index)}
            className={`bg-white rounded-xl border p-4 flex items-center gap-4 hover:shadow-sm transition-shadow ${
              dragId === slide.id ? "opacity-50" : dropIndex === index ? "border-blue-400 ring-2 ring-blue-100" : "border-slate-200"
            } ${!dragId ? "cursor-default" : "cursor-grab active:cursor-grabbing"}`}
          >
            <GripVertical className="h-5 w-5 text-slate-300 shrink-0 cursor-grab pointer-events-none" aria-hidden />
            <div className="w-24 h-14 rounded-lg overflow-hidden bg-slate-100 shrink-0 flex items-center justify-center relative">
              {slide.image ? (
                <>
                  <img src={slide.image} alt="" className="w-full h-full object-cover" onError={(e) => { const el = e.target as HTMLImageElement; el.style.display = "none"; (el.nextElementSibling as HTMLElement)?.classList.remove("hidden"); }} />
                  <span className="hidden absolute inset-0 flex items-center justify-center text-xs text-slate-400 bg-slate-100">No image</span>
                </>
              ) : (
                <span className="text-xs text-slate-400">No image</span>
              )}
            </div>
            <div className="w-10 text-center shrink-0">
              <span className="text-xs font-medium text-slate-500" title="Sort order">{slide.sortOrder ?? 0}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-900 text-sm truncate">{slide.title} <span className="text-blue-600">{slide.highlight}</span> {slide.subtitle}</p>
              <p className="text-xs text-slate-500 mt-0.5">{slide.badge} • {(slide.description || "").slice(0, 80)}{(slide.description?.length ?? 0) > 80 ? "…" : ""}</p>
            </div>
            <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize shrink-0 ${STATUS_BADGE[slide.status]}`}>{slide.status}</span>
            <div className="flex gap-2 shrink-0">
              <button type="button" onClick={() => openEdit(slide)} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50 hover:border-slate-300">
                <Edit className="h-3.5 w-3.5" /> Edit
              </button>
              <button type="button" onClick={() => setDeleteId(slide.id)} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 text-xs font-medium hover:bg-red-50 hover:border-red-300">
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <CmsModal
        isOpen={!!editModal || !!loadingEditId}
        onClose={() => { setEditModal(null); setLoadingEditId(null); setIsNew(false); }}
        title={isNew ? "Add Hero Slide" : "Edit Hero Slide"}
        onSave={loadingEditId ? undefined : handleSave}
        wide
      >
        {loadingEditId && (
          <div className="flex items-center justify-center py-12 gap-2 text-slate-500">
            <Loader2 className="h-6 w-6 animate-spin" /> Loading slide…
          </div>
        )}
        {!loadingEditId && editModal && (
          <HeroSlideForm
            key={editModal.id}
            slide={editModal}
            onChange={setEditModal}
            onImageUpload={async (file) => {
              const { path } = await hubUploadFile("/api/hub/cms/upload-image/", file, "file");
              return path;
            }}
          />
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="hero slide" />
    </div>
  );
}
