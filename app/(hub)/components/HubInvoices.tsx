"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { INVOICE_STATUS_BADGE, type HubInvoice, type InvoiceStatus } from "../data/mockHubData";
import { hubFetch } from "@/lib/api";
import { CmsModal, DeleteConfirm } from "./CmsFormElements";
import { Plus, Edit, Trash2, Eye, Download, Send, FileText, Receipt, Search, Loader2, ChevronDown } from "lucide-react";

type LeadOption = { id: string; name: string; email: string };

const emptyItem = () => ({ description: "", qty: 1, unitPrice: 0 });

/** Lead from backend (linked lead on invoice). */
type ApiLead = { id: string; name: string; email: string } | null;

function mapApiInvoice(r: Record<string, unknown>): HubInvoice {
  const items = (r.items as Array<{ description?: string; qty?: number; unit_price?: number }>) ?? [];
  const lead = r.lead as ApiLead;
  const leadId = r.lead_id != null ? String(r.lead_id) : undefined;
  return {
    id: String(r.id),
    invoiceNumber: (r.invoice_number as string) ?? "",
    type: (r.type as "invoice" | "receipt") ?? "invoice",
    clientName: (r.client_name as string) ?? "",
    clientEmail: (r.client_email as string) ?? "",
    leadId,
    leadDisplay: lead ? `${lead.id} - ${lead.name} (${lead.email})` : undefined,
    items: items.map((i) => ({ description: i.description ?? "", qty: i.qty ?? 1, unitPrice: Number(i.unit_price) ?? 0 })),
    subtotal: Number(r.subtotal) ?? 0,
    vat: Number(r.vat) ?? 0,
    total: Number(r.total) ?? 0,
    status: (r.status as InvoiceStatus) ?? "draft",
    issuedDate: (r.issued_date as string) ?? new Date().toISOString().split("T")[0],
    dueDate: r.due_date != null ? String(r.due_date) : undefined,
    paidDate: r.paid_date != null ? String(r.paid_date) : undefined,
    notes: (r.notes as string) ?? "",
  };
}

