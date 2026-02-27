"use client";

import { useState, useEffect, useCallback } from "react";
import { hubFetch } from "@/lib/api";
import { FAQ_CATEGORIES, STATUS_BADGE, type HubFaq } from "../data/mockHubData";
import { CmsModal, StatusToggle, DeleteConfirm } from "./CmsFormElements";
import { Plus, Edit, Trash2, MessageSquare, Loader2 } from "lucide-react";

type ContentStatus = "published" | "draft" | "archived";

function mapApiFaq(r: Record<string, unknown>): HubFaq {
  return {
    id: String(r.id),
    question: (r.question as string) ?? "",
    answer: (r.answer as string) ?? "",
    category: (r.category as string) ?? "global",
    status: (r.status as ContentStatus) ?? "draft",
    sortOrder: Number(r.sort_order) ?? 0,
  };
}

export default function HubFaqManagement() {
  const [faqs, setFaqs] = useState<HubFaq[]>([]);
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<Record<string, unknown>[]>("/api/hub/cms/faqs/?category=all");
      setFaqs((Array.isArray(data) ? data : []).map(mapApiFaq));
    } catch {
      setFaqs([]);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [editModal, setEditModal] = useState<HubFaq | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = faqs.filter((f) => categoryFilter === "all" || f.category === categoryFilter);

  const openNew = () => {
    setIsNew(true);
    setEditModal({ id: `f${Date.now()}`, question: "", answer: "", category: "global", status: "draft", sortOrder: faqs.length + 1 });
  };

  const [saveError, setSaveError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!editModal) return;
    setSaveError(null);
    try {
      const payload = { question: editModal.question, answer: editModal.answer, category: editModal.category, status: editModal.status, sort_order: editModal.sortOrder };
      if (isNew) {
        const created = await hubFetch<Record<string, unknown>>("/api/hub/cms/faqs/", { method: "POST", body: JSON.stringify(payload) });
        setFaqs((prev) => [...prev, mapApiFaq(created)]);
      } else {
        const updated = await hubFetch<Record<string, unknown>>(`/api/hub/cms/faqs/${editModal.id}/`, { method: "PATCH", body: JSON.stringify(payload) });
        setFaqs((prev) => prev.map((f) => (f.id === editModal.id ? mapApiFaq(updated) : f)));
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
      await hubFetch(`/api/hub/cms/faqs/${deleteId}/`, { method: "DELETE" });
      setFaqs((prev) => prev.filter((f) => f.id !== deleteId));
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">FAQs</h1>
          <p className="text-sm text-slate-500">Global and service-specific frequently asked questions</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800">
          <Plus className="h-4 w-4" /> Add FAQ
        </button>
      </div>

      <div className="flex items-center gap-3 bg-white rounded-xl border border-slate-200 p-3">
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">All Categories</option>
          {FAQ_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <span className="text-xs text-slate-500">{filtered.length} items</span>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      )}
      <div className="space-y-2">
        {[...filtered].sort((a, b) => a.sortOrder - b.sortOrder).map((faq) => (
          <div key={faq.id} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-start gap-3">
              <MessageSquare className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-slate-900 text-sm">{faq.question}</p>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{faq.answer}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full font-medium">
                    {FAQ_CATEGORIES.find((c) => c.value === faq.category)?.label || faq.category}
                  </span>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[faq.status]}`}>{faq.status}</span>
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => { setEditModal(faq); setIsNew(false); }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><Edit className="h-3.5 w-3.5" /></button>
                <button onClick={() => setDeleteId(faq.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); setSaveError(null); }} title={isNew ? "Add FAQ" : "Edit FAQ"} onSave={handleSave}>
        {editModal && (
          <div className="space-y-4">
            {saveError && <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{saveError}</p>}
            <div className="flex items-center justify-between">
              <StatusToggle status={editModal.status} onChange={(s) => setEditModal({ ...editModal, status: s })} />
              <select value={editModal.category} onChange={(e) => setEditModal({ ...editModal, category: e.target.value })} className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500">
                {FAQ_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Question</label><input type="text" value={editModal.question} onChange={(e) => setEditModal({ ...editModal, question: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 font-medium" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Answer</label><textarea value={editModal.answer} onChange={(e) => setEditModal({ ...editModal, answer: e.target.value })} rows={5} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900 font-medium" /></div>
          </div>
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="FAQ" />
    </div>
  );
}
