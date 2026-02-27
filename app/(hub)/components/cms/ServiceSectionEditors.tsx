"use client";

import { useState } from "react";
import { Plus, Trash2, GripVertical, ChevronDown, ChevronUp, Star, Pencil, Check, X } from "lucide-react";

interface ListEditorProps {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}

export function ListEditor({ label, items, onChange, placeholder = "Add item..." }: ListEditorProps) {
  const [draft, setDraft] = useState("");
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");

  const add = () => {
    const val = draft.trim();
    if (!val) return;
    onChange([...items, val]);
    setDraft("");
  };

  const remove = (idx: number) => {
    if (editingIndex === idx) setEditingIndex(null);
    onChange(items.filter((_, i) => i !== idx));
  };

  const move = (idx: number, dir: -1 | 1) => {
    if (editingIndex != null) return;
    const next = [...items];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  const startEdit = (idx: number) => {
    setEditingIndex(idx);
    setEditValue(items[idx] ?? "");
  };

  const saveEdit = () => {
    if (editingIndex == null) return;
    const val = editValue.trim();
    if (val) {
      const next = [...items];
      next[editingIndex] = val;
      onChange(next);
    }
    setEditingIndex(null);
    setEditValue("");
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditValue("");
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider">{label}</label>
      <div className="space-y-1">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 group">
            <GripVertical className="h-3.5 w-3.5 text-slate-300 shrink-0" />
            {editingIndex === idx ? (
              <>
                <input type="text" value={editValue} onChange={(e) => setEditValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), saveEdit())} className="flex-1 px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" autoFocus />
                <div className="flex items-center gap-0.5">
                  <button type="button" onClick={saveEdit} className="p-1 rounded hover:bg-green-50 text-green-600" title="Save"><Check className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={cancelEdit} className="p-1 rounded hover:bg-slate-100 text-slate-500" title="Cancel"><X className="h-3.5 w-3.5" /></button>
                </div>
              </>
            ) : (
              <>
                <span className="text-sm text-slate-800 flex-1">{item}</span>
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button type="button" onClick={() => startEdit(idx)} className="p-0.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600" title="Edit"><Pencil className="h-3 w-3" /></button>
                  <button type="button" onClick={() => move(idx, -1)} className="p-0.5 rounded hover:bg-slate-100 text-slate-400" title="Move up"><ChevronUp className="h-3 w-3" /></button>
                  <button type="button" onClick={() => move(idx, 1)} className="p-0.5 rounded hover:bg-slate-100 text-slate-400" title="Move down"><ChevronDown className="h-3 w-3" /></button>
                  <button type="button" onClick={() => remove(idx)} className="p-0.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600" title="Remove"><Trash2 className="h-3 w-3" /></button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input type="text" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())} placeholder={placeholder} className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        <button type="button" onClick={add} className="px-3 py-2 bg-slate-900 text-white text-xs font-medium rounded-lg hover:bg-slate-800 flex items-center gap-1"><Plus className="h-3 w-3" /> Add</button>
      </div>
    </div>
  );
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
  timeline: string;
}

interface ProcessStepsEditorProps {
  steps: ProcessStep[];
  onChange: (steps: ProcessStep[]) => void;
}