export default function HubInvoices() {
  const [invoices, setInvoices] = useState<HubInvoice[]>([]);
  const [loading, setLoading] = useState(true);
  const fetchInvoices = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<{ results?: Record<string, unknown>[] }>("/api/invoices/?page_size=50");
      setInvoices((data.results ?? []).map(mapApiInvoice));
    } catch {
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { fetchInvoices(); }, [fetchInvoices]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "invoice" | "receipt">("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [editModal, setEditModal] = useState<HubInvoice | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [previewModal, setPreviewModal] = useState<HubInvoice | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [leadSearchQuery, setLeadSearchQuery] = useState("");
  const [leadOptions, setLeadOptions] = useState<LeadOption[]>([]);
  const [leadDropdownOpen, setLeadDropdownOpen] = useState(false);
  const [leadSearching, setLeadSearching] = useState(false);
  const [leadSearchError, setLeadSearchError] = useState<string | null>(null);
  const [sendingEmailId, setSendingEmailId] = useState<string | null>(null);
  const router = useRouter();
  const leadSearchRef = useRef<HTMLDivElement>(null);

  const filtered = invoices.filter((inv) => {
    const q = search.toLowerCase();
    const matchSearch = !q || inv.clientName.toLowerCase().includes(q) || inv.invoiceNumber.toLowerCase().includes(q);
    const matchType = typeFilter === "all" || inv.type === typeFilter;
    const matchStatus = statusFilter === "all" || inv.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const openNew = (type: "invoice" | "receipt") => {
    setIsNew(true);
    setSaveError(null);
    setLeadSearchQuery("");
    setLeadOptions([]);
    setLeadSearchError(null);
    setEditModal({
      id: "", invoiceNumber: "",
      type, clientName: "", clientEmail: "", items: [emptyItem()],
      subtotal: 0, vat: 0, total: 0, status: "draft",
      issuedDate: new Date().toISOString().split("T")[0], notes: "",
    });
  };

  // Lead search: debounced fetch when user types
  useEffect(() => {
    if (!leadSearchQuery.trim()) {
      setLeadOptions([]);
      setLeadSearchError(null);
      return;
    }
    setLeadSearchError(null);
    const t = setTimeout(async () => {
      setLeadSearching(true);
      try {
        const q = encodeURIComponent(leadSearchQuery.trim());
        const data = await hubFetch<{ results?: unknown[] }>(`/api/leads/?search=${q}&page_size=10`);
        const results = Array.isArray(data.results) ? data.results : [];
        setLeadOptions(results.map((r: unknown) => {
          const o = r as Record<string, unknown>;
          return { id: String(o.id ?? ""), name: String(o.name ?? ""), email: String(o.email ?? "") };
        }));
      } catch (e) {
        setLeadOptions([]);
        setLeadSearchError(e instanceof Error ? e.message : "Could not load leads");
      } finally {
        setLeadSearching(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [leadSearchQuery]);

  // When dropdown opens with no query, load initial leads so list isn't empty
  useEffect(() => {
    if (!leadDropdownOpen || leadSearchQuery.trim()) return;
    setLeadSearching(true);
    setLeadSearchError(null);
    hubFetch<{ results?: unknown[] }>("/api/leads/?page_size=10&ordering=-created_at")
      .then((data) => {
        const results = Array.isArray(data.results) ? data.results : [];
        setLeadOptions(results.map((r: unknown) => {
          const o = r as Record<string, unknown>;
          return { id: String(o.id ?? ""), name: String(o.name ?? ""), email: String(o.email ?? "") };
        }));
      })
      .catch((e) => {
        setLeadOptions([]);
        setLeadSearchError(e instanceof Error ? e.message : "Could not load leads");
      })
      .finally(() => setLeadSearching(false));
  }, [leadDropdownOpen, leadSearchQuery]);

  const selectLead = (lead: LeadOption) => {
    if (!editModal) return;
    setEditModal({ ...editModal, leadId: lead.id, clientName: lead.name, clientEmail: lead.email });
    setLeadSearchQuery("");
    setLeadOptions([]);
    setLeadDropdownOpen(false);
  };

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (leadSearchRef.current && !leadSearchRef.current.contains(e.target as Node)) setLeadDropdownOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const recalcTotals = (items: HubInvoice["items"]) => {
    const subtotal = items.reduce((sum, i) => sum + i.qty * i.unitPrice, 0);
    const vat = Math.round(subtotal * 0.05);
    return { subtotal, vat, total: subtotal + vat };
  };

  const updateItem = (index: number, field: string, value: string | number) => {
    if (!editModal) return;
    const items = [...editModal.items];
    items[index] = { ...items[index], [field]: value };
    const totals = recalcTotals(items);
    setEditModal({ ...editModal, items, ...totals });
  };

  const addItem = () => {
    if (!editModal) return;
    setEditModal({ ...editModal, items: [...editModal.items, emptyItem()] });
  };

  const removeItem = (index: number) => {
    if (!editModal || editModal.items.length <= 1) return;
    const items = editModal.items.filter((_, i) => i !== index);
    const totals = recalcTotals(items);
    setEditModal({ ...editModal, items, ...totals });
  };

  const handleSave = async () => {
    if (!editModal) return;
    setSaveError(null);
    const totals = recalcTotals(editModal.items);
    const payload = {
      client_name: editModal.clientName,
      client_email: editModal.clientEmail,
      lead_id: editModal.leadId || null,
      issued_date: editModal.issuedDate,
      due_date: editModal.dueDate || null,
      notes: editModal.notes,
      items: editModal.items.map((i) => ({ description: i.description, qty: i.qty, unit_price: i.unitPrice })),
    };
    try {
      if (isNew) {
        const created = await hubFetch<Record<string, unknown>>("/api/invoices/", {
          method: "POST",
          body: JSON.stringify({ ...payload, type: editModal.type }),
        });
        setInvoices((prev) => [mapApiInvoice(created), ...prev]);
      } else {
        const updated = await hubFetch<Record<string, unknown>>(`/api/invoices/${editModal.id}/`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        setInvoices((prev) => prev.map((i) => (i.id === editModal.id ? mapApiInvoice(updated) : i)));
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
      await hubFetch(`/api/invoices/${deleteId}/`, { method: "DELETE" });
      setInvoices((prev) => prev.filter((i) => i.id !== deleteId));
    } finally {
      setDeleteId(null);
    }
  };

  const handleDownload = (inv: HubInvoice) => {
    router.push(`/hub/invoices/print/${inv.id}`);
  };

  const handleSendEmail = async (inv: HubInvoice) => {
    setSendingEmailId(inv.id);
    try {
      await hubFetch(`/api/invoices/${inv.id}/send_email/`, { method: "POST", body: JSON.stringify({}) });
      alert("Email sent to " + inv.clientEmail);
    } catch (e) {
      alert(e instanceof Error ? e.message : "Failed to send email");
    } finally {
      setSendingEmailId(null);
    }
  };

  const changeStatus = async (id: string, newStatus: InvoiceStatus) => {
    try {
      await hubFetch(`/api/invoices/${id}/status/`, {
        method: "PATCH",
        body: JSON.stringify({ status: newStatus }),
      });
      setInvoices((prev) => prev.map((i) => i.id === id ? { ...i, status: newStatus, ...(newStatus === "paid" ? { paidDate: new Date().toISOString().split("T")[0] } : {}) } : i));
    } catch {
      // keep UI state on error
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Invoices & Receipts</h1>
          <p className="text-sm text-slate-500">{invoices.length} documents total</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => openNew("invoice")} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800">
            <FileText className="h-4 w-4" /> New Invoice
          </button>
          <button onClick={() => openNew("receipt")} className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50">
            <Receipt className="h-4 w-4" /> New Receipt
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 bg-white rounded-xl border border-slate-200 p-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" placeholder="Search by client or invoice #..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as any)} className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700">
          <option value="all">All Types</option>
          <option value="invoice">Invoices</option>
          <option value="receipt">Receipts</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700">
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="sent">Sent</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading invoices…
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Invoice #</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Type</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Client</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Status</th>
              <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Total</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Date</th>
              <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {!loading && filtered.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-500 text-sm">No invoices yet.</td></tr>
            )}
            {filtered.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono font-medium text-slate-900 text-xs">{inv.invoiceNumber}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 text-xs capitalize ${inv.type === "invoice" ? "text-blue-700" : "text-green-700"}`}>
                    {inv.type === "invoice" ? <FileText className="h-3 w-3" /> : <Receipt className="h-3 w-3" />} {inv.type}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-900 text-xs">{inv.clientName}</p>
                  {inv.leadId && <p className="text-[10px] text-slate-400">Lead: {inv.leadDisplay ?? inv.leadId}</p>}
                </td>
                <td className="px-4 py-3">
                  <select value={inv.status} onChange={(e) => changeStatus(inv.id, e.target.value as InvoiceStatus)} className={`px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize border-0 cursor-pointer ${INVOICE_STATUS_BADGE[inv.status]}`}>
                    {(["draft", "sent", "paid", "overdue", "cancelled"] as InvoiceStatus[]).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-3 text-right font-bold text-slate-900">AED {inv.total.toLocaleString()}</td>
                <td className="px-4 py-3 text-xs text-slate-500">{inv.issuedDate}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={() => setPreviewModal(inv)} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600" title="View"><Eye className="h-3.5 w-3.5" /></button>
                    <button onClick={() => { setEditModal(inv); setIsNew(false); setSaveError(null); setLeadSearchQuery(""); setLeadOptions([]); setLeadSearchError(null); }} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600" title="Edit"><Edit className="h-3.5 w-3.5" /></button>
                    <button onClick={() => handleDownload(inv)} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600" title="Print / Download"><Download className="h-3.5 w-3.5" /></button>
                    <button onClick={() => handleSendEmail(inv)} disabled={!!sendingEmailId} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 disabled:opacity-50" title="Send Email">{sendingEmailId === inv.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}</button>
                    <button onClick={() => setDeleteId(inv.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600" title="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create/Edit Modal */}
      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); setSaveError(null); }} title={isNew ? `New ${editModal?.type === "receipt" ? "Receipt" : "Invoice"}` : `Edit ${editModal?.type === "receipt" ? "Receipt" : "Invoice"}`} onSave={handleSave} wide>
        {editModal && (
          <div className="space-y-4">
            {saveError && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{saveError}</p>}
            <div className="grid grid-cols-2 gap-3">
              {!isNew && <div><label className="block text-xs font-medium text-slate-500 mb-1">{editModal.type === "receipt" ? "Receipt" : "Invoice"} Number</label><input type="text" value={editModal.invoiceNumber} readOnly className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg font-mono bg-slate-50 text-slate-700" /></div>}
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Issue Date</label><input type="date" value={editModal.issuedDate} onChange={(e) => setEditModal({ ...editModal, issuedDate: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Client Name</label><input type="text" value={editModal.clientName} onChange={(e) => setEditModal({ ...editModal, clientName: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
              <div><label className="block text-xs font-medium text-slate-500 mb-1">Client Email</label><input type="email" value={editModal.clientEmail} onChange={(e) => setEditModal({ ...editModal, clientEmail: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative" ref={leadSearchRef}>
                <label className="block text-xs font-medium text-slate-500 mb-1">Linked Lead (optional)</label>
                <input
                  type="text"
                  value={leadSearchQuery || (editModal.leadId && (editModal.leadDisplay ?? editModal.clientName) ? (editModal.leadDisplay ?? `${editModal.leadId} - ${editModal.clientName}`) : "")}
                  onChange={(e) => { setLeadSearchQuery(e.target.value); setLeadDropdownOpen(true); }}
                  onFocus={() => setLeadDropdownOpen(true)}
                  placeholder="Search by name, email, or lead ID..."
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 pr-8"
                />
                {editModal.leadId && !leadSearchQuery && (
                  <button type="button" onClick={() => setEditModal({ ...editModal, leadId: undefined, leadDisplay: undefined })} className="absolute right-2 top-8 text-slate-400 hover:text-slate-600 text-xs">Clear</button>
                )}
                {leadDropdownOpen && (leadSearchQuery || !editModal.leadId) && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-slate-200 rounded-lg shadow-lg max-h-48 overflow-auto">
                    {leadSearching ? <div className="px-3 py-2 text-xs text-slate-500">Searching…</div> : leadSearchError ? <div className="px-3 py-2 text-xs text-amber-600">{leadSearchError}</div> : leadOptions.length === 0 ? <div className="px-3 py-2 text-xs text-slate-500">{leadSearchQuery.trim() ? "No leads found." : "Type to search or pick from list."}</div> : leadOptions.map((lead) => (
                      <button key={lead.id} type="button" onClick={() => selectLead(lead)} className="w-full text-left px-3 py-2 hover:bg-slate-50 text-sm border-b border-slate-100 last:border-0">
                        <span className="font-medium text-slate-900">{lead.id}</span> — {lead.name} <span className="text-slate-500">({lead.email})</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {editModal.type === "invoice" && <div><label className="block text-xs font-medium text-slate-500 mb-1">Due Date</label><input type="date" value={editModal.dueDate || ""} onChange={(e) => setEditModal({ ...editModal, dueDate: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-2">Line Items</label>
              <div className="space-y-2">
                {editModal.items.map((item, i) => (
                  <div key={i} className="flex gap-2 items-end">
                    <div className="flex-1"><input type="text" placeholder="Description" value={item.description} onChange={(e) => updateItem(i, "description", e.target.value)} className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white text-slate-900" /></div>
                    <div className="w-16"><input type="number" placeholder="Qty" value={item.qty} onChange={(e) => updateItem(i, "qty", Number(e.target.value))} className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white text-slate-900" /></div>
                    <div className="w-24"><input type="number" placeholder="Price" value={item.unitPrice} onChange={(e) => updateItem(i, "unitPrice", Number(e.target.value))} className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded bg-white text-slate-900" /></div>
                    <div className="w-24 text-right text-xs font-medium text-slate-900 py-1.5">AED {(item.qty * item.unitPrice).toLocaleString()}</div>
                    <button type="button" onClick={() => removeItem(i)} className="p-1 text-red-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
              </div>
              <button type="button" onClick={addItem} className="mt-2 text-xs text-blue-600 hover:text-blue-800 font-medium">+ Add item</button>
            </div>

            <div className="bg-slate-50 rounded-lg p-3 text-sm space-y-1 text-right">
              <p className="text-slate-500">Subtotal: <span className="font-medium text-slate-900">AED {recalcTotals(editModal.items).subtotal.toLocaleString()}</span></p>
              <p className="text-slate-500">VAT (5%): <span className="font-medium text-slate-900">AED {recalcTotals(editModal.items).vat.toLocaleString()}</span></p>
              <p className="text-slate-700 font-bold">Total: AED {recalcTotals(editModal.items).total.toLocaleString()}</p>
            </div>

            <div><label className="block text-xs font-medium text-slate-500 mb-1">Notes</label><textarea value={editModal.notes} onChange={(e) => setEditModal({ ...editModal, notes: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900" /></div>
          </div>
        )}
      </CmsModal>

      {/* Preview Modal */}
      <CmsModal isOpen={!!previewModal} onClose={() => setPreviewModal(null)} title={`${previewModal?.type === "receipt" ? "Receipt" : "Invoice"}: ${previewModal?.invoiceNumber || ""}`}>
        {previewModal && (
          <div className="space-y-4">
            <div className="flex justify-between">
              <div>
                <p className="text-lg font-bold text-slate-900">{previewModal.invoiceNumber}</p>
                <p className="text-xs text-slate-500 capitalize">{previewModal.type}</p>
              </div>
              <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize self-start ${INVOICE_STATUS_BADGE[previewModal.status]}`}>{previewModal.status}</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><p className="text-xs text-slate-500">Client</p><p className="font-medium text-slate-900">{previewModal.clientName}</p><p className="text-xs text-slate-400">{previewModal.clientEmail}</p></div>
              <div className="text-right"><p className="text-xs text-slate-500">Issued</p><p className="font-medium text-slate-900">{previewModal.issuedDate}</p>{previewModal.dueDate && <p className="text-xs text-slate-400">Due: {previewModal.dueDate}</p>}</div>
            </div>
            <table className="w-full text-xs">
              <thead><tr className="border-b border-slate-200"><th className="text-left py-2 text-slate-500">Description</th><th className="text-right py-2 text-slate-500">Qty</th><th className="text-right py-2 text-slate-500">Price</th><th className="text-right py-2 text-slate-500">Total</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {previewModal.items.map((item, i) => (
                  <tr key={i}><td className="py-2 text-slate-900">{item.description}</td><td className="py-2 text-right text-slate-600">{item.qty}</td><td className="py-2 text-right text-slate-600">AED {item.unitPrice.toLocaleString()}</td><td className="py-2 text-right font-medium text-slate-900">AED {(item.qty * item.unitPrice).toLocaleString()}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="border-t border-slate-200 pt-2 text-sm text-right space-y-1">
              <p className="text-slate-500">Subtotal: AED {previewModal.subtotal.toLocaleString()}</p>
              <p className="text-slate-500">VAT (5%): AED {previewModal.vat.toLocaleString()}</p>
              <p className="text-lg font-bold text-slate-900">Total: AED {previewModal.total.toLocaleString()}</p>
            </div>
            {previewModal.notes && <p className="text-xs text-slate-500 italic">Notes: {previewModal.notes}</p>}
            <div className="flex gap-2 pt-2">
              <button onClick={() => previewModal && handleDownload(previewModal)} className="flex-1 py-2 px-3 text-xs font-medium bg-slate-900 text-white rounded-lg hover:bg-slate-800 flex items-center justify-center gap-1.5"><Download className="h-3.5 w-3.5" /> Print / Download</button>
              <button onClick={() => previewModal && handleSendEmail(previewModal)} disabled={!!sendingEmailId} className="flex-1 py-2 px-3 text-xs font-medium border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 flex items-center justify-center gap-1.5 disabled:opacity-50">{sendingEmailId === previewModal?.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />} Send via Email</button>
            </div>
          </div>
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} itemName="document" />
    </div>
  );
}
