"use client";

import { useState } from "react";
import { mockSearchSuggestions, STATUS_BADGE, type HubSearchSuggestion } from "../data/mockHubData";
import { CmsModal, StatusToggle, DeleteConfirm } from "./CmsFormElements";
import { Plus, Edit, Trash2, Search, GripVertical } from "lucide-react";

const TYPE_LABELS: Record<string, string> = { page: "Page", service: "Service", subcategory: "Sub-service", blog: "Blog", team: "Team" };

export default function HubSearchSuggestions() {
  const [items, setItems] = useState(mockSearchSuggestions);
  const [editModal, setEditModal] = useState<HubSearchSuggestion | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openNew = () => {
    setIsNew(true);
    setEditModal({ id: `ss${Date.now()}`, title: "", description: "", type: "page", href: "/", keywords: [], status: "draft", sortOrder: items.length + 1 });
  };

  const handleSave = () => {
    if (!editModal) return;
    if (isNew) setItems((prev) => [...prev, editModal]);
    else setItems((prev) => prev.map((i) => (i.id === editModal.id ? editModal : i)));
    setEditModal(null); setIsNew(false);
  };

  const handleDelete = () => {
    if (deleteId) setItems((prev) => prev.filter((i) => i.id !== deleteId));
    setDeleteId(null);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Search className="h-5 w-5 text-slate-600" />
          <div>
            <h1 className="text-xl font-bold text-slate-900">Search Suggestions</h1>
            <p className="text-sm text-slate-500">Items shown in the global search dropdown</p>
          </div>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800"><Plus className="h-4 w-4" /> Add Item</button>
      </div>
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-slate-100 bg-slate-50/50">
            <th className="w-8 px-2"></th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Title</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Type</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">URL</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Keywords</th>
            <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Status</th>
            <th className="w-20"></th>
          </tr></thead>
          <tbody className="divide-y divide-slate-100">
            {[...items].sort((a, b) => a.sortOrder - b.sortOrder).map((item) => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="px-2 text-slate-300"><GripVertical className="h-4 w-4" /></td>
                <td className="px-4 py-3"><p className="font-medium text-slate-900">{item.title}</p><p className="text-xs text-slate-400">{item.description}</p></td>
                <td className="px-4 py-3 text-xs text-slate-600">{TYPE_LABELS[item.type]}</td>
                <td className="px-4 py-3 text-xs font-mono text-slate-500">{item.href}</td>
                <td className="px-4 py-3 text-xs text-slate-500">{item.keywords.join(", ")}</td>
                <td className="px-4 py-3"><span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[item.status]}`}>{item.status}</span></td>
                <td className="px-4 py-3"><div className="flex gap-1 justify-end">
                  <button onClick={() => { setEditModal(item); setIsNew(false); }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><Edit className="h-3.5 w-3.5" /></button>
                  <button onClick={() => setDeleteId(item.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); }} title={isNew ? "Add Search Suggestion" : "Edit Search Suggestion"} onSave={handleSave}>
        {editModal && (
          <div className="space-y-4">
            <StatusToggle status={editModal.status} onChange={(s) => setEditModal({ ...editModal, status: s })} />
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Title</label><input type="text" value={editModal.title} onChange={(e) => setEditModal({ ...editModal, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Description</label><input type="text" value={editModal.description} onChange={(e) => setEditModal({ ...editModal, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Type</label><select value={editModal.type} onChange={(e) => setEditModal({ ...editModal, type: e.target.value as HubSearchSuggestion["type"] })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg">{Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
              <div><label className="block text-xs font-medium text-slate-500 mb-1">URL (href)</label><input type="text" value={editModal.href} onChange={(e) => setEditModal({ ...editModal, href: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg font-mono" /></div>
            </div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Keywords (comma-separated)</label><input type="text" value={editModal.keywords.join(", ")} onChange={(e) => setEditModal({ ...editModal, keywords: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" /></div>
          </div>
        )}
      </CmsModal>
      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="search suggestion" />
    </div>
  );
}
