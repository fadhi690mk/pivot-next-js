"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { STATUS_LABELS, SOURCE_LABELS, STATUS_COLORS, PRIORITY_COLORS } from "../data/mockLeads";
import type { LeadStatus, LeadPriority, LeadNote } from "../data/mockLeads";
import { ArrowLeft, Mail, Phone, Building2, Tag, Calendar, MessageSquare, ChevronDown, CheckCircle, XCircle, Clock, Edit3, Loader2, Trophy, Ban, Bot, User } from "lucide-react";
import { CmsModal } from "./CmsFormElements";
import { hubFetch } from "@/lib/api";

type ApiLead = Record<string, unknown>;
type ApiNote = { id: string; text: string; author: string; created_at: string };
type ApiUser = { id: string; name: string };

function mapApiNote(n: ApiNote): LeadNote {
  return { id: n.id, text: n.text, author: n.author, date: n.created_at };
}

export default function HubLeadDetail() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : "";
  const [lead, setLead] = useState<ApiLead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [teamUsers, setTeamUsers] = useState<ApiUser[]>([]);

  const [status, setStatus] = useState<LeadStatus>("new");
  const [priority, setPriority] = useState<LeadPriority>("medium");
  const [assignedToId, setAssignedToId] = useState<string>("");
  const [estimatedValue, setEstimatedValue] = useState(0);
  const [notes, setNotes] = useState<LeadNote[]>([]);
  const [newNote, setNewNote] = useState("");
  const [addingNote, setAddingNote] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showLostModal, setShowLostModal] = useState(false);
  const [lostReason, setLostReason] = useState("");
  const [showEditModal, setShowEditModal] = useState(false);
  const [showFollowUpModal, setShowFollowUpModal] = useState(false);
  const [followUpDate, setFollowUpDate] = useState("");
  const [followUpNote, setFollowUpNote] = useState("");
  const [editData, setEditData] = useState({ name: "", email: "", phone: "", company: "", estimatedValue: 0 });
  const [savingEdit, setSavingEdit] = useState(false);
  const [converting, setConverting] = useState(false);
  const [patching, setPatching] = useState(false);

  const fetchLead = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await hubFetch<ApiLead>(`/api/leads/${encodeURIComponent(id)}/`);
      setLead(data);
      setStatus((data.status as LeadStatus) ?? "new");
      setPriority((data.priority as LeadPriority) ?? "medium");
      const assigned = data.assigned_to as { id?: string; name?: string } | null;
      setAssignedToId(assigned?.id ? String(assigned.id) : "");
      setEstimatedValue(Number(data.estimated_value) || 0);
      const rawNotes = (data.notes as ApiNote[]) ?? [];
      setNotes(rawNotes.map(mapApiNote));
      setEditData({
        name: (data.name as string) ?? "",
        email: (data.email as string) ?? "",
        phone: (data.phone as string) ?? "",
        company: (data.company as string) ?? "",
        estimatedValue: Number(data.estimated_value) || 0,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load lead");
      setLead(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchLead(); }, [fetchLead]);

  useEffect(() => {
    hubFetch<ApiUser[]>("/api/auth/users/")
      .then((list) => setTeamUsers(Array.isArray(list) ? list : []))
      .catch(() => setTeamUsers([]));
  }, []);

  const patchLead = async (payload: Record<string, unknown>) => {
    if (!id) return;
    setPatching(true);
    try {
      const data = await hubFetch<ApiLead>(`/api/leads/${encodeURIComponent(id)}/`, { method: "PATCH", body: JSON.stringify(payload) });
      setLead(data);
      if (payload.status !== undefined) setStatus(payload.status as LeadStatus);
      if (payload.priority !== undefined) setPriority(payload.priority as LeadPriority);
      if (payload.estimated_value !== undefined) setEstimatedValue(Number(payload.estimated_value));
      const assigned = data.assigned_to as { id?: string; name?: string } | null;
      setAssignedToId(assigned?.id ? String(assigned.id) : "");
      const rawNotes = (data.notes as ApiNote[]) ?? [];
      setNotes(rawNotes.map(mapApiNote));
    } finally {
      setPatching(false);
    }
  };

  const addNote = async () => {
    if (!newNote.trim() || !id) return;
    setAddingNote(true);
    try {
      const created = await hubFetch<ApiNote>(`/api/leads/${encodeURIComponent(id)}/notes/`, {
        method: "POST",
        body: JSON.stringify({ text: newNote.trim() }),
      });
      setNotes((prev) => [...prev, mapApiNote(created)]);
      setNewNote("");
    } finally {
      setAddingNote(false);
    }
  };

  const assignLead = async (userId: string) => {
    if (!id) return;
    const payload = userId ? { assigned_to: userId } : { assigned_to: null };
    try {
      await hubFetch(`/api/leads/${encodeURIComponent(id)}/assign/`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setAssignedToId(userId);
      await fetchLead();
    } catch {
      fetchLead();
    }
  };

  const changeStatus = (newStatus: LeadStatus) => {
    if (newStatus === "lost") { setShowLostModal(true); setShowStatusMenu(false); return; }
    setStatus(newStatus);
    setShowStatusMenu(false);
    patchLead({ status: newStatus });
  };

  const confirmLost = async () => {
    setStatus("lost");
    setShowLostModal(false);
    const reasonText = lostReason ? "Marked as Lost. Reason: " + lostReason : "Marked as Lost.";
    setLostReason("");
    await patchLead({ status: "lost" });
    if (id && lostReason) {
      try {
        const created = await hubFetch<ApiNote>(`/api/leads/${encodeURIComponent(id)}/notes/`, {
          method: "POST",
          body: JSON.stringify({ text: reasonText }),
        });
        setNotes((prev) => [...prev, mapApiNote(created)]);
      } catch {
        // ignore
      }
    }
  };

  const addFollowUp = () => {
    const text = "Follow-up scheduled: " + followUpDate + (followUpNote ? " — " + followUpNote : "");
    setNewNote(text);
    setShowFollowUpModal(false);
    setFollowUpDate("");
    setFollowUpNote("");
    setTimeout(() => addNote(), 0);
  };

  const convertLead = async () => {
    setConverting(true);
    try {
      await patchLead({ status: "won" });
    } finally {
      setConverting(false);
    }
  };

  const saveEdit = async () => {
    if (!id) return;
    setSavingEdit(true);
    try {
      await patchLead({
        name: editData.name,
        email: editData.email,
        phone: editData.phone,
        company: editData.company || null,
        estimated_value: editData.estimatedValue,
      });
      setShowEditModal(false);
    } finally {
      setSavingEdit(false);
    }
  };

  const handlePriorityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const p = e.target.value as LeadPriority;
    setPriority(p);
    patchLead({ priority: p });
  };

  if (loading && !lead) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <Link href="/hub/leads" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-4"><ArrowLeft className="h-4 w-4" /> Back</Link>
        <div className="flex items-center gap-2 text-slate-500"><Loader2 className="h-5 w-5 animate-spin" /> Loading lead…</div>
      </div>
    );
  }

  if (error || !lead) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <Link href="/hub/leads" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-4"><ArrowLeft className="h-4 w-4" /> Back</Link>
        <p className="text-slate-500">{error || "Lead not found."}</p>
      </div>
    );
  }

  const leadName = (lead.name as string) ?? "";
  const leadEmail = (lead.email as string) ?? "";
  const leadPhone = (lead.phone as string) ?? "";
  const leadCompany = lead.company as string | undefined;
  const leadCreatedAt = (lead.created_at as string) ?? "";
  const leadLastContactedAt = lead.last_contacted_at as string | undefined;
  const leadTags = Array.isArray(lead.tags) ? (lead.tags as { name?: string }[]).map((t) => (typeof t === "string" ? t : t?.name ?? "")) : [];
  const chatSummary = lead.chat_summary as string | null | undefined;
  const chatMessages = Array.isArray(lead.chat_messages) ? (lead.chat_messages as { role: string; content: string; created_at: string }[]) : [];
  const hasChat = Boolean(chatSummary || chatMessages.length > 0);

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <Link href="/hub/leads" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700">Back to Leads <ArrowLeft className="h-4 w-4" /></Link>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono text-slate-400">{id}</span>
              <div className="relative">
                <button type="button" onClick={() => setShowStatusMenu(!showStatusMenu)} disabled={patching} className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold " + STATUS_COLORS[status]}>
                  {STATUS_LABELS[status]} <ChevronDown className="h-3 w-3" />
                </button>
                {showStatusMenu && (
                  <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-lg shadow-lg py-1 z-10 min-w-[140px]">
                    {(Object.keys(STATUS_LABELS) as LeadStatus[]).map((s) => (
                      <button key={s} type="button" onClick={() => changeStatus(s)} className={"w-full text-left px-3 py-1.5 text-xs text-slate-900 hover:bg-slate-50 " + (status === s ? "font-bold" : "")}>{STATUS_LABELS[s]}</button>
                    ))}
                  </div>
                )}
              </div>
              <select value={priority} onChange={handlePriorityChange} disabled={patching} className={"px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize border-0 cursor-pointer " + PRIORITY_COLORS[priority]}>
                {(["low", "medium", "high", "urgent"] as LeadPriority[]).map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <h1 className="text-xl font-bold text-slate-900">{leadName}</h1>
            {leadCompany && <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1"><Building2 className="h-3.5 w-3.5" />{leadCompany}</p>}
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Estimated Value</p>
            <p className="text-2xl font-bold text-slate-900">AED {estimatedValue.toLocaleString()}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-100">
          <button type="button" onClick={() => setShowEditModal(true)} className="px-3 py-1.5 text-xs font-medium border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 flex items-center gap-1.5"><Edit3 className="h-3.5 w-3.5" /> Edit Details</button>
          <button type="button" onClick={() => setShowFollowUpModal(true)} className="px-3 py-1.5 text-xs font-medium border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> Add Follow-up</button>
          {status !== "won" && status !== "lost" && (
            <button type="button" onClick={convertLead} disabled={converting} className="px-3 py-1.5 text-xs font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center gap-1.5">{converting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trophy className="h-3.5 w-3.5" />} {converting ? "Converting..." : "Convert to Won"}</button>
          )}
          {status !== "lost" && status !== "won" && (
            <button type="button" onClick={() => setShowLostModal(true)} className="px-3 py-1.5 text-xs font-medium border border-red-200 text-red-600 rounded-lg hover:bg-red-50 flex items-center gap-1.5"><Ban className="h-3.5 w-3.5" /> Mark Lost</button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><Mail className="h-4 w-4 text-slate-500" /></div><div><p className="text-xs text-slate-500">Email</p><a href={"mailto:" + leadEmail} className="text-sm text-blue-600 hover:underline">{leadEmail}</a></div></div>
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><Phone className="h-4 w-4 text-slate-500" /></div><div><p className="text-xs text-slate-500">Phone</p><a href={"tel:" + leadPhone} className="text-sm text-blue-600 hover:underline">{leadPhone}</a></div></div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Service Interest</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div><p className="text-xs text-slate-500 mb-0.5">Service</p><p className="font-medium text-slate-900">{String(lead.service_interest ?? "")}</p></div>
              {lead.sub_service != null && lead.sub_service !== "" ? <div><p className="text-xs text-slate-500 mb-0.5">Sub-Service</p><p className="font-medium text-slate-900">{String(lead.sub_service)}</p></div> : null}
              {lead.jurisdiction != null && lead.jurisdiction !== "" ? <div><p className="text-xs text-slate-500 mb-0.5">Jurisdiction</p><p className="font-medium text-slate-900 capitalize">{String(lead.jurisdiction)}</p></div> : null}
              <div><p className="text-xs text-slate-500 mb-0.5">Source</p><p className="font-medium text-slate-900">{SOURCE_LABELS[(lead.source as keyof typeof SOURCE_LABELS) ?? "contact_form"]}</p></div>
            </div>
          </div>
          {hasChat && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                <Bot className="h-4 w-4 text-slate-500" /> AI Chat
              </h2>
              {chatSummary && (
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1.5">Summary</p>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap bg-slate-50 rounded-lg p-3">{chatSummary}</p>
                </div>
              )}
              {chatMessages.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-2">Chat transcript</p>
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {chatMessages.map((msg, idx) => (
                      <div key={idx} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                        <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${msg.role === "user" ? "bg-blue-100" : "bg-slate-200"}`}>
                          {msg.role === "user" ? <User className="h-3.5 w-3.5 text-blue-600" /> : <Bot className="h-3.5 w-3.5 text-slate-600" />}
                        </div>
                        <div className={`flex-1 min-w-0 text-sm ${msg.role === "user" ? "text-right" : ""}`}>
                          <p className="text-slate-700 whitespace-pre-wrap">{msg.content}</p>
                          <span className="text-[10px] text-slate-400">{new Date(msg.created_at).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Activity & Notes</h2>
            {notes.length === 0 ? <p className="text-sm text-slate-400">No notes yet</p> : (
              <div className="space-y-4">
                {notes.map((note) => (
                  <div key={note.id} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 mt-0.5">
                      {note.text.includes("Follow-up") ? <Clock className="h-3.5 w-3.5 text-blue-500" /> : note.text.includes("Won") ? <CheckCircle className="h-3.5 w-3.5 text-green-500" /> : note.text.includes("Lost") ? <XCircle className="h-3.5 w-3.5 text-red-500" /> : <MessageSquare className="h-3.5 w-3.5 text-slate-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-xs font-medium text-slate-700">{note.author}</span>
                        <span className="text-[10px] text-slate-400">{new Date(note.date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
                      </div>
                      <p className="text-sm text-slate-600">{note.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-4 pt-4 border-t border-slate-100">
              <textarea placeholder="Add a note..." value={newNote} onChange={(e) => setNewNote(e.target.value)} className="w-full p-3 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-900 placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500" rows={2} />
              <button type="button" onClick={addNote} disabled={addingNote || !newNote.trim()} className="mt-2 px-4 py-2 bg-slate-900 text-white text-xs font-medium rounded-lg hover:bg-slate-800 disabled:opacity-50">{addingNote ? "Adding…" : "Add Note"}</button>
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h2 className="text-sm font-semibold text-slate-900">Details</h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs text-slate-500 mb-1">Assigned to</p>
                <select value={assignedToId} onChange={(e) => assignLead(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-900">
                  <option value="">— Unassigned</option>
                  {teamUsers.map((u) => (<option key={u.id} value={u.id}>{u.name}</option>))}
                </select>
              </div>
              <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-slate-400" /><span className="text-slate-500">Created</span><span className="ml-auto text-slate-900 text-xs">{new Date(leadCreatedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span></div>
              {leadLastContactedAt && <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-slate-400" /><span className="text-slate-500">Last contact</span><span className="ml-auto text-slate-900 text-xs">{new Date(leadLastContactedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span></div>}
            </div>
          </div>
          {leadTags.length > 0 && (
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h2 className="text-sm font-semibold text-slate-900 mb-3">Tags</h2>
              <div className="flex flex-wrap gap-1.5">{leadTags.filter(Boolean).map((tag) => <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-xs"><Tag className="h-2.5 w-2.5" />{tag}</span>)}</div>
            </div>
          )}
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-2">
            <h2 className="text-sm font-semibold text-slate-900 mb-3">Quick Actions</h2>
            <a href={"mailto:" + leadEmail} className="w-full py-2 px-3 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-1.5"><Mail className="h-3.5 w-3.5" /> Send Email</a>
            <a href={"https://wa.me/" + leadPhone.replace(/\D/g, "")} target="_blank" rel="noopener noreferrer" className="w-full py-2 px-3 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center gap-1.5"><MessageSquare className="h-3.5 w-3.5" /> WhatsApp</a>
            <a href={"tel:" + leadPhone} className="w-full py-2 px-3 text-sm font-medium border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-1.5"><Phone className="h-3.5 w-3.5" /> Call</a>
          </div>
        </div>
      </div>

      <CmsModal isOpen={showLostModal} onClose={() => setShowLostModal(false)} title="Mark Lead as Lost" onSave={confirmLost} saveLabel="Confirm Lost">
        <div className="space-y-4">
          <p className="text-sm text-slate-600">Optionally provide a reason for marking this lead as lost.</p>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Reason</label>
            <select value={lostReason} onChange={(e) => setLostReason(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg mb-2">
              <option value="">Select a reason...</option>
              <option value="Price too high">Price too high</option>
              <option value="Went with competitor">Went with competitor</option>
              <option value="No longer interested">No longer interested</option>
              <option value="Unresponsive">Unresponsive</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </CmsModal>

      <CmsModal isOpen={showFollowUpModal} onClose={() => setShowFollowUpModal(false)} title="Schedule Follow-up" onSave={addFollowUp} saveLabel="Add Follow-up">
        <div className="space-y-4">
          <div><label className="block text-xs font-medium text-slate-500 mb-1">Follow-up Date *</label><input type="date" value={followUpDate} onChange={(e) => setFollowUpDate(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" /></div>
          <div><label className="block text-xs font-medium text-slate-500 mb-1">Note (optional)</label><textarea value={followUpNote} onChange={(e) => setFollowUpNote(e.target.value)} rows={3} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none" placeholder="What should be discussed?" /></div>
        </div>
      </CmsModal>

      <CmsModal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Lead Details" onSave={saveEdit} saveLabel="Save Changes">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Name</label><input type="text" value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Company</label><input type="text" value={editData.company} onChange={(e) => setEditData({ ...editData, company: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" /></div>
          </div>
          <div><label className="block text-xs font-medium text-slate-500 mb-1">Email</label><input type="email" value={editData.email} onChange={(e) => setEditData({ ...editData, email: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" /></div>
          <div><label className="block text-xs font-medium text-slate-500 mb-1">Phone</label><input type="tel" value={editData.phone} onChange={(e) => setEditData({ ...editData, phone: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" /></div>
          <div><label className="block text-xs font-medium text-slate-500 mb-1">Estimated Value (AED)</label><input type="number" value={editData.estimatedValue} onChange={(e) => setEditData({ ...editData, estimatedValue: Number(e.target.value) })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg" /></div>
          {savingEdit && <p className="text-xs text-slate-500">Saving…</p>}
        </div>
      </CmsModal>
    </div>
  );
}
