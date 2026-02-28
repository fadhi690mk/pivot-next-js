"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { hubFetch, getMediaUrl, hubUploadFile } from "@/lib/api";
import { teamMembers as teamPageStaff } from "@/data/teamData";
import { mockRoles, STATUS_BADGE, type HubTeamMember } from "../data/mockHubData";
import { ImageUpload, SeoFields, CmsModal, StatusToggle, DeleteConfirm } from "./CmsFormElements";
import { Plus, Edit, Trash2, ExternalLink, GripVertical, Circle, CheckCircle2, KeyRound, Mail, RefreshCw, Loader2 } from "lucide-react";

type ContentStatus = "published" | "draft" | "archived";

function mapApiMember(r: Record<string, unknown>): HubTeamMember {
  const rolesList = Array.isArray(r.roles) ? (r.roles as { id: string; name: string }[]) : [];
  const img = r.image;
  const imageUrl = typeof img === "string" && img ? getMediaUrl(img) : "";
  return {
    id: String(r.id),
    name: (r.name as string) ?? "",
    role: (r.role as string) ?? (r.job_title as string) ?? "",
    department: ((r.department as string) || "team") as "management" | "team",
    bio: (r.bio as string) ?? "",
    image: imageUrl,
    email: (r.email as string) ?? "",
    phone: (r.phone as string) ?? "",
    specializations: Array.isArray(r.specializations) ? (r.specializations as string[]) : [],
    linkedServices: Array.isArray(r.linkedServices) ? (r.linkedServices as string[]) : [],
    linkedSubservices: Array.isArray(r.linkedSubservices) ? (r.linkedSubservices as string[]) : [],
    status: "published" as ContentStatus,
    sortOrder: typeof r.sort_order === "number" ? r.sort_order : 0,
    metaTitle: (r.meta_title as string) ?? "",
    metaDescription: (r.meta_description as string) ?? "",
    metaKeywords: (r.meta_keywords as string) ?? "",
    hubRole: rolesList.map((x) => x.name).join(", ") || "",
    roleIds: rolesList.map((x) => x.id),
    roles: rolesList,
    showOnWebsite: Boolean(r.show_on_website),
    isActive: true,
  };
}

/** Map public /team page data to Hub list when API is unavailable. Staff = team (same list). */
function teamPageToHubMember(m: (typeof teamPageStaff)[0], index: number): HubTeamMember {
  return {
    id: m.id,
    name: m.name,
    role: m.role,
    department: m.department,
    bio: m.bio,
    image: m.image || "",
    email: m.email ?? "",
    phone: m.phone ?? "",
    specializations: m.specializations ?? [],
    linkedServices: m.linkedServices ?? [],
    linkedSubservices: [],
    status: "published" as ContentStatus,
    sortOrder: index + 1,
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
    hubRole: "",
    roleIds: [],
    roles: [],
    showOnWebsite: true,
    isActive: true,
  };
}

type ApiRole = { id: string; name: string; description?: string; permissions?: string[] };

