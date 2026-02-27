"use client";

import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { STATUS_LABELS } from "../data/mockLeads";
import type { Lead, LeadStatus } from "../data/mockLeads";
import { hubFetch } from "@/lib/api";
import { Loader2 } from "lucide-react";

function mapApiToLead(r: Record<string, unknown>): Lead {
  const assigned = r.assigned_to as { id?: string; name?: string } | null;
  return {
    id: String(r.id),
    name: (r.name as string) ?? "",
    email: (r.email as string) ?? "",
    phone: (r.phone as string) ?? "",
    company: r.company as string | undefined,
    source: (r.source as Lead["source"]) ?? "contact_form",
    status: (r.status as LeadStatus) ?? "new",
    priority: (r.priority as Lead["priority"]) ?? "medium",
    serviceInterest: (r.service_interest as string) ?? "",
    subService: r.sub_service as string | undefined,
    jurisdiction: r.jurisdiction as string | undefined,
    estimatedValue: Number(r.estimated_value) || 0,
    assignedTo: assigned?.name ?? "—",
    createdAt: (r.created_at as string) ?? "",
    lastContactedAt: r.last_contacted_at as string | undefined,
    notes: [],
    tags: Array.isArray(r.tags) ? (r.tags as string[]) : [],
  };
}

const PIPELINE_STAGES: LeadStatus[] = ["new", "contacted", "qualified", "proposal", "won", "lost"];

const STAGE_COLORS: Record<LeadStatus, { bg: string; border: string; dot: string }> = {
  new: { bg: "bg-blue-50", border: "border-blue-200", dot: "bg-blue-500" },
  contacted: { bg: "bg-yellow-50", border: "border-yellow-200", dot: "bg-yellow-500" },
  qualified: { bg: "bg-purple-50", border: "border-purple-200", dot: "bg-purple-500" },
  proposal: { bg: "bg-orange-50", border: "border-orange-200", dot: "bg-orange-500" },
  won: { bg: "bg-green-50", border: "border-green-200", dot: "bg-green-500" },
  lost: { bg: "bg-red-50", border: "border-red-200", dot: "bg-red-400" },
};

function LeadCard({ lead, onDragStart }: { lead: Lead; onDragStart: (e: React.DragEvent, leadId: string) => void }) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, lead.id)}
      className="block bg-white rounded-lg border border-slate-200 p-3 hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing active:shadow-lg active:opacity-80"
    >
      <Link href={`/hub/leads/${lead.id}`} className="block">
        <div className="flex items-start justify-between mb-1.5">
          <p className="text-sm font-medium text-slate-900 leading-tight">{lead.name}</p>
          <span className={`inline-flex px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
            lead.priority === "urgent" ? "bg-red-100 text-red-700" :
            lead.priority === "high" ? "bg-orange-100 text-orange-700" :
            lead.priority === "medium" ? "bg-blue-50 text-blue-700" :
            "bg-slate-100 text-slate-500"
          }`}>
            {lead.priority}
          </span>
        </div>
        {lead.company && <p className="text-[11px] text-slate-500 mb-2">{lead.company}</p>}
        <p className="text-xs text-slate-600 mb-2">{lead.serviceInterest}{lead.subService ? ` → ${lead.subService}` : ""}</p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-900">AED {lead.estimatedValue.toLocaleString()}</span>
          <span className="text-[10px] text-slate-400">{lead.assignedTo.split(" ").slice(0, 2).join(" ")}</span>
        </div>
      </Link>
    </div>
  );
}

export default function HubPipeline() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [dragOverStage, setDragOverStage] = useState<LeadStatus | null>(null);
  const dragRef = useRef<string | null>(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const data = await hubFetch<{ results?: Record<string, unknown>[] }>(
        "/api/leads/?page_size=500&ordering=-created_at"
      );
      const list = data.results ?? [];
      setLeads(list.map(mapApiToLead));
    } catch {
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const grouped = useMemo(() => {
    const map: Record<LeadStatus, Lead[]> = { new: [], contacted: [], qualified: [], proposal: [], won: [], lost: [] };
    leads.forEach((l) => map[l.status].push(l));
    return map;
  }, [leads]);

  const stageValues = useMemo(() => {
    const vals: Record<LeadStatus, number> = { new: 0, contacted: 0, qualified: 0, proposal: 0, won: 0, lost: 0 };
    leads.forEach((l) => { vals[l.status] += l.estimatedValue; });
    return vals;
  }, [leads]);

  const handleDragStart = (_e: React.DragEvent, leadId: string) => {
    dragRef.current = leadId;
  };

  const handleDragOver = (e: React.DragEvent, stage: LeadStatus) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setDragOverStage(stage);
  };

  const handleDragLeave = () => {
    setDragOverStage(null);
  };

  const handleDrop = async (e: React.DragEvent, targetStage: LeadStatus) => {
    e.preventDefault();
    setDragOverStage(null);
    const leadId = dragRef.current;
    if (!leadId) return;
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: targetStage } : l))
    );
    dragRef.current = null;
    try {
      await hubFetch(`/api/leads/${leadId}/`, {
        method: "PATCH",
        body: JSON.stringify({ status: targetStage }),
      });
    } catch {
      fetchLeads();
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center gap-2 text-slate-500">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading pipeline…
      </div>
    );
  }

  return (
    <div className="p-6 max-w-full mx-auto space-y-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Pipeline</h1>
        <p className="text-sm text-slate-500">Drag cards between stages to update lead status</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {PIPELINE_STAGES.map((stage) => {
          const color = STAGE_COLORS[stage];
          const stageLeads = grouped[stage];
          const value = stageValues[stage];
          const isDragOver = dragOverStage === stage;

          return (
            <div
              key={stage}
              className={`shrink-0 w-72 rounded-xl ${color.bg} border ${isDragOver ? "border-blue-500 ring-2 ring-blue-200" : color.border} transition-all`}
              onDragOver={(e) => handleDragOver(e, stage)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, stage)}
            >
              <div className="px-3 py-3 border-b border-slate-200/50">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${color.dot}`} />
                  <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">{STATUS_LABELS[stage]}</span>
                  <span className="ml-auto text-xs bg-white/80 text-slate-600 font-bold px-1.5 py-0.5 rounded">
                    {stageLeads.length}
                  </span>
                </div>
                <p className="text-xs text-slate-500">AED {value.toLocaleString()}</p>
              </div>

              <div className={`p-2 space-y-2 min-h-[200px] max-h-[calc(100vh-250px)] overflow-y-auto transition-colors ${isDragOver ? "bg-blue-50/50" : ""}`}>
                {stageLeads.map((lead) => (
                  <LeadCard key={lead.id} lead={lead} onDragStart={handleDragStart} />
                ))}
                {stageLeads.length === 0 && (
                  <div className={`flex items-center justify-center h-24 text-xs ${isDragOver ? "text-blue-500 font-medium" : "text-slate-400"} border-2 border-dashed ${isDragOver ? "border-blue-300" : "border-transparent"} rounded-lg`}>
                    {isDragOver ? "Drop here" : "No leads"}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
