"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { hubFetch, getMediaUrl, getApiUrl, getAccessToken } from "@/lib/api";
import { teamMembers as teamPageStaff } from "@/data/teamData";
import {
  mockSubServices,
  STATUS_BADGE,
  type HubCmsService,
  type HubSubService,
} from "../data/mockHubData";
import { ImageUpload, SeoFields, CmsModal, StatusToggle, DeleteConfirm } from "./CmsFormElements";
import { ListEditor, ProcessStepsEditor, PricingEditor, FaqEditor, TeamLeadSelector, RelatedServicesSelector } from "./cms/ServiceSectionEditors";
import {
  Edit,
  ExternalLink,
  Wrench,
  Plus,
  Trash2,
  GripVertical,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Layers,
  FileText,
  ListChecks,
  Footprints,
  DollarSign,
  MessageSquare,
  Users,
  Link2,
  Settings2,
  Loader2,
} from "lucide-react";

type ContentStatus = "published" | "draft" | "archived";

function mapApiService(r: Record<string, unknown>): HubCmsService {
  return {
    id: String(r.id),
    title: (r.title as string) ?? "",
    slug: (r.slug as string) ?? "",
    category: (r.category as string) ?? "General",
    status: (r.status as ContentStatus) ?? "published",
    subServicesCount: Number(r.sub_services_count) ?? 0,
    sortOrder: Number(r.sort_order) ?? 0,
    updatedAt: new Date().toISOString().split("T")[0],
    tagline: (r.tagline as string) ?? "",
    description: (r.description as string) ?? "",
    heroImage: getMediaUrl(r.hero_image as string | null),
    icon: (r.icon as string) ?? "",
    startingPrice: (r.starting_price as string) ?? "",
    timeline: (r.timeline as string) ?? "",
    teamLeadId: "",
    benefits: [],
    requiredDocuments: [],
    processSteps: [],
    priceTiers: [],
    faqs: [],
    relatedServiceIds: [],
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
  };
}

/** Map full API service detail (GET /api/hub/cms/services/<slug>/) to HubCmsService */
function mapApiServiceDetail(r: Record<string, unknown>): HubCmsService {
  const benefits = (r.benefits as Array<{ text?: string }>) ?? [];
  const docs = (r.required_documents as Array<{ text?: string }>) ?? [];
  const steps = (r.process_steps as Array<{ id?: string; step_number?: number; title?: string; description?: string; timeline?: string }>) ?? [];
  const tiers = (r.price_tiers as Array<{ id?: string; name?: string; price?: string; description?: string; is_popular?: boolean; features?: Array<{ text?: string }> }>) ?? [];
  const faqs = (r.faqs as Array<{ id?: string; question?: string; answer?: string }>) ?? [];
  const related = (r.related_services as Array<{ id?: string }>) ?? [];
  const teamLead = r.team_lead as { id?: string } | null | undefined;
  const subServices = (r.sub_services as unknown[]) ?? [];
  return {
    id: String(r.id),
    title: (r.title as string) ?? "",
    slug: (r.slug as string) ?? "",
    category: (r.category as string) ?? "General",
    status: (r.status as ContentStatus) ?? "published",
    subServicesCount: Array.isArray(subServices) ? subServices.length : 0,
    sortOrder: Number(r.sort_order) ?? 0,
    updatedAt: new Date().toISOString().split("T")[0],
    tagline: (r.tagline as string) ?? "",
    description: (r.description as string) ?? "",
    heroImage: getMediaUrl(r.hero_image as string | null),
    icon: (r.icon as string) ?? "",
    startingPrice: (r.starting_price as string) ?? "",
    timeline: (r.timeline as string) ?? "",
    teamLeadId: teamLead && typeof teamLead.id !== "undefined" ? String(teamLead.id) : "",
    benefits: benefits.map((b) => (b.text ?? "").trim()).filter(Boolean),
    requiredDocuments: docs.map((d) => (d.text ?? "").trim()).filter(Boolean),
    processSteps: steps.map((s, i) => ({
      id: (s.id as string) ?? `ps-${i}`,
      step: s.step_number ?? i + 1,
      title: (s.title as string) ?? "",
      description: (s.description as string) ?? "",
      timeline: (s.timeline as string) ?? "",
    })),
    priceTiers: tiers.map((t, i) => ({
      id: (t.id as string) ?? `pt-${i}`,
      name: (t.name as string) ?? "",
      price: (t.price as string) ?? "",
      description: (t.description as string) ?? "",
      features: (t.features ?? []).map((f: { text?: string }) => (f.text ?? "").trim()).filter(Boolean),
      popular: Boolean(t.is_popular),
    })),
    faqs: faqs.map((f, i) => ({
      id: (f.id as string) ?? `faq-${i}`,
      question: (f.question as string) ?? "",
      answer: (f.answer as string) ?? "",
    })),
    relatedServiceIds: related.map((x) => String(x.id ?? "")).filter(Boolean),
    metaTitle: (r.meta_title as string) ?? "",
    metaDescription: (r.meta_description as string) ?? "",
    metaKeywords: (r.meta_keywords as string) ?? "",
  };
}

