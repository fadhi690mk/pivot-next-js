"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { STATUS_LABELS, SOURCE_LABELS, STATUS_COLORS, PRIORITY_COLORS } from "../data/mockLeads";
import type { LeadStatus, LeadSource } from "../data/mockLeads";
import { Search, ArrowUpDown, Upload, Download, ChevronLeft, ChevronRight, Loader2, Plus } from "lucide-react";
import { CmsModal } from "./CmsFormElements";
import { hubFetch } from "@/lib/api";

const PAGE_SIZES = [10, 25, 50, 100];

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') { inQuotes = !inQuotes; continue; }
    if (!inQuotes && (c === "," || c === "\t")) { out.push(cur.trim()); cur = ""; continue; }
    cur += c;
  }
  out.push(cur.trim());
  return out;
}

const SOURCE_MAP: Record<string, string> = {
  "contact form": "contact_form", "contact_form": "contact_form",
  "quote request": "quote_request", "quote_request": "quote_request",
  "calculator": "calculator", "whatsapp": "whatsapp", "phone": "phone",
  "popup": "popup", "referral": "referral", "ai chatbot": "ai_chatbot", "ai_chatbot": "ai_chatbot",
};
function normalizeSource(s: string | undefined): string {
  if (!s) return "contact_form";
  const key = s.toLowerCase().replace(/\s+/g, " ");
  return SOURCE_MAP[key] ?? "contact_form";
}
function normalizePriority(s: string | undefined): string {
  if (!s) return "medium";
  const p = s.toLowerCase();
  return ["low", "medium", "high", "urgent"].includes(p) ? p : "medium";
}

interface LeadRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  serviceId?: string;
  serviceTitle?: string;
  serviceInterest: string;
  subService?: string;
  source: LeadSource;
  status: LeadStatus;
  priority: string;
  estimatedValue: number;
  assignedTo: string;
  createdAt: string;
}

type ServiceOption = { id: string; slug: string; title: string };

function mapApiLead(r: Record<string, unknown>): LeadRow {
  const assigned = r.assigned_to as { name?: string } | null;
  const service = r.service as { id?: string; slug?: string; title?: string } | null;
  return {
    id: r.id as string,
    name: r.name as string,
    email: r.email as string,
    phone: (r.phone as string) ?? "",
    company: r.company as string | undefined,
    serviceId: service?.id ? String(service.id) : undefined,
    serviceTitle: service?.title as string | undefined,
    serviceInterest: (r.service_interest as string) || "",
    subService: r.sub_service as string | undefined,
    source: r.source as LeadSource,
    status: r.status as LeadStatus,
    priority: (r.priority as string) || "medium",
    estimatedValue: Number(r.estimated_value) || 0,
    assignedTo: assigned?.name ?? "",
    createdAt: (r.created_at as string) || "",
  };
}

