"use client";

import { useState, useEffect, useCallback } from "react";
import { CmsModal, StatusToggle, DeleteConfirm } from "./CmsFormElements";
import { Plus, Edit, Trash2, Calculator, Loader2 } from "lucide-react";
import { STATUS_BADGE } from "../data/mockHubData";
import type { ContentStatus } from "../data/mockHubData";
import { hubFetch } from "@/lib/api";

interface CalcActivity {
  id: string;
  label: string;
  icon: string;
  status: ContentStatus;
  sort_order: number;
}

interface CalcJurisdiction {
  id: string;
  label: string;
  description: string;
  base_price: number;
  basePrice: number;
  status: ContentStatus;
}

export default function HubCalculatorConfig() {
  const [activities, setActivities] = useState<CalcActivity[]>([]);
  const [jurisdictions, setJurisdictions] = useState<CalcJurisdiction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editActivity, setEditActivity] = useState<CalcActivity | null>(null);
  const [editJurisdiction, setEditJurisdiction] = useState<CalcJurisdiction | null>(null);
  const [isNewActivity, setIsNewActivity] = useState(false);
  const [isNewJurisdiction, setIsNewJurisdiction] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{ type: "activity" | "jurisdiction"; id: string } | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchConfig = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await hubFetch<{
        activities?: CalcActivity[];
        jurisdictions?: CalcJurisdiction[];
      }>("/api/hub/config/calculator/");
      setActivities((data.activities ?? []).map((a) => ({ ...a, status: (a.status as ContentStatus) || "published" })));
      setJurisdictions((data.jurisdictions ?? []).map((j) => ({ ...j, basePrice: j.base_price ?? j.basePrice ?? 0, status: (j.status as ContentStatus) || "published" })));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load calculator config");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      if (deleteTarget.type === "activity") {
        await hubFetch(`/api/hub/config/calculator/activities/${encodeURIComponent(deleteTarget.id)}/`, { method: "DELETE" });
        setActivities((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      } else {
        await hubFetch(`/api/hub/config/calculator/jurisdictions/${encodeURIComponent(deleteTarget.id)}/`, { method: "DELETE" });
        setJurisdictions((prev) => prev.filter((j) => j.id !== deleteTarget.id));
      }
    } catch {
      // keep modal open on error
    } finally {
      setSaving(false);
      setDeleteTarget(null);
    }
  };

  const saveActivity = async () => {
    if (!editActivity) return;
    setSaving(true);
    try {
      if (isNewActivity) {
        const created = await hubFetch<CalcActivity>("/api/hub/config/calculator/activities/", {
          method: "POST",
          body: JSON.stringify({ id: editActivity.id || undefined, label: editActivity.label, icon: editActivity.icon || null, status: editActivity.status, sort_order: editActivity.sort_order ?? 0 }),
        });
        setActivities((prev) => [...prev, { ...created, status: (created.status as ContentStatus) || "published" }]);
      } else {
        const updated = await hubFetch<CalcActivity>(`/api/hub/config/calculator/activities/${encodeURIComponent(editActivity.id)}/`, {
          method: "PATCH",
          body: JSON.stringify({ label: editActivity.label, icon: editActivity.icon || null, status: editActivity.status, sort_order: editActivity.sort_order }),
        });
        setActivities((prev) => prev.map((a) => (a.id === editActivity.id ? { ...updated, status: (updated.status as ContentStatus) || "published" } : a)));
      }
      setEditActivity(null);
      setIsNewActivity(false);
    } catch {
      // keep modal open
    } finally {
      setSaving(false);
    }
  };

  const saveJurisdiction = async () => {
    if (!editJurisdiction) return;
    setSaving(true);
    try {
      if (isNewJurisdiction) {
        const created = await hubFetch<CalcJurisdiction>("/api/hub/config/calculator/jurisdictions/", {
          method: "POST",
          body: JSON.stringify({ id: editJurisdiction.id || undefined, label: editJurisdiction.label, description: editJurisdiction.description || null, base_price: editJurisdiction.basePrice ?? editJurisdiction.base_price, status: editJurisdiction.status }),
        });
        setJurisdictions((prev) => [...prev, { ...created, basePrice: created.base_price ?? (created as { basePrice?: number }).basePrice ?? 0, status: (created.status as ContentStatus) || "published" }]);
      } else {
        const updated = await hubFetch<CalcJurisdiction>(`/api/hub/config/calculator/jurisdictions/${encodeURIComponent(editJurisdiction.id)}/`, {
          method: "PATCH",
          body: JSON.stringify({ label: editJurisdiction.label, description: editJurisdiction.description, base_price: editJurisdiction.basePrice ?? editJurisdiction.base_price, status: editJurisdiction.status }),
        });
        setJurisdictions((prev) => prev.map((j) => (j.id === editJurisdiction.id ? { ...updated, basePrice: updated.base_price ?? (updated as { basePrice?: number }).basePrice ?? 0, status: (updated.status as ContentStatus) || "published" } : j)));
      }
      setEditJurisdiction(null);
      setIsNewJurisdiction(false);
    } catch {
      // keep modal open
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 max-w-5xl mx-auto flex items-center gap-2 text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading calculator config…
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div className="flex items-center gap-3">
        <Calculator className="h-5 w-5 text-slate-600" />
        <div>
          <h1 className="text-xl font-bold text-slate-900">Calculator Configuration</h1>
          <p className="text-sm text-slate-500">Manage cost calculator: business activities and jurisdictions. Services and sub-services are managed in CMS.</p>
        </div>
      </div>
      {error && <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">{error}</div>}

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-900">Step 1: Business Activities</h2>
          <button type="button" onClick={() => { setIsNewActivity(true); setEditActivity({ id: "", label: "", icon: "📦", status: "draft", sort_order: activities.length }); }} className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-lg hover:bg-slate-800"><Plus className="h-3 w-3" /> Add</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[...activities].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)).map((act) => (
            <div key={act.id} className="bg-white border border-slate-200 rounded-lg p-3 flex items-center gap-3">
              <span className="text-xl">{act.icon || "📦"}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{act.label}</p>
                <span className={`inline-flex px-1.5 py-0.5 rounded-full text-[9px] font-semibold capitalize ${STATUS_BADGE[act.status]}`}>{act.status}</span>
              </div>
              <div className="flex gap-0.5 shrink-0">
                <button type="button" onClick={() => { setEditActivity(act); setIsNewActivity(false); }} className="p-1 rounded hover:bg-slate-100 text-slate-400"><Edit className="h-3 w-3" /></button>
                <button type="button" onClick={() => setDeleteTarget({ type: "activity", id: act.id })} className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3 w-3" /></button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-900">Step 2: Jurisdictions</h2>
          <button type="button" onClick={() => { setIsNewJurisdiction(true); setEditJurisdiction({ id: "", label: "", description: "", base_price: 0, basePrice: 0, status: "draft" }); }} className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-lg hover:bg-slate-800"><Plus className="h-3 w-3" /> Add</button>
        </div>
        <div className="space-y-2">
          {jurisdictions.map((jur) => (
            <div key={jur.id} className="bg-white border border-slate-200 rounded-lg p-4 flex items-center gap-4">
              <div className="flex-1"><p className="text-sm font-medium text-slate-900">{jur.label}</p><p className="text-xs text-slate-500">{jur.description}</p></div>
              <div className="text-right shrink-0"><p className="text-sm font-bold text-slate-900">AED {(jur.basePrice ?? jur.base_price).toLocaleString()}</p><span className={`inline-flex px-1.5 py-0.5 rounded-full text-[9px] font-semibold capitalize ${STATUS_BADGE[jur.status]}`}>{jur.status}</span></div>
              <div className="flex gap-0.5">
                <button type="button" onClick={() => { setEditJurisdiction(jur); setIsNewJurisdiction(false); }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400"><Edit className="h-3.5 w-3.5" /></button>
                <button type="button" onClick={() => setDeleteTarget({ type: "jurisdiction", id: jur.id })} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          ))}
        </div>
      </section>
      <p className="text-xs text-slate-400 italic">Step 3 (Services) and Step 4 (Contact / Quote) on the public calculator use CMS services and sub-services; lead data is submitted as a lead.</p>

      <CmsModal isOpen={!!editActivity} onClose={() => { setEditActivity(null); setIsNewActivity(false); }} title={isNewActivity ? "Add Business Activity" : "Edit Business Activity"} onSave={saveActivity} saveLabel={saving ? "Saving…" : "Save"}>
        {editActivity && (
          <div className="space-y-4">
            <StatusToggle status={editActivity.status} onChange={(s) => setEditActivity({ ...editActivity, status: s })} />
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Label</label><input type="text" value={editActivity.label} onChange={(e) => setEditActivity({ ...editActivity, label: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Emoji Icon</label><input type="text" value={editActivity.icon} onChange={(e) => setEditActivity({ ...editActivity, icon: e.target.value })} className="w-16 px-3 py-2 text-sm border border-slate-200 rounded-lg text-center text-xl bg-white text-slate-900" /></div>
            {!isNewActivity && <div><label className="block text-xs font-medium text-slate-500 mb-1">ID</label><input type="text" value={editActivity.id} readOnly className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-500" /></div>}
          </div>
        )}
      </CmsModal>

      <CmsModal isOpen={!!editJurisdiction} onClose={() => { setEditJurisdiction(null); setIsNewJurisdiction(false); }} title={isNewJurisdiction ? "Add Jurisdiction" : "Edit Jurisdiction"} onSave={saveJurisdiction} saveLabel={saving ? "Saving…" : "Save"}>
        {editJurisdiction && (
          <div className="space-y-4">
            <StatusToggle status={editJurisdiction.status} onChange={(s) => setEditJurisdiction({ ...editJurisdiction, status: s })} />
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Label</label><input type="text" value={editJurisdiction.label} onChange={(e) => setEditJurisdiction({ ...editJurisdiction, label: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Description</label><input type="text" value={editJurisdiction.description} onChange={(e) => setEditJurisdiction({ ...editJurisdiction, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Base Price (AED)</label><input type="number" value={editJurisdiction.basePrice ?? editJurisdiction.base_price} onChange={(e) => setEditJurisdiction({ ...editJurisdiction, basePrice: Number(e.target.value), base_price: Number(e.target.value) })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            {!isNewJurisdiction && <div><label className="block text-xs font-medium text-slate-500 mb-1">ID</label><input type="text" value={editJurisdiction.id} readOnly className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-500" /></div>}
          </div>
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDeleteConfirm} itemName="item" />
    </div>
  );
}