/** Map API sub-service list item to HubSubService (minimal for display; full detail loaded on edit if needed) */
function mapApiSubServiceFromList(
  item: Record<string, unknown>,
  parentServiceId: string
): HubSubService {
  return {
    id: String(item.id),
    title: (item.title as string) ?? "",
    slug: (item.slug as string) ?? "",
    parentServiceId,
    status: "published" as ContentStatus,
    sortOrder: Number(item.sort_order) ?? 0,
    tagline: (item.tagline as string) ?? "",
    description: (item.description as string) ?? "",
    longDescription: "",
    heroImage: "",
    startingPrice: (item.starting_price as string) ?? "",
    timeline: "",
    eligibility: [],
    benefits: [],
    requiredDocuments: [],
    processSteps: [],
    deliverables: [],
    priceTiers: [],
    faqs: [],
    teamLeadId: "",
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
  };
}

/** Map hub API sub-service detail (GET .../sub-services/<sub_slug>/) to HubSubService */
function mapApiSubServiceDetail(
  r: Record<string, unknown>,
  parentServiceId: string
): HubSubService {
  const steps = (r.process_steps as Array<{ id?: string; step_number?: number; title?: string; description?: string; timeline?: string; documents?: string[] }>) ?? [];
  const tiers = (r.price_tiers as Array<{ id?: string; name?: string; price?: string; description?: string; is_popular?: boolean; features?: Array<{ text?: string }> }>) ?? [];
  const faqs = (r.faqs as Array<{ id?: string; question?: string; answer?: string }>) ?? [];
  const teamLead = r.team_lead as { id?: string } | null | undefined;
  return {
    id: String(r.id),
    title: (r.title as string) ?? "",
    slug: (r.slug as string) ?? "",
    parentServiceId,
    status: ((r.status as string) as ContentStatus) ?? "published",
    sortOrder: Number(r.sort_order) ?? 0,
    tagline: (r.tagline as string) ?? "",
    description: (r.description as string) ?? "",
    longDescription: (r.long_description as string) ?? "",
    heroImage: getMediaUrl(r.hero_image as string | null),
    startingPrice: (r.starting_price as string) ?? "",
    timeline: (r.timeline as string) ?? "",
    eligibility: (r.eligibility as string[]) ?? [],
    benefits: (r.benefits as string[]) ?? [],
    requiredDocuments: (r.required_documents as string[]) ?? [],
    processSteps: steps.map((s, i) => ({
      id: (s.id as string) ?? `ps-${i}`,
      step: s.step_number ?? i + 1,
      title: (s.title as string) ?? "",
      description: (s.description as string) ?? "",
      timeline: (s.timeline as string) ?? "",
    })),
    deliverables: (r.deliverables as string[]) ?? [],
    priceTiers: tiers.map((t, i) => ({
      id: (t.id as string) ?? `pt-${i}`,
      name: (t.name as string) ?? "",
      price: (t.price as string) ?? "",
      description: (t.description as string) ?? "",
      features: (t.features ?? []).map((f: { text?: string }) => (f.text ?? "").trim()).filter(Boolean),
      popular: Boolean(t.is_popular),
    })),
    faqs: faqs.map((f, i) => ({
      id: (f.id as string) ?? `faq-${i}`,
      question: (f.question as string) ?? "",
      answer: (f.answer as string) ?? "",
    })),
    teamLeadId: teamLead && typeof teamLead.id !== "undefined" ? String(teamLead.id) : "",
    metaTitle: (r.meta_title as string) ?? "",
    metaDescription: (r.meta_description as string) ?? "",
    metaKeywords: (r.meta_keywords as string) ?? "",
  };
}

const SERVICE_TABS = [
  { id: "basic", label: "Basic Details", icon: Settings2 },
  { id: "benefits", label: "Why Choose Us", icon: ListChecks },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "process", label: "Process", icon: Footprints },
  { id: "pricing", label: "Pricing", icon: DollarSign },
  { id: "faqs", label: "FAQs", icon: MessageSquare },
  { id: "expert", label: "Expert", icon: Users },
  { id: "related", label: "Related", icon: Link2 },
] as const;

const SUB_SERVICE_TABS = [
  { id: "basic", label: "Basic Details", icon: Settings2 },
  { id: "eligibility", label: "Eligibility", icon: ListChecks },
  { id: "benefits", label: "Benefits", icon: ListChecks },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "process", label: "Process", icon: Footprints },
  { id: "deliverables", label: "Deliverables", icon: FileText },
  { id: "pricing", label: "Pricing", icon: DollarSign },
  { id: "faqs", label: "FAQs", icon: MessageSquare },
  { id: "expert", label: "Expert", icon: Users },
] as const;

function createEmptyService(): HubCmsService {
  return {
    id: `s${Date.now()}`,
    title: "",
    slug: "",
    category: "General",
    status: "published",
    sortOrder: 0,
    subServicesCount: 0,
    updatedAt: new Date().toISOString().split("T")[0],
    tagline: "",
    description: "",
    heroImage: "",
    icon: "",
    startingPrice: "",
    timeline: "",
    teamLeadId: "",
    benefits: [],
    requiredDocuments: [],
    processSteps: [],
    priceTiers: [],
    faqs: [],
    relatedServiceIds: [],
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
  };
}

function createEmptySubService(parentId: string): HubSubService {
  return {
    id: `ss-${Date.now()}`,
    title: "",
    slug: "",
    parentServiceId: parentId,
    status: "published",
    sortOrder: 0,
    tagline: "",
    description: "",
    longDescription: "",
    heroImage: "",
    startingPrice: "",
    timeline: "",
    eligibility: [],
    benefits: [],
    requiredDocuments: [],
    processSteps: [],
    deliverables: [],
    priceTiers: [],
    faqs: [],
    teamLeadId: "",
    metaTitle: "",
    metaDescription: "",
    metaKeywords: "",
  };
}