export default function HubTeamManagement() {
  const [members, setMembers] = useState<HubTeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [availableRoles, setAvailableRoles] = useState<ApiRole[]>([]);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<Record<string, unknown>[]>("/api/hub/cms/team/");
      setMembers((Array.isArray(data) ? data : []).map(mapApiMember));
    } catch {
      setMembers(teamPageStaff.map(teamPageToHubMember));
    } finally {
      setLoading(false);
    }
  }, []);
  const loadRoles = useCallback(async () => {
    try {
      const data = await hubFetch<ApiRole[]>("/api/auth/roles/");
      setAvailableRoles(Array.isArray(data) ? data : []);
    } catch {
      setAvailableRoles(mockRoles.map((r) => ({ id: r.id, name: r.name, description: r.description })));
    }
  }, []);
  useEffect(() => { load(); loadRoles(); }, [load, loadRoles]);
  const [editModal, setEditModal] = useState<HubTeamMember | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showSetPassword, setShowSetPassword] = useState(false);
  const [tempPassword, setTempPassword] = useState("");
  const [tempPasswordConfirm, setTempPasswordConfirm] = useState("");
  const [passwordActionMessage, setPasswordActionMessage] = useState<string | null>(null);
  const [passwordMessageType, setPasswordMessageType] = useState<"success" | "error" | null>(null);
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
      const { path } = await hubUploadFile("/api/hub/cms/upload-image/", val, "file", { upload_to: "team/" });
      setEditModal({ ...editModal, image: path });
    } catch {
      setSaveError("Image upload failed.");
    } finally {
      setImageUploading(false);
    }
  };

  const openNew = () => {
    setIsNew(true);
    setEditModal({
      id: `tm${Date.now()}`, name: "", role: "", department: "team", bio: "", image: "",
      email: "", phone: "", username: "", specializations: [], linkedServices: [], linkedSubservices: [], status: "draft",
      sortOrder: members.length + 1, metaTitle: "", metaDescription: "", metaKeywords: "",
      hubRole: "", roleIds: [], roles: [], showOnWebsite: false, isActive: true,
    });
    setShowSetPassword(false);
    setPasswordActionMessage(null);
    setPasswordMessageType(null);
    setSaveError(null);
  };

  const buildPayload = (m: HubTeamMember) => {
    const isExistingUrl = typeof m.image === "string" && m.image.startsWith("http");
    const imagePath = typeof m.image === "string" && m.image && !m.image.startsWith("http")
      ? m.image.replace(/^\/media\/?/, "")
      : "";
    const payload: Record<string, unknown> = {
      name: m.name.trim(),
      email: m.email.trim(),
      ...(isNew && tempPassword ? { password: tempPassword } : {}),
      job_title: m.role.trim(),
      department: m.department || "team",
      bio: m.bio || "",
      phone: m.phone || "",
      show_on_website: Boolean(m.showOnWebsite),
      sort_order: m.sortOrder,
      role_ids: m.roleIds ?? [],
      specializations: m.specializations ?? [],
      meta_title: (m.metaTitle ?? "").trim().slice(0, 255) || "",
      meta_description: (m.metaDescription ?? "").trim().slice(0, 500) || "",
      meta_keywords: (m.metaKeywords ?? "").trim().slice(0, 255) || "",
    };
    if (!isExistingUrl) payload.image = imagePath;
    return payload;
  };

  const handleSave = async () => {
    if (!editModal) return;
    if (!editModal.name?.trim() || !editModal.email?.trim()) {
      setSaveError("Name and email are required.");
      return;
    }
    setSaveLoading(true);
    setSaveError(null);
    try {
      const payload = buildPayload(editModal);
      if (isNew) {
        await hubFetch("/api/hub/cms/team/", {
          method: "POST",
          body: JSON.stringify(payload),
        });
      } else {
        await hubFetch(`/api/hub/cms/team/${editModal.id}/`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
      }
      await load();
      setEditModal(null);
      setIsNew(false);
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Save failed.");
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await hubFetch(`/api/hub/cms/team/${deleteId}/`, { method: "DELETE" });
      await load();
    } catch {
      setMembers((prev) => prev.filter((m) => m.id !== deleteId));
    }
    setDeleteId(null);
  };

  const toggleActive = (id: string) => {
    setMembers((prev) => prev.map((m) => m.id === id ? { ...m, isActive: !m.isActive } : m));
  };

  const handleSetPassword = async () => {
    if (!editModal) return;
    if (tempPassword.length < 8) {
      setPasswordActionMessage("Password must be at least 8 characters.");
      setPasswordMessageType("error");
      return;
    }
    if (tempPassword !== tempPasswordConfirm) {
      setPasswordActionMessage("Passwords do not match.");
      setPasswordMessageType("error");
      return;
    }
    try {
      await hubFetch(`/api/hub/cms/team/${editModal.id}/`, {
        method: "PATCH",
        body: JSON.stringify({ password: tempPassword }),
      });
      setEditModal({ ...editModal, hasHubAccess: true, inviteSentAt: undefined });
      setShowSetPassword(false);
      setTempPassword("");
      setTempPasswordConfirm("");
      setPasswordActionMessage("Password set successfully. Team member can log in with email and this password.");
      setPasswordMessageType("success");
    } catch (e) {
      setPasswordActionMessage(e instanceof Error ? e.message : "Failed to set password.");
      setPasswordMessageType("error");
    }
  };

  const handleResetPassword = async () => {
    if (!editModal?.email?.trim()) return;
    setPasswordActionMessage(null);
    try {
      await hubFetch("/api/auth/send-reset-link/", {
        method: "POST",
        body: JSON.stringify({ email: editModal.email.trim() }),
      });
      setEditModal((prev) => prev ? { ...prev, inviteSentAt: new Date().toISOString() } : null);
      setPasswordActionMessage(`Reset link sent to ${editModal.email}. They can set a new password from the link.`);
      setPasswordMessageType("success");
    } catch (e) {
      setPasswordActionMessage(e instanceof Error ? e.message : "Failed to send reset link.");
      setPasswordMessageType("error");
    }
  };

  const handleSendInvite = async () => {
    if (!editModal) return;
    if (!editModal.email?.trim()) {
      setPasswordActionMessage("Add an email address first.");
      setPasswordMessageType("error");
      return;
    }
    setPasswordActionMessage(null);
    try {
      await hubFetch("/api/auth/send-invite/", {
        method: "POST",
        body: JSON.stringify({ user_id: editModal.id }),
      });
      setEditModal((prev) => prev ? { ...prev, inviteSentAt: new Date().toISOString() } : null);
      setPasswordActionMessage(`Invite sent to ${editModal.email}. They can set their password from the link.`);
      setPasswordMessageType("success");
    } catch (e) {
      setPasswordActionMessage(e instanceof Error ? e.message : "Failed to send invite.");
      setPasswordMessageType("error");
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Team</h1>
          <p className="text-sm text-slate-500">Same as public /team page. {members.length} members • {members.filter(m => m.showOnWebsite).length} shown on website</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800">
          <Plus className="h-4 w-4" /> Add member
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      )}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              <th className="w-8 px-2"></th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Name</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Role</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Hub Role</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Login</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Department</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Active</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Status</th>
              <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((m) => (
              <tr key={m.id} className={`hover:bg-slate-50 ${!m.isActive ? "opacity-60" : ""}`}>
                <td className="px-2 text-slate-300"><GripVertical className="h-4 w-4" /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                      {m.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{m.name}</p>
                      <p className="text-xs text-slate-400">{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-600 text-xs max-w-[150px] truncate">{m.role}</td>
                <td className="px-4 py-3">
                  {m.hubRole ? <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full font-medium">{m.hubRole}</span> : <span className="text-xs text-slate-400">—</span>}
                </td>
                <td className="px-4 py-3">
                  {m.hasHubAccess ? <span className="text-xs text-green-600 font-medium">Has access</span> : m.inviteSentAt ? <span className="text-xs text-amber-600">Invite sent</span> : <span className="text-xs text-slate-400">—</span>}
                </td>
                <td className="px-4 py-3"><span className="capitalize text-xs text-slate-500">{m.department}</span></td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleActive(m.id)} className="flex items-center gap-1">
                    {m.isActive ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <Circle className="h-4 w-4 text-slate-300" />}
                    <span className={`text-xs ${m.isActive ? "text-green-700" : "text-slate-400"}`}>{m.isActive ? "Active" : "Inactive"}</span>
                  </button>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[m.status]}`}>{m.status}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <Link href="/team" target="_blank" rel="noopener noreferrer" className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><ExternalLink className="h-3.5 w-3.5" /></Link>
                    <button onClick={() => { setEditModal(m); setIsNew(false); setShowSetPassword(false); setPasswordActionMessage(null); setPasswordMessageType(null); }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600"><Edit className="h-3.5 w-3.5" /></button>
                    <button onClick={() => setDeleteId(m.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); }} title={isNew ? "Add team member" : "Edit team member"} onSave={handleSave} wide>
        {editModal && (
          <div className="space-y-4">
            {saveError && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{saveError}</p>}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <StatusToggle status={editModal.status} onChange={(s) => setEditModal({ ...editModal, status: s })} />
              <div className="flex items-center gap-3 flex-wrap">
                <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input type="checkbox" checked={editModal.isActive} onChange={(e) => setEditModal({ ...editModal, isActive: e.target.checked })} className="w-3.5 h-3.5 rounded border-slate-300 text-green-600" />
                  Active in Hub
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input type="checkbox" checked={editModal.showOnWebsite ?? false} onChange={(e) => setEditModal({ ...editModal, showOnWebsite: e.target.checked })} className="w-3.5 h-3.5 rounded border-slate-300 text-green-600" />
                  Show on public /team page
                </label>
                <select value={editModal.department} onChange={(e) => setEditModal({ ...editModal, department: e.target.value as "management" | "team" })} className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="management">Management</option>
                  <option value="team">Team</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Full Name</label><input type="text" value={editModal.name} onChange={(e) => setEditModal({ ...editModal, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Job Title / Role</label><input type="text" value={editModal.role} onChange={(e) => setEditModal({ ...editModal, role: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Email</label><input type="email" value={editModal.email} onChange={(e) => setEditModal({ ...editModal, email: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Phone</label><input type="tel" value={editModal.phone} onChange={(e) => setEditModal({ ...editModal, phone: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            </div>

            {/* Login & access: username, set password, reset, invite */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 space-y-4">
              <div className="flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-slate-600" />
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Login & access</label>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Username</label>
                <input type="text" value={editModal.username ?? ""} onChange={(e) => setEditModal({ ...editModal, username: e.target.value || undefined })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="Leave blank to use email as login" />
              </div>
              {passwordActionMessage && (
                <p className={`text-xs rounded-lg px-3 py-2 ${passwordMessageType === "error" ? "text-red-700 bg-red-50 border border-red-200" : "text-green-700 bg-green-50 border border-green-200"}`}>{passwordActionMessage}</p>
              )}
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => { setShowSetPassword(!showSetPassword); setPasswordActionMessage(null); }} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-lg bg-white text-slate-700 hover:bg-slate-50">
                  <KeyRound className="h-3.5 w-3.5" /> Set password
                </button>
                <button type="button" onClick={() => { handleResetPassword(); }} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-lg bg-white text-slate-700 hover:bg-slate-50">
                  <RefreshCw className="h-3.5 w-3.5" /> Send reset link
                </button>
                <button type="button" onClick={() => { handleSendInvite(); }} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-blue-200 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100">
                  <Mail className="h-3.5 w-3.5" /> Send invite
                </button>
              </div>
              {showSetPassword && (
                <div className="pt-2 border-t border-slate-200 space-y-2">
                  <input type="password" value={tempPassword} onChange={(e) => setTempPassword(e.target.value)} placeholder="New password (min 8 characters)" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" />
                  <input type="password" value={tempPasswordConfirm} onChange={(e) => setTempPasswordConfirm(e.target.value)} placeholder="Confirm password" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" />
                  <button type="button" onClick={handleSetPassword} className="px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800">Confirm set password</button>
                </div>
              )}
            </div>

            {/* Roles (M2M): hub access and permissions */}
            <div className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 space-y-2">
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">Roles</label>
              <p className="text-xs text-slate-500">Assign one or more hub roles for permissions. Uses backend roles when available.</p>
              <div className="flex flex-wrap gap-2">
                {(availableRoles.length ? availableRoles : mockRoles).map((r) => {
                  const roleId = r.id;
                  const selected = (editModal.roleIds ?? []).includes(roleId);
                  return (
                    <label key={r.id} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white cursor-pointer hover:bg-slate-50">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={(e) => {
                          const ids = editModal.roleIds ?? [];
                          const next = e.target.checked ? [...ids, roleId] : ids.filter((id) => id !== roleId);
                          setEditModal({ ...editModal, roleIds: next, hubRole: next.map((id) => (availableRoles.length ? availableRoles : mockRoles).find((x) => x.id === id)?.name ?? id).join(", ") });
                        }}
                        className="w-3.5 h-3.5 rounded border-slate-300 text-green-600"
                      />
                      <span className="text-sm text-slate-700">{r.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Bio</label><textarea value={editModal.bio} onChange={(e) => setEditModal({ ...editModal, bio: e.target.value })} rows={3} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Specializations (comma-separated)</label><input type="text" value={editModal.specializations.join(", ")} onChange={(e) => setEditModal({ ...editModal, specializations: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            {((editModal.linkedServices?.length ?? 0) > 0 || (editModal.linkedSubservices?.length ?? 0) > 0) && (
              <div className="rounded-lg border border-slate-200 bg-slate-50/50 p-3">
                <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Expert for (set on Service / Sub-service)</p>
                {editModal.linkedServices?.length > 0 && <p className="text-sm text-slate-600"><span className="font-medium">Services:</span> {editModal.linkedServices.join(", ")}</p>}
                {(editModal.linkedSubservices ?? []).length > 0 && <p className="text-sm text-slate-600 mt-1"><span className="font-medium">Sub-services:</span> {(editModal.linkedSubservices ?? []).join(", ")}</p>}
              </div>
            )}
            <ImageUpload
              label="Profile Photo"
              value={typeof editModal.image === "string" && editModal.image ? (editModal.image.startsWith("http") ? editModal.image : getMediaUrl(editModal.image)) : ""}
              onChange={handleImageChange}
              uploading={imageUploading}
            />
            <SeoFields metaTitle={editModal.metaTitle} metaDescription={editModal.metaDescription} metaKeywords={editModal.metaKeywords} onMetaTitleChange={(v) => setEditModal({ ...editModal, metaTitle: v })} onMetaDescriptionChange={(v) => setEditModal({ ...editModal, metaDescription: v })} onMetaKeywordsChange={(v) => setEditModal({ ...editModal, metaKeywords: v })} />
          </div>
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="team member" />
    </div>
  );
}
