"use client";

import { useState, useEffect, useCallback } from "react";
import { hubFetch } from "@/lib/api";
import { mockRoles, ALL_PERMISSIONS, type HubRole } from "../data/mockHubData";
import { CmsModal, DeleteConfirm } from "./CmsFormElements";
import { Plus, Edit, Trash2, Shield, Users, Check, Loader2 } from "lucide-react";

const PERMISSION_GROUPS: Record<string, string[]> = {
  "Lead Management": ALL_PERMISSIONS.filter((p) => p.startsWith("leads.")),
  "CMS": ALL_PERMISSIONS.filter((p) => p.startsWith("cms.")),
  "Configuration": ALL_PERMISSIONS.filter((p) => p.startsWith("config.")),
  "Invoices": ALL_PERMISSIONS.filter((p) => p.startsWith("invoices.")),
  "Audit": ALL_PERMISSIONS.filter((p) => p.startsWith("audit.")),
  "System": ALL_PERMISSIONS.filter((p) => p.startsWith("settings.")),
};

function mapApiRole(r: Record<string, unknown>): HubRole {
  return {
    id: String(r.id),
    name: (r.name as string) ?? "",
    description: (r.description as string) ?? "",
    permissions: Array.isArray(r.permissions) ? (r.permissions as string[]) : [],
    userCount: typeof r.user_count === "number" ? r.user_count : 0,
    createdAt: "",
  };
}

export default function HubRolesPermissions() {
  const [roles, setRoles] = useState<HubRole[]>(mockRoles);
  const [loading, setLoading] = useState(true);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [editModal, setEditModal] = useState<HubRole | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const loadRoles = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<Record<string, unknown>[]>("/api/auth/roles/");
      setRoles(Array.isArray(data) ? data.map(mapApiRole) : mockRoles);
    } catch {
      setRoles(mockRoles);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRoles();
  }, [loadRoles]);

  const openNew = () => {
    setIsNew(true);
    setSaveError(null);
    setEditModal({ id: `r${Date.now()}`, name: "", description: "", permissions: [], userCount: 0, createdAt: "" });
  };

  const handleSave = async () => {
    if (!editModal) return;
    if (!editModal.name?.trim()) {
      setSaveError("Role name is required.");
      return;
    }
    setSaveError(null);
    try {
      if (isNew) {
        await hubFetch("/api/auth/roles/", {
          method: "POST",
          body: JSON.stringify({
            name: editModal.name.trim(),
            description: editModal.description || "",
            permissions: editModal.permissions ?? [],
          }),
        });
      } else {
        await hubFetch(`/api/auth/roles/${editModal.id}/`, {
          method: "PATCH",
          body: JSON.stringify({
            name: editModal.name.trim(),
            description: editModal.description || "",
            permissions: editModal.permissions ?? [],
          }),
        });
      }
      await loadRoles();
      setEditModal(null);
      setIsNew(false);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Save failed.");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await hubFetch(`/api/auth/roles/${deleteId}/`, { method: "DELETE" });
      await loadRoles();
    } catch {
      setRoles((prev) => prev.filter((r) => r.id !== deleteId));
    }
    setDeleteId(null);
  };

  const togglePermission = (perm: string) => {
    if (!editModal) return;
    const has = editModal.permissions.includes(perm);
    setEditModal({
      ...editModal,
      permissions: has ? editModal.permissions.filter((p) => p !== perm) : [...editModal.permissions, perm],
    });
  };

  const toggleGroup = (perms: string[]) => {
    if (!editModal) return;
    const allSelected = perms.every((p) => editModal.permissions.includes(p));
    if (allSelected) {
      setEditModal({ ...editModal, permissions: editModal.permissions.filter((p) => !perms.includes(p)) });
    } else {
      setEditModal({ ...editModal, permissions: [...new Set([...editModal.permissions, ...perms])] });
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="h-5 w-5 text-slate-600" />
          <div>
            <h1 className="text-xl font-bold text-slate-900">Roles & Permissions</h1>
            <p className="text-sm text-slate-500">Manage user roles and access control (backend)</p>
          </div>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800">
          <Plus className="h-4 w-4" /> Add Role
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading roles…
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {roles.map((role) => (
          <div key={role.id} className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-slate-900">{role.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{role.description}</p>
              </div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => { setEditModal(role); setIsNew(false); }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><Edit className="h-3.5 w-3.5" /></button>
                {role.name !== "Admin" && <button onClick={() => setDeleteId(role.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>}
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
              <Users className="h-3.5 w-3.5" />
              <span>{role.userCount} user(s)</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {role.permissions.slice(0, 5).map((p) => (
                <span key={p} className="text-[9px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded font-mono">{p}</span>
              ))}
              {role.permissions.length > 5 && <span className="text-[9px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded">+{role.permissions.length - 5} more</span>}
            </div>
          </div>
        ))}
      </div>

      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); setSaveError(null); }} title={isNew ? "Create Role" : "Edit Role"} onSave={handleSave} wide>
        {editModal && (
          <div className="space-y-5">
            {saveError && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{saveError}</p>}
            <div className="grid grid-cols-2 gap-3">
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Role Name</label><input type="text" value={editModal.name} onChange={(e) => setEditModal({ ...editModal, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 font-medium" placeholder="Enter role name" /></div>
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Description</label><input type="text" value={editModal.description} onChange={(e) => setEditModal({ ...editModal, description: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 font-medium" placeholder="Brief description" /></div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-3 uppercase tracking-wider">Permissions</label>
              {Object.entries(PERMISSION_GROUPS).map(([group, perms]) => (
                perms.length > 0 && (
                  <div key={group} className="mb-4">
                    <button type="button" onClick={() => toggleGroup(perms)} className="flex items-center gap-2 text-xs font-semibold text-slate-600 mb-2 hover:text-slate-900">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${perms.every((p) => editModal.permissions.includes(p)) ? "bg-slate-900 border-slate-900" : "border-slate-300"}`}>
                        {perms.every((p) => editModal.permissions.includes(p)) && <Check className="h-3 w-3 text-white" />}
                      </div>
                      {group}
                    </button>
                    <div className="grid grid-cols-2 gap-1 ml-6">
                      {perms.map((perm) => (
                        <label key={perm} className="flex items-center gap-2 py-1 text-xs text-slate-600 cursor-pointer hover:text-slate-900">
                          <input type="checkbox" checked={editModal.permissions.includes(perm)} onChange={() => togglePermission(perm)} className="w-3.5 h-3.5 rounded border-slate-300 text-blue-600" />
                          <span className="font-mono">{perm}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="role" />
    </div>
  );
}
