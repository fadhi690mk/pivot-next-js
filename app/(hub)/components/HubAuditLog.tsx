"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { hubFetch } from "@/lib/api";
import { Search, History, Plus, Pencil, Trash2, ArrowRightLeft, UserCheck, LogIn, MessageSquare } from "lucide-react";

export interface AuditEntryApi {
  id: string;
  user_display: string;
  action: string;
  module: string;
  target: string;
  target_id: string | null;
  details: string;
  ip_address: string | null;
  timestamp: string;
}

interface AuditListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: AuditEntryApi[];
}

const ACTION_CONFIG: Record<string, { icon: React.ElementType; color: string; label: string }> = {
  create: { icon: Plus, color: "bg-green-100 text-green-700", label: "Created" },
  update: { icon: Pencil, color: "bg-blue-100 text-blue-700", label: "Updated" },
  delete: { icon: Trash2, color: "bg-red-100 text-red-700", label: "Deleted" },
  status_change: { icon: ArrowRightLeft, color: "bg-purple-100 text-purple-700", label: "Status Change" },
  assign: { icon: UserCheck, color: "bg-orange-100 text-orange-700", label: "Assigned" },
  login: { icon: LogIn, color: "bg-slate-100 text-slate-700", label: "Login" },
  add_note: { icon: MessageSquare, color: "bg-amber-100 text-amber-700", label: "Note" },
};

function getActionConfig(action: string) {
  return ACTION_CONFIG[action] ?? { icon: Pencil, color: "bg-slate-100 text-slate-600", label: action };
}

const PAGE_SIZE = 25;

interface AuditUser {
  id: string;
  name: string;
}

export default function HubAuditLog() {
  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [actionFilter, setActionFilter] = useState("all");
  const [userFilter, setUserFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<AuditListResponse | null>(null);
  const [users, setUsers] = useState<AuditUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAudit = useCallback(async (pageNum: number) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ page: String(pageNum), page_size: String(PAGE_SIZE) });
      if (userFilter && userFilter !== "all") params.set("user_id", userFilter);
      const res = await hubFetch<AuditListResponse>(`/api/hub/audit/?${params.toString()}`);
      setData(res);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load audit log");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [userFilter]);

  useEffect(() => {
    fetchAudit(page);
  }, [page, fetchAudit]);

  useEffect(() => {
    setPage(1);
  }, [userFilter]);

  useEffect(() => {
    hubFetch<AuditUser[]>("/api/hub/audit/users/")
      .then(setUsers)
      .catch(() => setUsers([]));
  }, []);

  const results = data?.results ?? [];
  const modules = useMemo(() => [...new Set(results.map((e) => e.module))].sort(), [results]);
  const filtered = useMemo(() => {
    return results.filter((e) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        e.user_display.toLowerCase().includes(q) ||
        e.details.toLowerCase().includes(q) ||
        e.target.toLowerCase().includes(q);
      const matchModule = moduleFilter === "all" || e.module === moduleFilter;
      const matchAction = actionFilter === "all" || e.action === actionFilter;
      return matchSearch && matchModule && matchAction;
    });
  }, [results, search, moduleFilter, actionFilter]);

  const hasNext = !!data?.next;
  const hasPrev = !!data?.previous;
  const totalCount = data?.count ?? 0;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-4">
      <div className="flex items-center gap-3">
        <History className="h-5 w-5 text-slate-600" />
        <div>
          <h1 className="text-xl font-bold text-slate-900">Audit Log</h1>
          <p className="text-sm text-slate-500">Track all create, update, delete, and assignment actions</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 bg-white rounded-xl border border-slate-200 p-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by user, target, or details..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
        >
          <option value="all">All Modules</option>
          {modules.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <select
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
        >
          <option value="all">All Actions</option>
          {Object.entries(ACTION_CONFIG).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
        <select
          value={userFilter}
          onChange={(e) => setUserFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-700"
          title="Filter by user"
        >
          <option value="all">All Users</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="px-4 py-12 text-center text-sm text-slate-500">Loading audit log…</div>
        ) : (
          <>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Timestamp</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">User</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Action</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Module</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Target</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-500 text-xs uppercase tracking-wider">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((entry) => {
                  const config = getActionConfig(entry.action);
                  const Icon = config.icon;
                  return (
                    <tr key={entry.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                        {new Date(entry.timestamp).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
                        <br />
                        <span className="text-slate-400">{new Date(entry.timestamp).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900 text-xs">{entry.user_display}</td>
                      <td className="px-4 py-3">
                        <span className={"inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold " + config.color}>
                          <Icon className="h-3 w-3" /> {config.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">{entry.module}</td>
                      <td className="px-4 py-3 text-xs font-mono text-slate-600">{entry.target}</td>
                      <td className="px-4 py-3 text-xs text-slate-600 max-w-xs truncate">{entry.details}</td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && !loading && (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm text-slate-400">
                      No audit entries match your filters
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            {totalCount > 0 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50 text-sm text-slate-600">
                <span>
                  Page {page} · {totalCount} total
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={!hasPrev}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={!hasNext}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
