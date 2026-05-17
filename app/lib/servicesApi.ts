/**
 * Public API helpers for services (list, detail, sub-service).
 * Use from server or client; uses NEXT_PUBLIC_API_URL.
 */

import { getApiUrl, getMediaUrl } from "./api";

export interface ApiServiceListItem {
  id: string;
  title: string;
  slug: string;
  short_title?: string;
  tagline?: string;
  description?: string;
  category?: string;
  starting_price?: string;
  offer_badge?: string;
  hero_image?: string | null;
  sub_services_count?: number;
  /** First 4 sub-services for list/card display (services page). */
  sub_services?: Array<{ id: string; title: string; slug: string }>;
  /** Lucide icon name for cards (e.g. Building2, Plane). */
  icon?: string;
  benefits?: { text?: string }[];
}

export interface ApiServiceDetail extends ApiServiceListItem {
  long_description?: string;
  timeline?: string;
  target_users?: string[];
  benefits?: Array<{ text?: string }>;
  required_documents?: Array<{ text?: string }>;
  process_steps?: Array<{ step_number?: number; title?: string; description?: string; timeline?: string }>;
  deliverables?: string[];
  price_tiers?: Array<{
    name?: string;
    price?: string;
    description?: string;
    is_popular?: boolean;
    features?: Array<{ text?: string }>;
  }>;
  faqs?: Array<{ question?: string; answer?: string }>;
  team_lead?: { id?: string; name?: string; job_title?: string; image?: string | null; email?: string; phone?: string } | null;
  related_services?: ApiServiceListItem[];
  sub_services?: Array<{ id: string; title: string; slug: string; starting_price?: string; description?: string }>;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
}

export interface ApiSubServiceDetail {
  id: string;
  title: string;
  slug: string;
  parent_slug: string;
  tagline?: string;
  description?: string;
  long_description?: string;
  hero_image?: string | null;
  starting_price?: string;
  offer_badge?: string;
  timeline?: string;
  eligibility?: string[];
  benefits?: string[];
  required_documents?: string[];
  process_steps?: Array<{ step_number?: number; title?: string; description?: string; documents?: string[] }>;
  deliverables?: string[];
  price_tiers?: Array<{
    name?: string;
    price?: string;
    description?: string;
    is_popular?: boolean;
    features?: Array<{ text?: string }>;
  }>;
  faqs?: Array<{ question?: string; answer?: string }>;
  team_lead?: { id?: string; name?: string; job_title?: string; image?: string | null; email?: string; phone?: string } | null;
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
}

