/**
 * Public API for blog (SSR). Same pattern as hero/services/team.
 */

import { getApiUrl, getMediaUrl } from "./api";

/** API list item shape (Django paginated: { count, next, previous, results }). */
interface BlogListApiItem {
  id: string;
  title: string;
  slug: string;
  category: { id: string; title: string; slug: string } | null;
  author_name: string;
  status?: string;
  published_at: string | null;
  views?: number;
  excerpt: string;
  image: string | null;
  tags: string[];
  read_time?: string;
}

/** API detail shape. */
interface BlogDetailApi {
  id: string;
  title: string;
  slug: string;
  category: { id: string; title: string; slug: string } | null;
  author_name: string;
  published_at: string | null;
  views?: number;
  excerpt: string;
  content: string;
  image: string | null;
  tags: string[];
  read_time?: string;
  meta_title: string | null;
  meta_description: string | null;
}

/** Frontend list item (used by blog list and related posts). */
export interface BlogPostListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  author_name: string;
  tags: string[];
}

/** Frontend detail (used by blog post page). */
export interface BlogPostDetail extends BlogPostListItem {
  content: string;
  meta_title: string | null;
  meta_description: string | null;
  author: { name: string; role: string; image: string };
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

function estimateReadTime(htmlOrText: string): string {
  const text = htmlOrText.replace(/<[^>]+>/g, " ").trim();
  const words = text.split(/\s+/).filter(Boolean).length;
  const min = Math.max(1, Math.ceil(words / 200));
  return `${min} min read`;
}

function mapListItem(r: BlogListApiItem, content?: string): BlogPostListItem {
  const categoryTitle = r.category?.title ?? "";
  const readTime =
    (r as { read_time?: string }).read_time?.trim() ||
    (content ? estimateReadTime(content) : "—");
  return {
    id: String(r.id),
    title: r.title ?? "",
    slug: r.slug ?? "",
    excerpt: r.excerpt ?? "",
    image: r.image ? getMediaUrl(r.image) : "",
    category: categoryTitle,
    date: formatDate(r.published_at),
    readTime,
    author_name: r.author_name ?? "",
    tags: Array.isArray(r.tags) ? r.tags : [],
  };
}

function mapDetail(r: BlogDetailApi): BlogPostDetail {
  const list = mapListItem(
    { ...r, read_time: r.read_time } as unknown as BlogListApiItem,
    r.content ?? ""
  );
  return {
    ...list,
    content: r.content ?? "",
    meta_title: r.meta_title ?? null,
    meta_description: r.meta_description ?? null,
    author: {
      name: r.author_name ?? "",
      role: "",
      image: "",
    },
  };
}

const REVALIDATE = 60;

/** Fetch first page of published blog posts. Optional category = service slug or uuid. */
export async function fetchBlogList(category?: string): Promise<BlogPostListItem[]> {
  try {
    const path = category ? `/api/cms/blog/?category=${encodeURIComponent(category)}` : "/api/cms/blog/";
    const url = getApiUrl(path);
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return [];
    const data = (await res.json()) as { results?: BlogListApiItem[] };
    const list = Array.isArray(data.results) ? data.results : [];
    return list.map((r) => mapListItem(r));
  } catch {
    return [];
  }
}

/** Fetch single published blog post by slug. Returns null if not found. */
export async function fetchBlogBySlug(slug: string): Promise<BlogPostDetail | null> {
  try {
    const url = getApiUrl(`/api/cms/blog/${encodeURIComponent(slug)}/`);
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    const r = (await res.json()) as BlogDetailApi;
    return mapDetail(r);
  } catch {
    return null;
  }
}