export default function HubServices(props: { serviceType: "service" | "company_formation" }) {
  const [services, setServices] = useState<HubCmsService[]>([]);
  const [subServices, setSubServices] = useState<HubSubService[]>([]);
  const [teamMembers, setTeamMembers] = useState<{ id: string; name: string; role: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [svcRes, teamRes] = await Promise.all([
        hubFetch<{ results?: Record<string, unknown>[] }>(`/api/hub/cms/services/?service_type=${props.serviceType}`),
        hubFetch<Record<string, unknown>[]>("/api/hub/cms/team/"), // backend team list = same staff as /team when API available
      ]);
      setServices((svcRes.results ?? []).map(mapApiService));
      setTeamMembers((Array.isArray(teamRes) ? teamRes : []).map((m) => ({
        id: String(m.id),
        name: (m.name as string) ?? "",
        role: (m.role as string) ?? (m.job_title as string) ?? "",
      })));
    } catch {
      setServices([]);
      setTeamMembers(teamPageStaff.map((m) => ({ id: m.id, name: m.name, role: m.role })));
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);
  const [editModal, setEditModal] = useState<HubCmsService | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [serviceTab, setServiceTab] = useState<string>("basic");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [loadingSubsForId, setLoadingSubsForId] = useState<string | null>(null);
  const [editSub, setEditSub] = useState<HubSubService | null>(null);
  const [isNewSub, setIsNewSub] = useState(false);
  const [subTab, setSubTab] = useState<string>("basic");
  const [deleteSubId, setDeleteSubId] = useState<string | null>(null);

  const openNewService = () => {
    setIsNew(true);
    setServiceTab("basic");
    setEditModal(createEmptyService());
  };
  const openEditService = (s: HubCmsService) => {
    setSaveError(null);
    setIsNew(false);
    setServiceTab("basic");
    setEditModal(s);
    (async () => {
      try {
        const data = await hubFetch<Record<string, unknown>>(
          `/api/hub/cms/services/${encodeURIComponent(s.slug)}/`
        );
        setEditModal((prev) => (prev ? mapApiServiceDetail(data) : prev));
      } catch {
        // keep current modal data
      }
    })();
  };

  const [savingService, setSavingService] = useState(false);
  const [savingSub, setSavingSub] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const buildServicePayload = (s: HubCmsService) => ({
    title: s.title,
    slug: s.slug,
    service_type: props.serviceType,
    short_title: s.title,
    category: s.category,
    status: s.status,
    sort_order: s.sortOrder ?? 0,
    tagline: s.tagline,
    description: s.description,
    long_description: s.description,
    starting_price: s.startingPrice,
    timeline: s.timeline,
    team_lead_id: s.teamLeadId || null,
    icon: (s.icon || "").slice(0, 64),
    hero_image: s.heroImage ? (s.heroImage.replace(/^.*\/media\/?/, "") || s.heroImage) : null,
    meta_title: s.metaTitle,
    meta_description: s.metaDescription,
    meta_keywords: s.metaKeywords,
    benefits: s.benefits,
    required_documents: s.requiredDocuments,
    process_steps: s.processSteps.map((step) => ({
      step_number: step.step,
      title: step.title,
      description: step.description,
      timeline: step.timeline,
    })),
    deliverables: [] as string[],
    price_tiers: s.priceTiers.map((t) => ({
      name: t.name,
      price: t.price,
      description: t.description,
      is_popular: t.popular,
      features: t.features,
    })),
    faqs: s.faqs.map((f) => ({ question: f.question, answer: f.answer })),
    target_users: [] as string[],
    related_services: s.relatedServiceIds,
  });

  const handleSaveService = async () => {
    if (!editModal) return;
    setSaveError(null);
    setSavingService(true);
    try {
      const payload = buildServicePayload(editModal);
      if (isNew) {
        const created = await hubFetch<Record<string, unknown>>("/api/hub/cms/services/", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        const mapped = mapApiServiceDetail(created);
        setServices((prev) => [...prev, mapped]);
        setEditModal(null);
        setIsNew(false);
      } else {
        await hubFetch(`/api/hub/cms/services/${encodeURIComponent(editModal.slug)}/`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        const updated = await hubFetch<Record<string, unknown>>(`/api/hub/cms/services/${encodeURIComponent(editModal.slug)}/`);
        setServices((prev) => prev.map((s) => (s.id === editModal.id ? mapApiServiceDetail(updated) : s)));
        setEditModal(null);
        setIsNew(false);
      }
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Failed to save service");
    } finally {
      setSavingService(false);
    }
  };

  const handleDeleteService = async () => {
    if (!deleteId) return;
    setSaveError(null);
    try {
      const service = services.find((s) => s.id === deleteId);
      if (service?.slug) {
        await hubFetch(`/api/hub/cms/services/${encodeURIComponent(service.slug)}/`, { method: "DELETE" });
      }
      setServices((prev) => prev.filter((s) => s.id !== deleteId));
      setSubServices((prev) => prev.filter((s) => s.parentServiceId !== deleteId));
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Failed to delete service");
    }
    setDeleteId(null);
  };

  const openNewSub = (parentId: string) => {
    setIsNewSub(true);
    setSubTab("basic");
    setEditSub(createEmptySubService(parentId));
  };
  const openEditSub = async (sub: HubSubService) => {
    setSaveError(null);
    setIsNewSub(false);
    setSubTab("basic");
    setEditSub(sub);
    const parent = services.find((s) => s.id === sub.parentServiceId);
    if (!parent) return;
    try {
      const data = await hubFetch<Record<string, unknown>>(
        `/api/hub/cms/services/${encodeURIComponent(parent.slug)}/sub-services/${encodeURIComponent(sub.slug)}/`
      );
      setEditSub((prev) => (prev ? mapApiSubServiceDetail(data, prev.parentServiceId) : prev));
    } catch {
      // keep current list-based sub data
    }
  };

  const buildSubServicePayload = (sub: HubSubService) => ({
    title: sub.title,
    slug: sub.slug,
    status: sub.status,
    sort_order: sub.sortOrder ?? 0,
    tagline: sub.tagline,
    description: sub.description,
    long_description: sub.longDescription,
    starting_price: sub.startingPrice,
    timeline: sub.timeline,
    team_lead_id: sub.teamLeadId || null,
    hero_image: sub.heroImage ? (sub.heroImage.replace(/^.*\/media\/?/, "") || sub.heroImage) : null,
    meta_title: sub.metaTitle,
    meta_description: sub.metaDescription,
    meta_keywords: sub.metaKeywords,
    eligibility: sub.eligibility,
    benefits: sub.benefits,
    required_documents: sub.requiredDocuments,
    process_steps: sub.processSteps.map((step) => ({
      step_number: step.step,
      title: step.title,
      description: step.description,
      timeline: step.timeline,
    })),
    deliverables: sub.deliverables,
    price_tiers: sub.priceTiers.map((t) => ({
      name: t.name,
      price: t.price,
      description: t.description,
      is_popular: t.popular,
      features: t.features,
    })),
    faqs: sub.faqs.map((f) => ({ question: f.question, answer: f.answer })),
  });

  const handleSaveSub = async () => {
    if (!editSub) return;
    const parent = services.find((s) => s.id === editSub.parentServiceId);
    if (!parent?.slug) return;
    setSaveError(null);
    setSavingSub(true);
    try {
      const payload = buildSubServicePayload(editSub);
      if (isNewSub) {
        const created = await hubFetch<Record<string, unknown>>(
          `/api/hub/cms/services/${encodeURIComponent(parent.slug)}/sub-services/`,
          { method: "POST", body: JSON.stringify(payload) }
        );
        const mapped = mapApiSubServiceDetail(created, editSub.parentServiceId);
        setSubServices((prev) => [...prev, mapped]);
        setServices((prev) =>
          prev.map((s) => (s.id === editSub.parentServiceId ? { ...s, subServicesCount: s.subServicesCount + 1 } : s))
        );
        setEditSub(null);
        setIsNewSub(false);
      } else {
        await hubFetch(
          `/api/hub/cms/services/${encodeURIComponent(parent.slug)}/sub-services/${encodeURIComponent(editSub.slug)}/`,
          { method: "PATCH", body: JSON.stringify(payload) }
        );
        const updated = await hubFetch<Record<string, unknown>>(
          `/api/hub/cms/services/${encodeURIComponent(parent.slug)}/sub-services/${encodeURIComponent(editSub.slug)}/`
        );
        setSubServices((prev) =>
          prev.map((s) => (s.id === editSub.id ? mapApiSubServiceDetail(updated, editSub.parentServiceId) : s))
        );
        setEditSub(null);
        setIsNewSub(false);
      }
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Failed to save sub-service");
    } finally {
      setSavingSub(false);
    }
  };

  const handleDeleteSub = async () => {
    if (!deleteSubId) return;
    const sub = subServices.find((s) => s.id === deleteSubId);
    const parent = sub ? services.find((s) => s.id === sub.parentServiceId) : null;
    setSaveError(null);
    try {
      if (parent?.slug && sub?.slug) {
        await hubFetch(
          `/api/hub/cms/services/${encodeURIComponent(parent.slug)}/sub-services/${encodeURIComponent(sub.slug)}/`,
          { method: "DELETE" }
        );
      }
      setSubServices((prev) => prev.filter((s) => s.id !== deleteSubId));
      if (parent?.id) {
        setServices((prev) =>
          prev.map((s) => (s.id === parent.id ? { ...s, subServicesCount: Math.max(0, s.subServicesCount - 1) } : s))
        );
      }
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Failed to delete sub-service");
    }
    setDeleteSubId(null);
  };

  const us = (patch: Partial<HubCmsService>) => setEditModal((prev) => (prev ? { ...prev, ...patch } : prev));
  const usub = (patch: Partial<HubSubService>) => setEditSub((prev) => (prev ? { ...prev, ...patch } : prev));

  const [uploadingServiceImage, setUploadingServiceImage] = useState(false);
  const [uploadingSubImage, setUploadingSubImage] = useState(false);

  const uploadServiceImage = async (file: File): Promise<string> => {
    const url = getApiUrl("/api/hub/cms/upload-image/");
    const token = typeof window !== "undefined" ? getAccessToken() : null;
    const form = new FormData();
    form.append("file", file);
    form.append("upload_to", "services/");
    const res = await fetch(url, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error((err as { detail?: string }).detail || "Upload failed");
    }
    const data = (await res.json()) as { path: string };
    return data.path;
  };

  const uploadSubServiceImage = async (file: File): Promise<string> => {
    const url = getApiUrl("/api/hub/cms/upload-image/");
    const token = typeof window !== "undefined" ? getAccessToken() : null;
    const form = new FormData();
    form.append("file", file);
    form.append("upload_to", "subservices/");
    const res = await fetch(url, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error((err as { detail?: string }).detail || "Upload failed");
    }
    const data = (await res.json()) as { path: string };
    return data.path;
  };

  const handleServiceImageChange = async (val: string | File) => {
    if (val === "") {
      us({ heroImage: "" });
      return;
    }
    if (typeof val !== "object" || !(val instanceof File)) return;
    setUploadingServiceImage(true);
    try {
      const path = await uploadServiceImage(val);
      us({ heroImage: getMediaUrl(path) });
    } finally {
      setUploadingServiceImage(false);
    }
  };

  const handleSubServiceImageChange = async (val: string | File) => {
    if (val === "") {
      usub({ heroImage: "" });
      return;
    }
    if (typeof val !== "object" || !(val instanceof File)) return;
    setUploadingSubImage(true);
    try {
      const path = await uploadSubServiceImage(val);
      usub({ heroImage: getMediaUrl(path) });
    } finally {
      setUploadingSubImage(false);
    }
  };

  const [dragServiceId, setDragServiceId] = useState<string | null>(null);
  const [dropServiceIndex, setDropServiceIndex] = useState<number | null>(null);
  const [savingServiceOrder, setSavingServiceOrder] = useState(false);
  const orderedServices = [...services].sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  const handleServiceDragStart = (e: React.DragEvent, serviceId: string) => {
    setDragServiceId(serviceId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", serviceId);
    (e.target as HTMLElement).style.opacity = "0.5";
  };

  const handleServiceDragEnd = (e: React.DragEvent) => {
    (e.target as HTMLElement).style.opacity = "1";
    setDragServiceId(null);
    setDropServiceIndex(null);
  };

  const handleServiceDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (dragServiceId == null) return;
    const fromIndex = orderedServices.findIndex((s) => s.id === dragServiceId);
    if (fromIndex === -1 || fromIndex === index) return;
    setDropServiceIndex(index);
  };

  const handleServiceDragLeave = () => {
    setDropServiceIndex(null);
  };

  const handleServiceDrop = async (e: React.DragEvent, toIndex: number) => {
    e.preventDefault();
    const serviceId = e.dataTransfer.getData("text/plain");
    if (!serviceId) return;
    setDropServiceIndex(null);
    setDragServiceId(null);
    (e.target as HTMLElement).style.opacity = "1";
    const fromIndex = orderedServices.findIndex((s) => s.id === serviceId);
    if (fromIndex === -1 || fromIndex === toIndex) return;
    const reordered = orderedServices.slice();
    const [removed] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, removed);
    const withNewOrder = reordered.map((s, i) => ({ ...s, sortOrder: i }));
    setServices(withNewOrder);
    setSavingServiceOrder(true);
    try {
      await Promise.all(
        withNewOrder.map((s) =>
          hubFetch(`/api/hub/cms/services/${encodeURIComponent(s.slug)}/`, {
            method: "PATCH",
            body: JSON.stringify({ sort_order: s.sortOrder }),
          })
        )
      );
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save order");
    } finally {
      setSavingServiceOrder(false);
    }
  };

  const moveSubService = async (parentSlug: string, index: number, dir: -1 | 1) => {
    const subs = subServices.filter((s) => {
      const parent = services.find((p) => p.id === s.parentServiceId);
      return parent?.slug === parentSlug;
    }).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
    const target = index + dir;
    if (target < 0 || target >= subs.length) return;
    const a = subs[index];
    const b = subs[target];
    const newOrderA = b.sortOrder ?? 0;
    const newOrderB = a.sortOrder ?? 0;
    setSubServices((prev) =>
      prev.map((s) => {
        if (s.id === a.id) return { ...s, sortOrder: newOrderA };
        if (s.id === b.id) return { ...s, sortOrder: newOrderB };
        return s;
      })
    );
    try {
      await hubFetch(`/api/hub/cms/services/${encodeURIComponent(parentSlug)}/sub-services/${encodeURIComponent(a.slug)}/`, {
        method: "PATCH",
        body: JSON.stringify({ sort_order: newOrderA }),
      });
      await hubFetch(`/api/hub/cms/services/${encodeURIComponent(parentSlug)}/sub-services/${encodeURIComponent(b.slug)}/`, {
        method: "PATCH",
        body: JSON.stringify({ sort_order: newOrderB }),
      });
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Failed to update order");
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">{props.serviceType === "service" ? "Services" : "Formations"}</h1>
          <p className="text-sm text-slate-500">{props.serviceType === "service" ? "Manage services, sub-services, and all related content sections" : "Manage formations, sub-formations, and all related content sections"}</p>
        </div>
        <button onClick={openNewService} className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800">
          <Plus className="h-4 w-4" /> Add {props.serviceType === "service" ? "Service" : "Formation"}
        </button>
      </div>

      {saveError && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-800 flex items-center justify-between">
          <span>{saveError}</span>
          <button type="button" onClick={() => setSaveError(null)} className="text-red-600 hover:text-red-800">Dismiss</button>
        </div>
      )}
      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-4">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      )}
      {savingServiceOrder && (
        <div className="flex items-center gap-2 text-sm text-slate-500 py-2">
          <Loader2 className="h-4 w-4 animate-spin" /> Saving order…
        </div>
      )}
      <div className="space-y-3">
        {orderedServices.map((service, index) => {
          const isExpanded = expandedService === service.id;
          const subs = subServices.filter((s) => s.parentServiceId === service.id);
          const lead = teamMembers.find((m) => m.id === service.teamLeadId);
          const loadingSubs = loadingSubsForId === service.id;
          const isDragging = dragServiceId === service.id;
          const isDropTarget = dropServiceIndex === index;

          const onToggleExpand = async () => {
            const nextExpanded = !isExpanded;
            setExpandedService(nextExpanded ? service.id : null);
            if (nextExpanded && subs.length === 0) {
              setLoadingSubsForId(service.id);
              try {
                const list = await hubFetch<Record<string, unknown>[]>(
                  `/api/hub/cms/services/${encodeURIComponent(service.slug)}/sub-services/`
                );
                const arr = Array.isArray(list) ? list : [];
                const mapped = arr.map((item) => mapApiSubServiceFromList(item, service.id));
                setSubServices((prev) => [
                  ...prev.filter((s) => s.parentServiceId !== service.id),
                  ...mapped,
                ]);
              } catch {
                // leave subs empty
              } finally {
                setLoadingSubsForId(null);
              }
            }
          };

          return (
            <div key={service.id} className={`bg-white rounded-xl border overflow-hidden transition-shadow ${isDropTarget ? "border-blue-400 ring-2 ring-blue-200" : "border-slate-200"}`}>
              <div
                className={`p-4 flex items-center gap-4 cursor-grab active:cursor-grabbing ${isDragging ? "opacity-50" : ""}`}
                draggable
                onDragStart={(e) => handleServiceDragStart(e, service.id)}
                onDragEnd={handleServiceDragEnd}
                onDragOver={(e) => handleServiceDragOver(e, index)}
                onDragLeave={handleServiceDragLeave}
                onDrop={(e) => handleServiceDrop(e, index)}
              >
                <div className="flex items-center gap-1 shrink-0 text-slate-400" title="Drag to reorder">
                  <GripVertical className="h-4 w-4" />
                  <span className="text-[10px] font-mono w-4 text-center">{index + 1}</span>
                </div>
                <button onClick={onToggleExpand} className="shrink-0 p-1 rounded hover:bg-slate-100 text-slate-400" aria-expanded={isExpanded}>
                  {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                  <Wrench className="h-4 w-4 text-slate-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-slate-900 text-sm">{service.title}</h3>
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold capitalize ${STATUS_BADGE[service.status]}`}>{service.status}</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Starting from {service.startingPrice} • Lead: {lead?.name || "—"} • {service.subServicesCount} {props.serviceType === "service" ? "sub-services" : "sub-formations"}
                    {service.benefits.length > 0 && ` • ${service.benefits.length} benefits`}
                    {service.processSteps.length > 0 && ` • ${service.processSteps.length} steps`}
                    {service.priceTiers.length > 0 && ` • ${service.priceTiers.length} packages`}
                    {service.faqs.length > 0 && ` • ${service.faqs.length} FAQs`}
                  </p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button onClick={() => openEditService(service)} className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600">
                    <Edit className="h-3.5 w-3.5" />
                  </button>
                  <Link href={`/services/${service.slug}`} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600">
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <button onClick={() => setDeleteId(service.id)} className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="border-t border-slate-100 px-4 py-3 bg-slate-50/50">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                      <Layers className="h-3.5 w-3.5" /> {props.serviceType === "service" ? "Sub-Services" : "Sub-Formations"} ({loadingSubs ? "…" : subs.length})
                    </h4>
                    <button onClick={() => openNewSub(service.id)} className="text-[11px] text-blue-600 hover:text-blue-800 font-medium flex items-center gap-0.5">
                      <Plus className="h-3 w-3" /> Add {props.serviceType === "service" ? "Sub-Service" : "Sub-Formation"}
                    </button>
                  </div>
                  <div className="space-y-1">
                    {[...subs]
                      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
                      .map((sub, subIndex) => {
                      const subLead = teamMembers.find((m) => m.id === sub.teamLeadId);
                      return (
                        <div key={sub.id} className="flex items-center justify-between bg-white rounded-lg p-2.5 border border-slate-100">
                          <div className="flex items-center gap-2 shrink-0">
                            <div className="flex flex-col gap-0">
                              <button type="button" onClick={() => moveSubService(service.slug, subIndex, -1)} disabled={subIndex === 0} className="p-0.5 rounded hover:bg-slate-100 text-slate-400 disabled:opacity-40" title="Move up">
                                <ChevronUp className="h-3 w-3" />
                              </button>
                              <span className="text-[9px] text-slate-400 font-mono">{sub.sortOrder ?? subIndex}</span>
                              <button type="button" onClick={() => moveSubService(service.slug, subIndex, 1)} disabled={subIndex === subs.length - 1} className="p-0.5 rounded hover:bg-slate-100 text-slate-400 disabled:opacity-40" title="Move down">
                                <ChevronDown className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-xs font-medium text-slate-900">{sub.title}</p>
                              <span className={`inline-flex px-1.5 py-0.5 rounded-full text-[9px] font-semibold capitalize ${STATUS_BADGE[sub.status]}`}>{sub.status}</span>
                            </div>
                            <p className="text-[10px] text-slate-400">
                              {sub.startingPrice}
                              {sub.benefits.length > 0 && ` • ${sub.benefits.length} benefits`}
                              {sub.processSteps.length > 0 && ` • ${sub.processSteps.length} steps`}
                              {sub.priceTiers.length > 0 && ` • ${sub.priceTiers.length} packages`}
                              {subLead && ` • ${subLead.name}`}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button onClick={() => openEditSub(sub)} className="p-1 rounded hover:bg-slate-100 text-slate-400" title="Edit sub-service">
                              <Edit className="h-3 w-3" />
                            </button>
                            <Link href={`/services/${service.slug}/${sub.slug}`} target="_blank" rel="noopener noreferrer" className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600" title="View on website">
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                            <button onClick={() => setDeleteSubId(sub.id)} className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-600" title="Delete">
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                    {!loadingSubs && subs.length === 0 && <p className="text-xs text-slate-400 py-2">No {props.serviceType === "service" ? "sub-services" : "sub-formations"} yet</p>}
                    {loadingSubs && subs.length === 0 && (
                      <p className="text-xs text-slate-400 py-2 flex items-center gap-1">
                        <Loader2 className="h-3 w-3 animate-spin" /> Loading…
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Service Edit Modal */}
      <CmsModal isOpen={!!editModal} onClose={() => { setEditModal(null); setIsNew(false); }} title={isNew ? "Add Service" : `Edit: ${editModal?.title || ""}`} onSave={handleSaveService} wide>
        {editModal && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1 bg-slate-100 rounded-lg p-1">
              {SERVICE_TABS.map((tab) => (
                <button key={tab.id} type="button" onClick={() => setServiceTab(tab.id)} className={`flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium rounded-md transition-colors ${serviceTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
                  <tab.icon className="h-3 w-3" />
                  {tab.label}
                </button>
              ))}
            </div>

            {serviceTab === "basic" && (
              <div className="space-y-4">
                <StatusToggle status={editModal.status} onChange={(s) => us({ status: s })} />
                <div className="flex items-center gap-4">
                  <div className="w-24">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Sort order</label>
                    <input type="number" min={0} value={editModal.sortOrder ?? 0} onChange={(e) => us({ sortOrder: parseInt(String(e.target.value), 10) || 0 })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-xs font-medium text-slate-500 mb-1">Service Title</label><input type="text" value={editModal.title} onChange={(e) => us({ title: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
                </div>
                <div><label className="block text-xs font-medium text-slate-500 mb-1">Tagline</label><input type="text" value={editModal.tagline} onChange={(e) => us({ tagline: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="Short compelling tagline" /></div>
                <div><label className="block text-xs font-medium text-slate-500 mb-1">Description</label><textarea value={editModal.description} onChange={(e) => us({ description: e.target.value })} rows={3} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900" /></div>
                <div className="grid grid-cols-3 gap-3">
                  <div><label className="block text-xs font-medium text-slate-500 mb-1">Category</label><select value={editModal.category} onChange={(e) => us({ category: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900"><option>General</option><option>Mainland</option><option>Freezone</option><option>Offshore</option></select></div>
                  <div><label className="block text-xs font-medium text-slate-500 mb-1">Starting Price</label><input type="text" value={editModal.startingPrice} onChange={(e) => us({ startingPrice: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="AED 500" /></div>
                  <div><label className="block text-xs font-medium text-slate-500 mb-1">Timeline</label><input type="text" value={editModal.timeline} onChange={(e) => us({ timeline: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="5-14 days" /></div>
                  <div><label className="block text-xs font-medium text-slate-500 mb-1">Icon (Lucide name)</label><input type="text" value={editModal.icon} onChange={(e) => us({ icon: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg font-mono bg-white text-slate-900" placeholder="e.g. Building2, Plane, FileText" list="service-icon-suggestions" /><datalist id="service-icon-suggestions"><option value="Building2" /><option value="Plane" /><option value="Award" /><option value="FileText" /><option value="Scale" /><option value="Stamp" /><option value="Languages" /><option value="ClipboardCheck" /><option value="Code" /></datalist></div>
                </div>
                <ImageUpload label="Hero Image" value={editModal.heroImage} onChange={handleServiceImageChange} uploading={uploadingServiceImage} />
                <SeoFields metaTitle={editModal.metaTitle} metaDescription={editModal.metaDescription} metaKeywords={editModal.metaKeywords} onMetaTitleChange={(v) => us({ metaTitle: v })} onMetaDescriptionChange={(v) => us({ metaDescription: v })} onMetaKeywordsChange={(v) => us({ metaKeywords: v })} />
              </div>
            )}

            {serviceTab === "benefits" && <ListEditor label="Why Choose Our Service" items={editModal.benefits} onChange={(items) => us({ benefits: items })} placeholder="Add a benefit..." />}
            {serviceTab === "documents" && <ListEditor label="Required Documents" items={editModal.requiredDocuments} onChange={(items) => us({ requiredDocuments: items })} placeholder="Add a document..." />}
            {serviceTab === "process" && <ProcessStepsEditor steps={editModal.processSteps} onChange={(steps) => us({ processSteps: steps })} />}
            {serviceTab === "pricing" && <PricingEditor tiers={editModal.priceTiers} onChange={(tiers) => us({ priceTiers: tiers })} />}
            {serviceTab === "faqs" && <FaqEditor faqs={editModal.faqs} onChange={(faqs) => us({ faqs })} />}
            {serviceTab === "expert" && <TeamLeadSelector value={editModal.teamLeadId} onChange={(id) => us({ teamLeadId: id })} members={teamMembers} />}
            {serviceTab === "related" && <RelatedServicesSelector currentId={editModal.id} selectedIds={editModal.relatedServiceIds} onChange={(ids) => us({ relatedServiceIds: ids })} allServices={services.map((s) => ({ id: s.id, title: s.title }))} />}
          </div>
        )}
      </CmsModal>

      {/* Sub-Service Edit Modal */}
      <CmsModal isOpen={!!editSub} onClose={() => { setEditSub(null); setIsNewSub(false); }} title={isNewSub ? "Add Sub-Service" : `Edit: ${editSub?.title || ""}`} onSave={handleSaveSub} wide>
        {editSub && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1 bg-slate-100 rounded-lg p-1">
              {SUB_SERVICE_TABS.map((tab) => (
                <button key={tab.id} type="button" onClick={() => setSubTab(tab.id)} className={`flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium rounded-md transition-colors ${subTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}>
                  <tab.icon className="h-3 w-3" />
                  {tab.label}
                </button>
              ))}
            </div>

            {subTab === "basic" && (
              <div className="space-y-4">
                <StatusToggle status={editSub.status} onChange={(s) => usub({ status: s })} />
                <div className="flex items-center gap-4">
                  <div className="w-24">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Sort order</label>
                    <input type="number" min={0} value={editSub.sortOrder ?? 0} onChange={(e) => usub({ sortOrder: parseInt(String(e.target.value), 10) || 0 })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" />
                  </div>
                </div>
                <div><label className="block text-xs font-medium text-slate-500 mb-1">Sub-Service Title</label><input type="text" value={editSub.title} onChange={(e) => usub({ title: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
                <div><label className="block text-xs font-medium text-slate-500 mb-1">Tagline</label><input type="text" value={editSub.tagline} onChange={(e) => usub({ tagline: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" /></div>
                <div><label className="block text-xs font-medium text-slate-500 mb-1">Short Description</label><textarea value={editSub.description} onChange={(e) => usub({ description: e.target.value })} rows={2} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900" /></div>
                <div><label className="block text-xs font-medium text-slate-500 mb-1">Long Description</label><textarea value={editSub.longDescription} onChange={(e) => usub({ longDescription: e.target.value })} rows={4} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg resize-none bg-white text-slate-900" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="block text-xs font-medium text-slate-500 mb-1">Starting Price</label><input type="text" value={editSub.startingPrice} onChange={(e) => usub({ startingPrice: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="AED 2,500" /></div>
                  <div><label className="block text-xs font-medium text-slate-500 mb-1">Timeline</label><input type="text" value={editSub.timeline} onChange={(e) => usub({ timeline: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white text-slate-900" placeholder="7-10 days" /></div>
                </div>
                <ImageUpload label="Hero Image" value={editSub.heroImage} onChange={handleSubServiceImageChange} uploading={uploadingSubImage} />
                <SeoFields metaTitle={editSub.metaTitle} metaDescription={editSub.metaDescription} metaKeywords={editSub.metaKeywords} onMetaTitleChange={(v) => usub({ metaTitle: v })} onMetaDescriptionChange={(v) => usub({ metaDescription: v })} onMetaKeywordsChange={(v) => usub({ metaKeywords: v })} />
              </div>
            )}

            {subTab === "eligibility" && <ListEditor label="Eligibility Requirements" items={editSub.eligibility} onChange={(items) => usub({ eligibility: items })} placeholder="Add eligibility requirement..." />}
            {subTab === "benefits" && <ListEditor label="Key Benefits" items={editSub.benefits} onChange={(items) => usub({ benefits: items })} placeholder="Add a benefit..." />}
            {subTab === "documents" && <ListEditor label="Required Documents" items={editSub.requiredDocuments} onChange={(items) => usub({ requiredDocuments: items })} placeholder="Add a document..." />}
            {subTab === "process" && <ProcessStepsEditor steps={editSub.processSteps} onChange={(steps) => usub({ processSteps: steps })} />}
            {subTab === "deliverables" && <ListEditor label="What You'll Receive" items={editSub.deliverables} onChange={(items) => usub({ deliverables: items })} placeholder="Add a deliverable..." />}
            {subTab === "pricing" && <PricingEditor tiers={editSub.priceTiers} onChange={(tiers) => usub({ priceTiers: tiers })} />}
            {subTab === "faqs" && <FaqEditor faqs={editSub.faqs} onChange={(faqs) => usub({ faqs })} />}
            {subTab === "expert" && <TeamLeadSelector value={editSub.teamLeadId} onChange={(id) => usub({ teamLeadId: id })} members={teamMembers} />}
          </div>
        )}
      </CmsModal>

      <DeleteConfirm isOpen={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDeleteService} itemName="service" />
      <DeleteConfirm isOpen={!!deleteSubId} onClose={() => setDeleteSubId(null)} onConfirm={handleDeleteSub} itemName="sub-service" />
    </div>
  );
}
