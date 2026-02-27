"use client";

import { useState } from "react";
import { X, Loader2, Upload, Globe } from "lucide-react";

/** Shared input/textarea styles: light bg + dark text so content is always visible */
export const INPUT_CLASS =
  "w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500";
export const TEXTAREA_CLASS = INPUT_CLASS + " resize-none";
export const INPUT_CLASS_SM = "w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500";

// ============================================
// IMAGE UPLOAD (passes File to parent for upload)
// ============================================
interface ImageUploadProps {
  label: string;
  value: string;
  onChange: (val: string | File) => void;
  className?: string;
  uploading?: boolean;
}

export function ImageUpload({ label, value, onChange, className = "", uploading = false }: ImageUploadProps) {
  return (
    <div className={className}>
      <label className="block text-xs font-medium text-slate-500 mb-1.5">{label}</label>
      <div className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center hover:border-slate-400 transition-colors relative">
        {uploading ? (
          <div className="py-8 flex flex-col items-center gap-2 text-slate-500">
            <Loader2 className="h-8 w-8 animate-spin" />
            <span className="text-sm">Uploading…</span>
          </div>
        ) : value ? (
          <div className="relative inline-block">
            <img src={value} alt="" className="w-full h-32 object-cover rounded-lg bg-slate-100" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
            <button type="button" onClick={() => onChange("")} className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600">
              <X className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <label className="cursor-pointer block">
            <Upload className="h-8 w-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm text-slate-500 font-medium">Click to upload image</p>
            <p className="text-xs text-slate-400 mt-1">PNG, JPG, WebP up to 5MB</p>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) onChange(file);
                e.target.value = "";
              }}
            />
          </label>
        )}
      </div>
    </div>
  );
}

// ============================================
// SEO FIELDS
// ============================================
interface SeoFieldsProps {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  onMetaTitleChange: (val: string) => void;
  onMetaDescriptionChange: (val: string) => void;
  onMetaKeywordsChange: (val: string) => void;
}

export function SeoFields({
  metaTitle, metaDescription, metaKeywords,
  onMetaTitleChange, onMetaDescriptionChange, onMetaKeywordsChange,
}: SeoFieldsProps) {
  return (
    <div className="border border-slate-200 rounded-lg p-4 space-y-3 bg-slate-50/50">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
        <Globe className="h-3.5 w-3.5" />
        SEO Settings
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Meta Title <span className="text-slate-400">({metaTitle.length}/60)</span></label>
        <input type="text" value={metaTitle} onChange={(e) => onMetaTitleChange(e.target.value)} maxLength={60} className={INPUT_CLASS} placeholder="Page title for search engines" />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Meta Description <span className="text-slate-400">({metaDescription.length}/160)</span></label>
        <textarea value={metaDescription} onChange={(e) => onMetaDescriptionChange(e.target.value)} maxLength={160} rows={2} className={TEXTAREA_CLASS} placeholder="Brief description for search results" />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 mb-1">Meta Keywords</label>
        <input type="text" value={metaKeywords} onChange={(e) => onMetaKeywordsChange(e.target.value)} className={INPUT_CLASS} placeholder="keyword1, keyword2, keyword3" />
      </div>
    </div>
  );
}

// ============================================
// STATUS TOGGLE
// ============================================
interface StatusToggleProps {
  status: "published" | "draft" | "archived";
  onChange: (status: "published" | "draft" | "archived") => void;
}

export function StatusToggle({ status, onChange }: StatusToggleProps) {
  return (
    <div className="flex gap-1 bg-slate-100 rounded-lg p-0.5">
      {(["published", "draft", "archived"] as const).map((s) => (
        <button key={s} type="button" onClick={() => onChange(s)} className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize transition-colors ${status === s ? (s === "published" ? "bg-green-600 text-white" : s === "draft" ? "bg-yellow-500 text-white" : "bg-slate-500 text-white") : "text-slate-500 hover:text-slate-700"}`}>
          {s}
        </button>
      ))}
    </div>
  );
}

// ============================================
// MODAL WRAPPER
// ============================================
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onSave?: () => void | Promise<void>;
  saveLabel?: string;
  wide?: boolean;
}

export function CmsModal({ isOpen, onClose, title, children, onSave, saveLabel = "Save", wide }: ModalProps) {
  const [saving, setSaving] = useState(false);

  if (!isOpen) return null;

  const handleSave = async () => {
    if (!onSave) return;
    setSaving(true);
    try {
      await Promise.resolve(onSave());
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[5vh] px-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div className={`relative bg-white rounded-xl shadow-2xl w-full ${wide ? "max-w-3xl" : "max-w-xl"} max-h-[85vh] flex flex-col`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 shrink-0">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600" disabled={saving}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>
        {onSave && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 shrink-0">
            <button type="button" onClick={onClose} disabled={saving} className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 disabled:opacity-50">Cancel</button>
            <button type="button" onClick={handleSave} disabled={saving} className="px-5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center gap-2">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {saving ? "Saving..." : saveLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface DeleteConfirmProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName: string;
}

export function DeleteConfirm({ isOpen, onClose, onConfirm, itemName }: DeleteConfirmProps) {
  const [deleting, setDeleting] = useState(false);

  if (!isOpen) return null;

  const handleDelete = async () => {
    setDeleting(true);
    await new Promise((r) => setTimeout(r, 400));
    onConfirm();
    setDeleting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} aria-hidden />
      <div className="relative bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 text-center">
        <h3 className="text-lg font-bold text-slate-900 mb-2">Delete {itemName}?</h3>
        <p className="text-sm text-slate-500 mb-6">This action cannot be undone.</p>
        <div className="flex gap-3 justify-center">
          <button type="button" onClick={onClose} disabled={deleting} className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50">Cancel</button>
          <button type="button" onClick={handleDelete} disabled={deleting} className="px-4 py-2 text-sm font-medium bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 flex items-center gap-2">
            {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