async function fetchJson<T>(path: string): Promise<T | null> {
  try {
    const url = getApiUrl(path);
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/** Public: list of published services. Returns null on error. */
export async function fetchServicesList(): Promise<ApiServiceListItem[] | null> {
  const data = await fetchJson<{ results?: ApiServiceListItem[] }>("/api/cms/services/?service_type=service");
  if (!data || !Array.isArray(data.results)) return null;
  return data.results;
}

/** Public: single service by slug. Returns null if not found. */
export async function fetchServiceBySlug(slug: string): Promise<ApiServiceDetail | null> {
  return fetchJson<ApiServiceDetail>(`/api/cms/services/${encodeURIComponent(slug)}/`);
}

/** Public: list of published services. Returns null on error. */
export async function fetchFormationsList(): Promise<ApiServiceListItem[] | null> {
  const data = await fetchJson<{ results?: ApiServiceListItem[] }>("/api/cms/services/?service_type=company_formation");
  if (!data || !Array.isArray(data.results)) return null;
  return data.results;
}

/** Public: sub-service by parent slug and sub slug. Returns null if not found. */
export async function fetchSubServiceBySlug(
  serviceSlug: string,
  subSlug: string
): Promise<ApiSubServiceDetail | null> {
  return fetchJson<ApiSubServiceDetail>(
    `/api/cms/services/${encodeURIComponent(serviceSlug)}/${encodeURIComponent(subSlug)}/`
  );
}

/** Map API list item to card shape for home/services page (slug, title, description, href, icon, first 4 sub-service titles). */
export function mapServiceListItem(s: ApiServiceListItem): {
  slug: string;
  title: string;
  description: string;
  href: string;
  icon?: string;
  subServices?: string[];
} {
  const subServices =
    Array.isArray(s.sub_services) && s.sub_services.length > 0
      ? s.sub_services.slice(0, 4).map((sub) => sub.title)
      : undefined;
  return {
    slug: s.slug,
    title: s.title,
    description: (s.tagline || s.description || "").trim(),
    href: `/services/${s.slug}`,
    icon: (s.icon || "").trim() || undefined,
    subServices,
  };
}

export function mapFormationListItem(s: ApiServiceDetail): {
  slug: string;
  title: string;
  description: string;
  href: string;
  icon: string;
  benefits: string[];
  highlight: string;
} {
  return {
    slug: s.slug,
    title: s.title,
    description: (s.tagline || s.description || "").trim(),
    href: `/company-formation/${s.slug}`,
    icon: (s.icon || "").trim() || "Building",
    benefits: s.benefits?.map(b => b.text ?? "").filter(Boolean) ?? [],
    highlight: s.offer_badge || "",
  };
}
/** Slug to icon key for service/sub-service pages (matches lucide icon names). */
export const SLUG_TO_ICON_KEY: Record<string, string> = {
  "business-setup": "Building2",
  "golden-visa": "Plane",
  visa: "Plane",
  pro: "FileText",
  legal: "Scale",
  attestation: "Stamp",
  translation: "Languages",
  digital: "Code",
  "external-approvals": "ClipboardCheck",
};

/** Service detail shape for ServiceDetailPage (no icon component; has iconKey). */
export interface MappedServiceDetail {
  id: string;
  slug: string;
  iconKey: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  heroImage: string;
  category: "mainland" | "freezone" | "offshore" | "general";
  benefits: string[];
  requiredDocuments: string[];
  processSteps: Array<{ step: number; title: string; description: string; timeline?: string }>;
  timeline: string;
  deliverables: string[];
  subServices: Array<{ id: string; title: string; description: string; price?: string; timeline?: string }>;
  priceTiers: Array<{ name: string; price: string; description: string; features: string[]; popular?: boolean }>;
  startingPrice: string;
  offerBadge?: string;
  faqs: Array<{ question: string; answer: string }>;
  teamLead: { name: string; role: string; image: string; email: string; phone: string; specialization: string };
  targetUsers: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
}

/** Sub-service detail shape for SubServiceDetailPage (no icon component; has iconKey). */
export interface MappedSubServiceDetail {
  id: string;
  parentSlug: string;
  slug: string;
  iconKey: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  heroImage: string;
  benefits: string[];
  requiredDocuments: string[];
  processSteps: Array<{ step: number; title: string; description: string; timeline?: string; documents?: string[] }>;
  timeline: string;
  deliverables: string[];
  priceTiers: Array<{ name: string; price: string; description: string; features: string[]; popular?: boolean }>;
  startingPrice: string;
  offerBadge?: string;
  faqs: Array<{ question: string; answer: string }>;
  eligibility?: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  teamLead: { name: string; role: string; image: string; email: string; phone: string; specialization: string };
}

export function mapApiServiceToServiceDetail(api: ApiServiceDetail): MappedServiceDetail {
  const iconKey = SLUG_TO_ICON_KEY[api.slug] ?? "FileText";
  const team = api.team_lead;
  return {
    id: api.id,
    slug: api.slug,
    iconKey,
    title: api.title,
    shortTitle: api.short_title ?? api.title,
    tagline: (api.tagline || api.description || "").trim(),
    description: (api.description || api.long_description || "").trim(),
    heroImage: getMediaUrl(api.hero_image) || "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&h=600&fit=crop",
    category: "general",
    benefits: (api.benefits ?? []).map((b) => b.text ?? "").filter(Boolean),
    requiredDocuments: (api.required_documents ?? []).map((d) => d.text ?? "").filter(Boolean),
    processSteps: (api.process_steps ?? []).map((p) => ({
      step: p.step_number ?? 0,
      title: p.title ?? "",
      description: p.description ?? "",
      timeline: p.timeline,
    })).filter((s) => s.step > 0),
    timeline: api.timeline ?? "Varies",
    deliverables: api.deliverables ?? [],
    subServices: (api.sub_services ?? []).map((s) => ({
      id: s.slug,
      title: s.title,
      description: s.description ?? "",
      price: s.starting_price,
    })),
    priceTiers: (api.price_tiers ?? []).map((t) => ({
      name: t.name ?? "",
      price: t.price ?? "",
      description: t.description ?? "",
      features: (t.features ?? []).map((f) => f.text ?? "").filter(Boolean),
      popular: t.is_popular,
    })),
    startingPrice: api.starting_price ?? "Contact us",
    offerBadge: api.offer_badge ?? undefined,
    faqs: (api.faqs ?? []).map((f) => ({ question: f.question ?? "", answer: f.answer ?? "" })).filter((f) => f.question),
    teamLead: team
      ? {
          name: team.name ?? "",
          role: team.job_title ?? "Specialist",
          image: getMediaUrl(team.image) || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
          email: team.email ?? "info@pivot-travels.com",
          phone: team.phone ?? "+966550518532",
          specialization: api.title,
        }
      : {
          name: "Pivot Travels Team",
          role: "Specialist",
          image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
          email: "info@pivot-travels.com",
          phone: "+966550518532",
          specialization: api.title,
        },
    targetUsers: api.target_users ?? [],
    metaTitle: api.meta_title ?? api.title,
    metaDescription: api.meta_description ?? api.description ?? "",
    keywords: api.meta_keywords ? api.meta_keywords.split(",").map((k) => k.trim()) : [],
  };
}

const DEFAULT_TEAM_LEAD = {
  name: "Pivot Travels Team",
  role: "Specialist",
  image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face",
  email: "info@pivot-travels.com",
  phone: "+966550518532",
  specialization: "",
};

export function mapApiSubServiceToSubServiceDetail(api: ApiSubServiceDetail): MappedSubServiceDetail {
  const iconKey = SLUG_TO_ICON_KEY[api.parent_slug] ?? "FileText";
  const team = api.team_lead;
  const teamLead = team
    ? {
        name: team.name ?? "",
        role: team.job_title ?? "Specialist",
        image: getMediaUrl(team.image) || DEFAULT_TEAM_LEAD.image,
        email: team.email ?? DEFAULT_TEAM_LEAD.email,
        phone: team.phone ?? DEFAULT_TEAM_LEAD.phone,
        specialization: api.title ?? "",
      }
    : { ...DEFAULT_TEAM_LEAD, specialization: api.title ?? "" };
  return {
    id: api.id,
    parentSlug: api.parent_slug,
    slug: api.slug,
    iconKey,
    title: api.title,
    tagline: api.tagline ?? api.description ?? "",
    description: api.description ?? "",
    longDescription: api.long_description ?? api.description ?? "",
    heroImage: getMediaUrl(api.hero_image) || "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&h=600&fit=crop",
    benefits: api.benefits ?? [],
    requiredDocuments: api.required_documents ?? [],
    processSteps: (api.process_steps ?? []).map((p) => ({
      step: p.step_number ?? 0,
      title: p.title ?? "",
      description: p.description ?? "",
      documents: p.documents,
    })).filter((s) => s.step > 0),
    timeline: api.timeline ?? "Varies",
    deliverables: api.deliverables ?? [],
    priceTiers: (api.price_tiers ?? []).map((t) => ({
      name: t.name ?? "",
      price: t.price ?? "",
      description: t.description ?? "",
      features: (t.features ?? []).map((f) => (typeof f === "string" ? f : (f as { text?: string }).text ?? "")).filter(Boolean),
      popular: t.is_popular,
    })),
    startingPrice: api.starting_price ?? "Contact us",
    offerBadge: api.offer_badge ?? undefined,
    faqs: (api.faqs ?? []).map((f) => ({ question: f.question ?? "", answer: f.answer ?? "" })).filter((f) => f.question),
    eligibility: api.eligibility,
    metaTitle: api.meta_title ?? api.title,
    metaDescription: api.meta_description ?? api.description ?? "",
    keywords: api.meta_keywords ? api.meta_keywords.split(",").map((k) => k.trim()) : [],
    teamLead,
  };
}

/** Map API service detail to FormationDetail for company formation pages. */
export function mapApiFormationToFormationDetail(api: ApiServiceDetail): import("@/data/companyFormationData").FormationDetail {
  const iconKey = (api.icon ?? "Building2") as any;
  const whatsappText = `Hello%2C%20I%20would%20like%20to%20know%20more%20about%20${encodeURIComponent(api.title)}%20in%20UAE.`;
  
  return {
    id: api.id,
    slug: api.slug,
    icon: iconKey,
    title: api.title,
    tagline: api.tagline ?? api.short_title ?? api.title,
    description: (api.description ?? "").trim(),
    longDescription: (api.long_description ?? api.description ?? "").trim(),
    benefits: (api.benefits ?? []).map((b) => b.text ?? "").filter(Boolean),
    requirements: (api.required_documents ?? []).map((d) => d.text ?? "").filter(Boolean),
    timeline: api.timeline ?? "Varies",
    priceFrom: api.starting_price ?? "Contact us",
    steps: (api.process_steps ?? [])
      .map((p) => ({
        step: p.step_number ?? 0,
        title: p.title ?? "",
        description: p.description ?? "",
      }))
      .filter((s) => s.step > 0),
    faqs: (api.faqs ?? []).map((f) => ({ question: f.question ?? "", answer: f.answer ?? "" })).filter((f) => f.question),
    whatsappText,
  };
}
