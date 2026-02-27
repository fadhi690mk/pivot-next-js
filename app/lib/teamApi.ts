/**
 * Public API helper for team list. Used from server (e.g. team page) like hero/services.
 * Uses NEXT_PUBLIC_API_URL; safe to call in Server Components.
 */

import { getApiUrl, getMediaUrl } from "./api";
import type { TeamMember } from "@/data/teamData";

function mapApiToTeamMember(r: Record<string, unknown>): TeamMember {
  return {
    id: String(r.id),
    name: (r.name as string) ?? "",
    role: (r.role as string) ?? (r.job_title as string) ?? "",
    department: ((r.department as string) || "team") as "management" | "team",
    bio: (r.bio as string) ?? "",
    image: r.image ? getMediaUrl(r.image as string) : "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
    email: (r.email as string) || undefined,
    phone: (r.phone as string) || undefined,
    specializations: Array.isArray(r.specializations) ? (r.specializations as string[]) : [],
    linkedServices: Array.isArray(r.linkedServices) ? (r.linkedServices as string[]) : [],
  };
}

const DEFAULT_TEAM: TeamMember[] = [];

/**
 * Fetch team list from CMS API (server-side). Same pattern as fetchHeroSlides / fetchServicesList.
 * Returns fallback empty array on error; use static data in UI if needed.
 */
export async function fetchTeamList(): Promise<TeamMember[]> {
  try {
    const url = getApiUrl("/api/cms/team/");
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return DEFAULT_TEAM;
    const data = (await res.json()) as Array<Record<string, unknown>>;
    if (!Array.isArray(data) || data.length === 0) return DEFAULT_TEAM;
    return data.map((r) => mapApiToTeamMember(r));
  } catch {
    return DEFAULT_TEAM;
  }
}