export function ProcessStepsEditor({ steps, onChange }: ProcessStepsEditorProps) {
  const add = () => {
    onChange([...steps, { id: `ps-${Date.now()}`, step: steps.length + 1, title: "", description: "", timeline: "" }]);
  };

  const update = (idx: number, field: keyof ProcessStep, value: string | number) => {
    const next = steps.map((s, i) => i === idx ? { ...s, [field]: value } : s);
    onChange(next);
  };

  const remove = (idx: number) => {
    onChange(steps.filter((_, i) => i !== idx).map((s, i) => ({ ...s, step: i + 1 })));
  };

  const move = (idx: number, dir: -1 | 1) => {
    const next = [...steps];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next.map((s, i) => ({ ...s, step: i + 1 })));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Process Steps</label>
        <button type="button" onClick={add} className="text-[11px] text-blue-600 hover:text-blue-800 font-medium flex items-center gap-0.5"><Plus className="h-3 w-3" /> Add Step</button>
      </div>
      {steps.map((step, idx) => (
        <div key={step.id} className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs flex items-center justify-center font-bold">{step.step}</span>
              <span className="text-xs text-slate-500">Step {step.step}</span>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => move(idx, -1)} className="p-1 rounded hover:bg-slate-100 text-slate-400"><ChevronUp className="h-3 w-3" /></button>
              <button type="button" onClick={() => move(idx, 1)} className="p-1 rounded hover:bg-slate-100 text-slate-400"><ChevronDown className="h-3 w-3" /></button>
              <button type="button" onClick={() => remove(idx)} className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3 w-3" /></button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              <input type="text" value={step.title} onChange={(e) => update(idx, "title", e.target.value)} placeholder="Step title" className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <input type="text" value={step.timeline} onChange={(e) => update(idx, "timeline", e.target.value)} placeholder="Timeline" className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <textarea value={step.description} onChange={(e) => update(idx, "description", e.target.value)} placeholder="Step description..." rows={2} className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      ))}
      {steps.length === 0 && <p className="text-xs text-slate-400 py-3 text-center">No process steps added yet</p>}
    </div>
  );
}

export interface PriceTier {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  popular: boolean;
}

interface PricingEditorProps {
  tiers: PriceTier[];
  onChange: (tiers: PriceTier[]) => void;
}

export function PricingEditor({ tiers, onChange }: PricingEditorProps) {
  const [featureDrafts, setFeatureDrafts] = useState<Record<string, string>>({});
  const [editingFeature, setEditingFeature] = useState<{ tierIdx: number; featureIdx: number } | null>(null);
  const [editFeatureValue, setEditFeatureValue] = useState("");

  const add = () => {
    onChange([...tiers, { id: `pt-${Date.now()}`, name: "", price: "", description: "", features: [], popular: false }]);
  };

  const update = (idx: number, field: keyof PriceTier, value: string | boolean) => {
    onChange(tiers.map((t, i) =>
      i === idx ? { ...t, [field]: value } : (field === "popular" && value ? { ...t, popular: false } : t)
    ));
  };

  const remove = (idx: number) => onChange(tiers.filter((_, i) => i !== idx));

  const addFeature = (tierIdx: number) => {
    const tierId = tiers[tierIdx].id;
    const val = (featureDrafts[tierId] || "").trim();
    if (!val) return;
    const next = [...tiers];
    next[tierIdx] = { ...next[tierIdx], features: [...next[tierIdx].features, val] };
    onChange(next);
    setFeatureDrafts({ ...featureDrafts, [tierId]: "" });
  };

  const removeFeature = (tierIdx: number, featureIdx: number) => {
    if (editingFeature?.tierIdx === tierIdx && editingFeature?.featureIdx === featureIdx) setEditingFeature(null);
    const next = [...tiers];
    next[tierIdx] = { ...next[tierIdx], features: next[tierIdx].features.filter((_, i) => i !== featureIdx) };
    onChange(next);
  };

  const startEditFeature = (tierIdx: number, featureIdx: number) => {
    setEditingFeature({ tierIdx, featureIdx });
    setEditFeatureValue(tiers[tierIdx].features[featureIdx] ?? "");
  };

  const saveEditFeature = () => {
    if (editingFeature == null || !editFeatureValue.trim()) return;
    const next = [...tiers];
    const feat = [...next[editingFeature.tierIdx].features];
    feat[editingFeature.featureIdx] = editFeatureValue.trim();
    next[editingFeature.tierIdx] = { ...next[editingFeature.tierIdx], features: feat };
    onChange(next);
    setEditingFeature(null);
    setEditFeatureValue("");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Pricing Packages</label>
        <button type="button" onClick={add} className="text-[11px] text-blue-600 hover:text-blue-800 font-medium flex items-center gap-0.5"><Plus className="h-3 w-3" /> Add Package</button>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {tiers.map((tier, idx) => (
          <div key={tier.id} className={`bg-white border rounded-lg p-3 space-y-2 ${tier.popular ? "border-blue-400 ring-1 ring-blue-100" : "border-slate-200"}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => update(idx, "popular", !tier.popular)} className={`p-1 rounded ${tier.popular ? "text-yellow-500" : "text-slate-300 hover:text-yellow-400"}`} title="Mark as popular">
                  <Star className={`h-4 w-4 ${tier.popular ? "fill-current" : ""}`} />
                </button>
                {tier.popular && <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">POPULAR</span>}
              </div>
              <button type="button" onClick={() => remove(idx)} className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input type="text" value={tier.name} onChange={(e) => update(idx, "name", e.target.value)} placeholder="Package name" className="px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input type="text" value={tier.price} onChange={(e) => update(idx, "price", e.target.value)} placeholder="AED 0,000" className="px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <input type="text" value={tier.description} onChange={(e) => update(idx, "description", e.target.value)} placeholder="Package description" className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <div className="space-y-1">
              <label className="text-[10px] font-medium text-slate-500">Features</label>
              {tier.features.map((f, fi) => (
                <div key={fi} className="flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50 rounded px-2 py-1 group">
                  {editingFeature?.tierIdx === idx && editingFeature?.featureIdx === fi ? (
                    <>
                      <input type="text" value={editFeatureValue} onChange={(e) => setEditFeatureValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), saveEditFeature())} className="flex-1 px-2 py-0.5 text-xs border border-slate-200 rounded bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500" autoFocus />
                      <button type="button" onClick={saveEditFeature} className="text-green-600 hover:text-green-700 p-0.5" title="Save"><Check className="h-3 w-3" /></button>
                      <button type="button" onClick={() => { setEditingFeature(null); setEditFeatureValue(""); }} className="text-slate-500 hover:text-slate-600 p-0.5" title="Cancel"><X className="h-3 w-3" /></button>
                    </>
                  ) : (
                    <>
                      <span className="flex-1">{f}</span>
                      <button type="button" onClick={() => startEditFeature(idx, fi)} className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-600 p-0.5" title="Edit"><Pencil className="h-2.5 w-2.5" /></button>
                      <button type="button" onClick={() => removeFeature(idx, fi)} className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500" title="Remove"><Trash2 className="h-2.5 w-2.5" /></button>
                    </>
                  )}
                </div>
              ))}
              <div className="flex gap-1">
                <input type="text" value={featureDrafts[tier.id] || ""} onChange={(e) => setFeatureDrafts({ ...featureDrafts, [tier.id]: e.target.value })} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addFeature(idx))} placeholder="Add feature..." className="flex-1 px-2 py-1 text-xs border border-slate-200 rounded bg-white text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500" />
                <button type="button" onClick={() => addFeature(idx)} className="px-2 py-1 text-xs bg-slate-800 text-white rounded hover:bg-slate-700">+</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {tiers.length === 0 && <p className="text-xs text-slate-400 py-3 text-center">No pricing packages added yet</p>}
    </div>
  );
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface FaqEditorProps {
  faqs: FaqItem[];
  onChange: (faqs: FaqItem[]) => void;
}

export function FaqEditor({ faqs, onChange }: FaqEditorProps) {
  const add = () => {
    onChange([...faqs, { id: `faq-${Date.now()}`, question: "", answer: "" }]);
  };

  const update = (idx: number, field: "question" | "answer", value: string) => {
    onChange(faqs.map((f, i) => i === idx ? { ...f, [field]: value } : f));
  };

  const remove = (idx: number) => onChange(faqs.filter((_, i) => i !== idx));

  const move = (idx: number, dir: -1 | 1) => {
    const next = [...faqs];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">FAQs</label>
        <button type="button" onClick={add} className="text-[11px] text-blue-600 hover:text-blue-800 font-medium flex items-center gap-0.5"><Plus className="h-3 w-3" /> Add FAQ</button>
      </div>
      {faqs.map((faq, idx) => (
        <div key={faq.id} className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-medium">FAQ #{idx + 1}</span>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => move(idx, -1)} className="p-0.5 rounded hover:bg-slate-100 text-slate-400"><ChevronUp className="h-3 w-3" /></button>
              <button type="button" onClick={() => move(idx, 1)} className="p-0.5 rounded hover:bg-slate-100 text-slate-400"><ChevronDown className="h-3 w-3" /></button>
              <button type="button" onClick={() => remove(idx)} className="p-0.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3 w-3" /></button>
            </div>
          </div>
          <input type="text" value={faq.question} onChange={(e) => update(idx, "question", e.target.value)} placeholder="Question" className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <textarea value={faq.answer} onChange={(e) => update(idx, "answer", e.target.value)} placeholder="Answer..." rows={2} className="w-full px-2.5 py-1.5 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      ))}
      {faqs.length === 0 && <p className="text-xs text-slate-400 py-3 text-center">No FAQs added yet</p>}
    </div>
  );
}

interface TeamLeadSelectorProps {
  value: string;
  onChange: (id: string) => void;
  members: { id: string; name: string; role: string }[];
}

export function TeamLeadSelector({ value, onChange, members }: TeamLeadSelectorProps) {
  const selected = members.find(m => m.id === value);
  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Dedicated Expert</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500">
        <option value="">Select team member...</option>
        {members.map(m => (
          <option key={m.id} value={m.id}>{m.name} — {m.role}</option>
        ))}
      </select>
      {selected && (
        <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-3 border border-slate-100">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-sm font-bold text-slate-600">{selected.name.charAt(0)}</div>
          <div>
            <p className="text-sm font-semibold text-slate-900">{selected.name}</p>
            <p className="text-xs text-slate-500">{selected.role}</p>
          </div>
        </div>
      )}
    </div>
  );
}

interface RelatedServicesSelectorProps {
  currentId: string;
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  allServices: { id: string; title: string }[];
}

export function RelatedServicesSelector({ currentId, selectedIds, onChange, allServices }: RelatedServicesSelectorProps) {
  const available = allServices.filter(s => s.id !== currentId);
  const toggle = (id: string) => {
    onChange(selectedIds.includes(id) ? selectedIds.filter(i => i !== id) : [...selectedIds, id]);
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Related Services</label>
      <div className="space-y-1">
        {available.map(s => (
          <label key={s.id} className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 cursor-pointer hover:bg-slate-50">
            <input type="checkbox" checked={selectedIds.includes(s.id)} onChange={() => toggle(s.id)} className="rounded border-slate-300" />
            <span className="text-sm text-slate-800">{s.title}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