export default function HubLeads() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("all");
  const [sourceFilter, setSourceFilter] = useState<LeadSource | "all">("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("");
  const [services, setServices] = useState<ServiceOption[]>([]);
  const [sortBy, setSortBy] = useState<"date" | "value" | "name">("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [showAddLead, setShowAddLead] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [bulkUploading, setBulkUploading] = useState(false);
  const [bulkResult, setBulkResult] = useState<{ created: number; errors?: { index: number; error: unknown }[] } | null>(null);
  const [addLeadSaving, setAddLeadSaving] = useState(false);
  const [addLeadError, setAddLeadError] = useState<string | null>(null);
  const [addLeadForm, setAddLeadForm] = useState({
    name: "", email: "", phone: "", company: "", source: "contact_form" as LeadSource,
    serviceId: "", serviceInterest: "", subService: "", jurisdiction: "", estimatedValue: 0, priority: "medium",
  });

  useEffect(() => {
    hubFetch<{ results?: Record<string, unknown>[] }>("/api/hub/cms/services/")
      .then((data) => {
        const list = data.results ?? [];
        setServices((Array.isArray(list) ? list : []).map((s) => ({ id: String(s.id), slug: String(s.slug ?? ""), title: String(s.title ?? "") })));
      })
      .catch(() => setServices([]));
  }, []);

  const exportCsv = () => {
    const headers = ["ID", "Name", "Email", "Phone", "Company", "Service", "Sub-Service", "Source", "Status", "Priority", "Estimated Value", "Assigned", "Created"];
    const rows = leads.map((l) => [
      l.id,
      l.name,
      l.email,
      l.phone,
      l.company ?? "",
      l.serviceInterest,
      l.subService ?? "",
      l.source,
      l.status,
      l.priority,
      String(l.estimatedValue),
      l.assignedTo,
      l.createdAt,
    ].map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","));
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-export-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.set("ordering", sortDir === "desc" ? "-created_at" : "created_at");
      params.set("page", String(page));
      params.set("page_size", String(pageSize));
      if (search) params.set("search", search);
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (sourceFilter !== "all") params.set("source", sourceFilter);
      if (priorityFilter !== "all") params.set("priority", priorityFilter);
      if (serviceFilter) params.set("service_id", serviceFilter);
      const data = await hubFetch<{ count: number; results: Record<string, unknown>[] }>(`/api/leads/?${params}`);
      setTotalCount(data.count ?? data.results?.length ?? 0);
      setLeads((data.results ?? []).map(mapApiLead));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load leads");
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, search, statusFilter, sourceFilter, priorityFilter, serviceFilter, sortDir]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);
  useEffect(() => setPage(1), [search, statusFilter, sourceFilter, priorityFilter, serviceFilter]);

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = leads;

  const toggleSort = (field: "date" | "value" | "name") => {
    if (sortBy === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortBy(field); setSortDir("desc"); }
  };

  const submitAddLead = async () => {
    if (!addLeadForm.name.trim() || !addLeadForm.email.trim()) {
      setAddLeadError("Name and Email are required.");
      return;
    }
    setAddLeadSaving(true);
    setAddLeadError(null);
    try {
      await hubFetch("/api/leads/", {
        method: "POST",
        body: JSON.stringify({
          name: addLeadForm.name.trim(),
          email: addLeadForm.email.trim(),
          phone: addLeadForm.phone.trim() || "—",
          company: addLeadForm.company.trim() || null,
          source: addLeadForm.source,
          service_id: addLeadForm.serviceId || null,
          service_interest: addLeadForm.serviceInterest.trim() || "—",
          sub_service: addLeadForm.subService.trim() || null,
          jurisdiction: addLeadForm.jurisdiction.trim() || null,
          estimated_value: addLeadForm.estimatedValue || 0,
          priority: addLeadForm.priority,
        }),
      });
      setShowAddLead(false);
      setAddLeadForm({ name: "", email: "", phone: "", company: "", source: "contact_form", serviceId: "", serviceInterest: "", subService: "", jurisdiction: "", estimatedValue: 0, priority: "medium" });
      fetchLeads();
    } catch (e) {
      setAddLeadError(e instanceof Error ? e.message : "Failed to create lead");
    } finally {
      setAddLeadSaving(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">All Leads</h1>
          <p className="text-sm text-slate-500">
            {loading ? "Loading…" : `${totalCount === 0 ? "0" : `${(currentPage - 1) * pageSize + 1}–${Math.min(currentPage * pageSize, totalCount)}`} of ${totalCount} leads`}
          </p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => { setShowAddLead(true); setAddLeadError(null); }} className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800">
            <Plus className="h-4 w-4" /> Add Lead
          </button>
          <button type="button" onClick={() => setShowBulkUpload(true)} className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50">
            <Upload className="h-4 w-4" /> Bulk Upload
          </button>
          <button type="button" onClick={() => exportCsv()} className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50">
            <Download className="h-4 w-4" /> Export
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 bg-white rounded-xl border border-slate-200 p-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input type="text" placeholder="Search by name, email, company, or ID..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as LeadStatus | "all")} className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">All Status</option>
          {Object.entries(STATUS_LABELS).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}
        </select>
        <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value as LeadSource | "all")} className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">All Sources</option>
          {Object.entries(SOURCE_LABELS).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}
        </select>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
        <select value={serviceFilter} onChange={(e) => setServiceFilter(e.target.value)} className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[160px]">
          <option value="">All Services</option>
          {services.map((s) => (<option key={s.id} value={s.id}>{s.title}</option>))}
        </select>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">{error}</div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">ID</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider cursor-pointer hover:text-slate-700" onClick={() => toggleSort("name")}>
                  <span className="inline-flex items-center gap-1">Lead <ArrowUpDown className="h-3 w-3" /></span>
                </th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Service</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Source</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Status</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Priority</th>
                <th className="text-right px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider cursor-pointer hover:text-slate-700" onClick={() => toggleSort("value")}>
                  <span className="inline-flex items-center gap-1">Value <ArrowUpDown className="h-3 w-3" /></span>
                </th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Assigned</th>
                <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider cursor-pointer hover:text-slate-700" onClick={() => toggleSort("date")}>
                  <span className="inline-flex items-center gap-1">Date <ArrowUpDown className="h-3 w-3" /></span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={9} className="px-4 py-12 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto text-slate-400" /></td></tr>
              ) : (
              paginated.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-xs font-mono text-slate-400">{lead.id}</td>
                  <td className="px-4 py-3">
                    <Link href={`/hub/leads/${lead.id}`} className="hover:underline text-slate-900 font-medium">{lead.name}</Link>
                    <p className="text-xs text-slate-500">{lead.company || lead.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-slate-700">{lead.serviceTitle ?? lead.serviceInterest}</span>
                    {lead.subService && <p className="text-xs text-slate-400">{lead.subService}</p>}
                  </td>
                  <td className="px-4 py-3"><span className="text-xs text-slate-600">{SOURCE_LABELS[lead.source]}</span></td>
                  <td className="px-4 py-3"><span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${STATUS_COLORS[lead.status]}`}>{STATUS_LABELS[lead.status]}</span></td>
                  <td className="px-4 py-3"><span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${(PRIORITY_COLORS as Record<string, string>)[lead.priority] ?? "bg-slate-100 text-slate-600"}`}>{lead.priority}</span></td>
                  <td className="px-4 py-3 text-right font-medium text-slate-900">AED {lead.estimatedValue.toLocaleString()}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 max-w-[120px] truncate">{lead.assignedTo}</td>
                  <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">{new Date(lead.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</td>
                </tr>
              ))
              )}
              {!loading && paginated.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-12 text-center text-sm text-slate-400">No leads yet. Create one from the contact form or calculator.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {totalCount > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-t border-slate-100 bg-slate-50/30">
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500">Rows per page</span>
              <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }} className="px-2 py-1.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                {PAGE_SIZES.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <span className="text-xs text-slate-500">
                Page {currentPage} of {totalPages}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none">
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || (p >= currentPage - 2 && p <= currentPage + 2))
                .map((p, i, arr) => (
                  <span key={p}>
                    {i > 0 && arr[i - 1] !== p - 1 && <span className="px-1 text-slate-400">…</span>}
                    <button type="button" onClick={() => setPage(p)} className={`min-w-[2rem] px-2 py-1.5 rounded-lg text-sm font-medium ${p === currentPage ? "bg-slate-900 text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"}`}>
                      {p}
                    </button>
                  </span>
                ))}
              <button type="button" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="p-2 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:pointer-events-none">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <CmsModal isOpen={showAddLead} onClose={() => { setShowAddLead(false); setAddLeadError(null); }} title="Add Lead" onSave={submitAddLead} saveLabel="Create Lead">
        <div className="space-y-4">
          {addLeadError && <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-sm text-red-700">{addLeadError}</div>}
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Name *</label><input type="text" value={addLeadForm.name} onChange={(e) => setAddLeadForm({ ...addLeadForm, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="Full name" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Email *</label><input type="email" value={addLeadForm.email} onChange={(e) => setAddLeadForm({ ...addLeadForm, email: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="email@example.com" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Phone</label><input type="tel" value={addLeadForm.phone} onChange={(e) => setAddLeadForm({ ...addLeadForm, phone: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="+971 ..." /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Company</label><input type="text" value={addLeadForm.company} onChange={(e) => setAddLeadForm({ ...addLeadForm, company: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Service</label>
            <select value={addLeadForm.serviceId} onChange={(e) => setAddLeadForm({ ...addLeadForm, serviceId: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900">
              <option value="">— Select service (optional) —</option>
              {services.map((s) => (<option key={s.id} value={s.id}>{s.title}</option>))}
            </select>
          </div>
          <div><label className="block text-xs font-medium text-slate-500 mb-1">Service interest (text)</label><input type="text" value={addLeadForm.serviceInterest} onChange={(e) => setAddLeadForm({ ...addLeadForm, serviceInterest: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="e.g. Business Setup" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Sub-service</label><input type="text" value={addLeadForm.subService} onChange={(e) => setAddLeadForm({ ...addLeadForm, subService: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Jurisdiction</label><input type="text" value={addLeadForm.jurisdiction} onChange={(e) => setAddLeadForm({ ...addLeadForm, jurisdiction: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="e.g. freezone, mainland" /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Source</label><select value={addLeadForm.source} onChange={(e) => setAddLeadForm({ ...addLeadForm, source: e.target.value as LeadSource })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900">{Object.entries(SOURCE_LABELS).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}</select></div>
            <div><label className="block text-xs font-medium text-slate-500 mb-1">Priority</label><select value={addLeadForm.priority} onChange={(e) => setAddLeadForm({ ...addLeadForm, priority: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900"><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option><option value="urgent">Urgent</option></select></div>
          </div>
          <div><label className="block text-xs font-medium text-slate-500 mb-1">Estimated value (AED)</label><input type="number" value={addLeadForm.estimatedValue || ""} onChange={(e) => setAddLeadForm({ ...addLeadForm, estimatedValue: Number(e.target.value) || 0 })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" min={0} /></div>
        </div>
      </CmsModal>

      <CmsModal isOpen={showBulkUpload} onClose={() => { setShowBulkUpload(false); setBulkResult(null); }} title="Bulk Lead Upload">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center hover:border-slate-400 transition-colors">
            <Upload className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-700">Upload CSV file</p>
            <p className="text-xs text-slate-500 mt-1">First row = headers. Columns: Name, Email, Phone, Service Interest, Source, Priority (optional: Company, Sub-Service, Jurisdiction, Estimated Value)</p>
            <input
              type="file"
              accept=".csv"
              className="hidden"
              id="bulk-upload"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setBulkResult(null);
                setBulkUploading(true);
                try {
                  const text = await file.text();
                  const lines = text.split(/\r?\n/).filter((line) => line.trim());
                  if (lines.length < 2) { setBulkResult({ created: 0, errors: [{ index: 0, error: "CSV must have header row and at least one data row" }] }); return; }
                  const headers = parseCsvLine(lines[0]);
                  const nameIdx = headers.findIndex((h) => /name/i.test(h));
                  const emailIdx = headers.findIndex((h) => /email/i.test(h));
                  const phoneIdx = headers.findIndex((h) => /phone/i.test(h));
                  const serviceIdx = headers.findIndex((h) => /service|interest/i.test(h));
                  const sourceIdx = headers.findIndex((h) => /source/i.test(h));
                  const priorityIdx = headers.findIndex((h) => /priority/i.test(h));
                  const companyIdx = headers.findIndex((h) => /company/i.test(h));
                  const subIdx = headers.findIndex((h) => /sub/i.test(h));
                  const jurisdictionIdx = headers.findIndex((h) => /jurisdiction/i.test(h));
                  const valueIdx = headers.findIndex((h) => /value|estimated/i.test(h));
                  const rows: Record<string, unknown>[] = [];
                  for (let i = 1; i < lines.length; i++) {
                    const cells = parseCsvLine(lines[i]);
                    const name = nameIdx >= 0 ? cells[nameIdx]?.trim() : "";
                    const email = emailIdx >= 0 ? cells[emailIdx]?.trim() : "";
                    const phone = phoneIdx >= 0 ? cells[phoneIdx]?.trim() : "";
                    const serviceInterest = serviceIdx >= 0 ? cells[serviceIdx]?.trim() : "";
                    if (!name || !email) continue;
                    const source = sourceIdx >= 0 ? normalizeSource(cells[sourceIdx]?.trim()) : "contact_form";
                    const priority = priorityIdx >= 0 ? normalizePriority(cells[priorityIdx]?.trim()) : "medium";
                    const row: Record<string, unknown> = { name, email, phone: phone || "—", source, service_interest: serviceInterest || "—", priority };
                    if (companyIdx >= 0 && cells[companyIdx]?.trim()) row.company = cells[companyIdx].trim();
                    if (subIdx >= 0 && cells[subIdx]?.trim()) row.sub_service = cells[subIdx].trim();
                    if (jurisdictionIdx >= 0 && cells[jurisdictionIdx]?.trim()) row.jurisdiction = cells[jurisdictionIdx].trim();
                    if (valueIdx >= 0 && cells[valueIdx]?.trim()) row.estimated_value = Number(cells[valueIdx]) || 0;
                    rows.push(row);
                  }
                  if (rows.length === 0) { setBulkResult({ created: 0, errors: [{ index: 0, error: "No valid rows (need Name and Email)" }] }); return; }
                  const res = await hubFetch<{ created: number; errors?: { index: number; error: unknown }[] }>("/api/leads/bulk/", { method: "POST", body: JSON.stringify({ leads: rows }) });
                  setBulkResult(res);
                  if (res.created > 0) fetchLeads();
                } catch (err) {
                  setBulkResult({ created: 0, errors: [{ index: 0, error: err instanceof Error ? err.message : "Upload failed" }] });
                } finally {
                  setBulkUploading(false);
                  e.target.value = "";
                }
              }}
            />
            <label htmlFor="bulk-upload" className={`mt-3 inline-block px-4 py-2 bg-slate-900 text-white text-xs font-medium rounded-lg hover:bg-slate-800 cursor-pointer ${bulkUploading ? "opacity-60 pointer-events-none" : ""}`}>
              {bulkUploading ? "Uploading…" : "Choose CSV"}
            </label>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-700 font-medium mb-1">Required columns: Name, Email, Phone, Service Interest, Source, Priority</p>
            <p className="text-xs text-blue-600">Source: contact_form, quote_request, calculator, whatsapp, phone, popup, referral, ai_chatbot. Priority: low, medium, high, urgent.</p>
          </div>
          {bulkResult && (
            <div className={`rounded-lg p-3 text-sm ${bulkResult.created > 0 ? "bg-green-50 border border-green-200 text-green-800" : "bg-amber-50 border border-amber-200 text-amber-800"}`}>
              <p className="font-medium">Created {bulkResult.created} lead(s).</p>
              {bulkResult.errors && bulkResult.errors.length > 0 && <p className="mt-1 text-xs">Some rows had errors. Check column names and values.</p>}
            </div>
          )}
        </div>
      </CmsModal>
    </div>
  );
}
