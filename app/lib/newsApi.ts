/**
 * Public API for news (SSR). Same pattern as blog/team.
 */

import { getApiUrl, getMediaUrl } from "./api";

/** API list item (Django paginated). */
interface NewsListApiItem {
  id: string;
  title: string;
  slug: string;
  category: string | { id: string; title: string; slug?: string } | null;
  excerpt: string;
  image: string | null;
  source: string;
  published_at: string | null;
  status?: string;
}

/** API detail. */
interface NewsDetailApi extends NewsListApiItem {
  content: string;
  meta_title: string | null;
  meta_description: string | null;
}

/** Frontend list item. */
export interface NewsListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  source?: string;
}

/** Frontend detail. */
export interface NewsDetail extends NewsListItem {
  content: string;
  meta_title: string | null;
  meta_description: string | null;
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return "";
  }
}

function mapListItem(r: NewsListApiItem): NewsListItem {
  const cat = r.category;
  const categoryStr =
    cat == null ? "" : typeof cat === "string" ? cat : (cat.title ?? "");
  return {
    id: String(r.id),
    title: r.title ?? "",
    slug: r.slug ?? "",
    excerpt: r.excerpt ?? "",
    image: r.image ? getMediaUrl(r.image) : "",
    category: categoryStr,
    date: formatDate(r.published_at),
    source: (r.source as string) || undefined,
  };
}

function mapDetail(r: NewsDetailApi): NewsDetail {
  return {
    ...mapListItem(r),
    content: r.content ?? "",
    meta_title: r.meta_title ?? null,
    meta_description: r.meta_description ?? null,
  };
}

const REVALIDATE = 60;

/** Fetch first page of published news. */
export async function fetchNewsList(): Promise<NewsListItem[]> {
  try {
    const url = getApiUrl("/api/cms/news/");
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return [];
    const data = (await res.json()) as { results?: NewsListApiItem[] };
    const list = Array.isArray(data.results) ? data.results : [];
    return list.map(mapListItem);
  } catch {
    return [];
  }
}

/** Fetch single published news item by slug. */
export async function fetchNewsBySlug(slug: string): Promise<NewsDetail | null> {
  try {
    const url = getApiUrl(`/api/cms/news/${encodeURIComponent(slug)}/`);
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    const r = (await res.json()) as NewsDetailApi;
    return mapDetail(r);
  } catch {
    return null;
  }
}
