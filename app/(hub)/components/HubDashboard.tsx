"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { STATUS_LABELS, SOURCE_LABELS } from "../data/mockLeads";
import type { LeadStatus } from "../data/mockLeads";
import { hubFetch } from "@/lib/api";
import {
  Users, TrendingUp, Clock, ArrowUpRight, UserPlus, Target, Trophy, BarChart3, Loader2,
} from "lucide-react";

interface LeadRow {
  id: string;
  name: string;
  status: LeadStatus;
  source: string;
  estimatedValue: number;
  serviceInterest: string;
  subService?: string;
  createdAt: string;
  assignedTo: string;
}

const STATUS_CLASS: Record<LeadStatus, string> = {
  new: "bg-blue-100 text-blue-700",
  contacted: "bg-yellow-100 text-yellow-700",
  qualified: "bg-purple-100 text-purple-700",
  proposal: "bg-orange-100 text-orange-700",
  won: "bg-green-100 text-green-700",
  lost: "bg-red-100 text-red-700",
};

function StatCard({ label, value, sub, icon: Icon, trend }: { label: string; value: string | number; sub?: string; icon: React.ElementType; trend?: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
          {sub && <p className="text-xs text-slate-500 mt-0.5">{sub}</p>}
        </div>
        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
          <Icon className="h-5 w-5 text-slate-600" />
        </div>
      </div>
      {trend && <p className="text-xs text-green-600 font-medium mt-2 flex items-center gap-1"><TrendingUp className="h-3 w-3" />{trend}</p>}
    </div>
  );
}

function mapApiLead(r: Record<string, unknown>): LeadRow {
  const assigned = r.assigned_to as { name?: string } | null;
  return {
    id: r.id as string,
    name: r.name as string,
    status: (r.status as LeadStatus) || "new",
    source: (r.source as string) || "",
    estimatedValue: Number(r.estimated_value) || 0,
    serviceInterest: (r.service_interest as string) || "",
    subService: r.sub_service as string | undefined,
    createdAt: (r.created_at as string) || "",
    assignedTo: assigned?.name ?? "",
  };
}

export default function HubDashboard() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    hubFetch<{ results?: Record<string, unknown>[] }>("/api/leads/?page_size=100")
      .then((data) => setLeads((data.results ?? []).map(mapApiLead)))
      .catch(() => setLeads([]))
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const total = leads.length;
    const newLeads = leads.filter((l) => l.status === "new").length;
    const won = leads.filter((l) => l.status === "won").length;
    const pipeline = leads.filter((l) => !["won", "lost"].includes(l.status)).reduce((s, l) => s + l.estimatedValue, 0);
    const totalValue = leads.filter((l) => l.status === "won").reduce((s, l) => s + l.estimatedValue, 0);
    return { total, newLeads, won, pipeline, totalValue };
  }, [leads]);

  const recentLeads = useMemo(() => {
    return [...leads].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);
  }, [leads]);

  const sourceBreakdown = useMemo(() => {
    if (leads.length === 0) return [];
    const counts: Record<string, number> = {};
    leads.forEach((l) => { counts[l.source] = (counts[l.source] || 0) + 1; });
    return Object.entries(counts).map(([source, count]) => ({ source, count, label: SOURCE_LABELS[source as keyof typeof SOURCE_LABELS] || source })).sort((a, b) => b.count - a.count);
  }, [leads]);

  const staffPerformance = useMemo(() => {
    const map: Record<string, { total: number; won: number; value: number }> = {};
    leads.forEach((l) => {
      const key = l.assignedTo || "Unassigned";
      if (!map[key]) map[key] = { total: 0, won: 0, value: 0 };
      map[key].total++;
      if (l.status === "won") { map[key].won++; map[key].value += l.estimatedValue; }
    });
    return Object.entries(map).map(([name, data]) => ({ name: name === "Unassigned" ? name : name.split(" ").slice(0, 2).join(" "), ...data })).sort((a, b) => b.total - a.total);
  }, [leads]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500">Overview of your business operations</p>
        </div>
        <Link href="/hub/leads" className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors">
          <UserPlus className="h-4 w-4" /> New Lead
        </Link>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Leads" value={stats.total} icon={Users} />
        <StatCard label="New (Uncontacted)" value={stats.newLeads} icon={Clock} sub="Require attention" />
        <StatCard label="Pipeline Value" value={`SAR ${stats.pipeline.toLocaleString()}`} icon={Target} />
        <StatCard label="Revenue Won" value={`SAR ${stats.totalValue.toLocaleString()}`} icon={Trophy} sub={`${stats.won} deal(s) closed`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-900">Recent Leads</h2>
            <Link href="/hub/leads" className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-0.5">View all <ArrowUpRight className="h-3 w-3" /></Link>
          </div>
          <div className="divide-y divide-slate-100">
            {recentLeads.length === 0 && !loading && <p className="px-5 py-8 text-sm text-slate-500">No leads yet.</p>}
            {recentLeads.map((lead) => (
              <Link key={lead.id} href={`/hub/leads/${lead.id}`} className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 transition-colors">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{lead.name}</p>
                  <p className="text-xs text-slate-500">{lead.serviceInterest}{lead.subService ? ` → ${lead.subService}` : ""}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0 ml-4">
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold ${STATUS_CLASS[lead.status]}`}>{STATUS_LABELS[lead.status]}</span>
                  <span className="text-xs text-slate-500 font-medium">SAR {lead.estimatedValue.toLocaleString()}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="text-sm font-semibold text-slate-900">Lead Sources</h2>
            </div>
            <div className="p-5 space-y-3">
              {sourceBreakdown.map((item) => (
                <div key={item.source} className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-900 rounded-full" style={{ width: `${leads.length ? (item.count / leads.length) * 100 : 0}%` }} />
                    </div>
                    <span className="text-xs font-semibold text-slate-900 w-5 text-right">{item.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-slate-500" />
              <h2 className="text-sm font-semibold text-slate-900">Staff Performance</h2>
            </div>
            <div className="p-5 space-y-3">
              {staffPerformance.map((s) => (
                <div key={s.name} className="flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium text-slate-900">{s.name}</p>
                    <p className="text-[10px] text-slate-400">{s.total} leads • {s.won} won</p>
                  </div>
                  <span className="text-xs font-bold text-slate-900">SAR {s.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
