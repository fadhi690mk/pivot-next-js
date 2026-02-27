"use client";

import { useState, useEffect, useCallback } from "react";
import { hubFetch, getMediaUrl, hubUploadFile } from "@/lib/api";
import { STATUS_BADGE, type HubClient } from "../data/mockHubData";
import { ImageUpload, CmsModal, StatusToggle, DeleteConfirm } from "./CmsFormElements";
import { Plus, Edit, Trash2, GripVertical, Loader2 } from "lucide-react";

type ContentStatus = "published" | "draft" | "archived";

function mapApiClient(r: Record<string, unknown>): HubClient {
  const logo = r.logo as string | null | undefined;
  return {
    id: String(r.id),
    title: (r.title as string) ?? "",
    logo: logo ? (String(logo).startsWith("http") ? String(logo) : getMediaUrl(logo)) : "",
    status: (r.status as ContentStatus) ?? "published",
    sortOrder: Number(r.sort_order) ?? 0,
  };
}

export default function HubClientsManagement() {
  const [clients, setClients] = useState<HubClient[]>([]);
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<Record<string, unknown>[]>("/api/hub/cms/clients/");
      setClients((Array.isArray(data) ? data : []).map(mapApiClient));
    } catch {
      setClients([]);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);
  const [editModal, setEditModal] = useState<HubClient | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [imageUploading, setImageUploading] = useState(false);

  const handleImageChange = async (val: string | File) => {
    if (!editModal) return;
    if (val === "") {
      setEditModal({ ...editModal, logo: "" });
      return;
    }
    if (typeof val === "string") {
      setEditModal({ ...editModal, logo: val });
      return;
    }
    setImageUploading(true);
    try {
      const { path } = await hubUploadFile("/api/hub/cms/upload-image/", val, "file", { upload_to: "clients/" });
      setEditModal({ ...editModal, logo: path });
    } finally {
      setImageUploading(false);
    }
  };

  const openNew = () => {
    setIsNew(true);
    setEditModal({ id: `cl${Date.now()}`, title: "", logo: "", status: "draft", sortOrder: clients.length + 1 });
  };

  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!editModal) return;
    setSaveError(null);
    setSaving(true);
    try {
      const payload: Record<string, unknown> = {
        title: editModal.title,
        status: editModal.status,
        sort_order: editModal.sortOrder,
      };
      if (editModal.logo === "" || !editModal.logo) payload.logo_path = "";
      else if (!editModal.logo.startsWith("http")) payload.logo_path = editModal.logo;
      if (isNew) {
        const created = await hubFetch<Record<string, unknown>>("/api/hub/cms/clients/", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setClients((prev) => [...prev, mapApiClient(created)]);
      } else {
        const updated = await hubFetch<Record<string, unknown>>(`/api/hub/cms/clients/${editModal.id}/`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setClients((prev) => prev.map((c) => (c.id === editModal.id ? mapApiClient(updated) : c)));
      }
      setEditModal(null);
      setIsNew(false);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await hubFetch(`/api/hub/cms/clients/${deleteId}/`, { method: "DELETE" });
      setClients((prev) => prev.filter((c) => c.id !== deleteId));
    } finally {
      setDeleteId(null);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Our Clients</h1>
          <p className="text-sm text-slate-500">{clients.length} clients shown in the marquee section</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800">
          <Plus className="h-4 w-4" /> Add Client
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      )}
      <div className="space-y-2">
        {[...clients].sort((a, b) => a.sortOrder - b.sortOrder).map((client) => (
          <div key={client.id} className="bg-white rounded-xl border border-slate-200 p-4 flex items-center gap-4">
            <GripVertical className="h-5 w-5 text-slate-300 shrink-0 cursor-grab" />
            <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-xs text-slate-400 shrink-0">
              {client.logo ? "Logo" : client.title.slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-900 text-sm">{client.title}</p>
            </div>
            <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[client.status]}`}>{client.status}</span>
            <div className="flex gap-1 shrink-0">
              <button onClick={() => { setEditModal(client); setIsNew(false); }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><Edit className="h-3.5 w-3.5" /></button>
              <button onClick={() => setDeleteId(client.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>

      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); setSaveError(null); }} title={isNew ? "Add Client" : "Edit Client"} onSave={handleSave}>
        {editModal && (
          <div className="space-y-4">
            {saveError && <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg">{saveError}</p>}
            <StatusToggle status={editModal.status} onChange={(s) => setEditModal({ ...editModal, status: s })} />
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Client Name</label><input type="text" value={editModal.title} onChange={(e) => setEditModal({ ...editModal, title: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500" /></div>
            <ImageUpload label="Client Logo" value={editModal.logo ? (editModal.logo.startsWith("http") ? editModal.logo : getMediaUrl(editModal.logo)) : ""} onChange={handleImageChange} uploading={imageUploading} />
          </div>
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="client" />
    </div>
  );
}
