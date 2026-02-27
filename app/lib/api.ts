/**
 * API client for Django backend.
 * Use NEXT_PUBLIC_API_URL in .env.local (e.g. http://localhost:8000)
 */

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001";

export function getApiUrl(path: string): string {
  const base = getBaseUrl().replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}

/** Build full URL for Django media (e.g. image, logo). Pass path from API (may be relative or null). */
export function getMediaUrl(path: string | null | undefined): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  const base = getBaseUrl().replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const mediaPath = normalized.startsWith("/media/") ? normalized : `/media${normalized}`;
  return `${base}${mediaPath}`;
}

export async function publicFetch<T = unknown>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const url = getApiUrl(path);
  const res = await fetch(url, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error((err as { detail?: string }).detail || "Request failed");
  }
  return res.json() as Promise<T>;
}

/** Global search: returns title, slug, type, root_path. Build URL as root_path + slug (root-based). */
export interface GlobalSearchResult {
  title: string;
  slug: string;
  type: "service" | "subservice" | "blog" | "news";
  root_path: string;
}

export async function fetchGlobalSearch(q: string): Promise<{ results: GlobalSearchResult[] }> {
  if (!q.trim()) return { results: [] };
  return publicFetch<{ results: GlobalSearchResult[] }>(
    `/api/cms/search/?q=${encodeURIComponent(q.trim())}`
  );
}

/** Build root-based href from API: root_path + slug. Never relative or nested. */
export function buildSearchHref(rootPath: string, slug: string): string {
  const root = rootPath.endsWith("/") ? rootPath : `${rootPath}/`;
  const s = slug.startsWith("/") ? slug.slice(1) : slug;
  return `${root}${s}`;
}

const ACCESS_KEY = "hub_access_token";

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_KEY);
}

export function setAccessToken(token: string): void {
  if (typeof window !== "undefined") localStorage.setItem(ACCESS_KEY, token);
}

export function clearAccessToken(): void {
  if (typeof window !== "undefined") localStorage.removeItem(ACCESS_KEY);
}

const HUB_USER_KEY = "hub_user";

/** Clear hub session and reload if on hub (so login shows). Call when token is expired and refresh failed. */
function performSessionExpiryLogout(): void {
  clearAccessToken();
  if (typeof window !== "undefined") {
    localStorage.removeItem(HUB_USER_KEY);
    localStorage.removeItem("hub_menu");
    localStorage.removeItem("hub_permissions");
    if (window.location.pathname.startsWith("/hub")) {
      window.location.reload();
    }
  }
}

/**
 * Call Hub API with current access token. Use after login.
 * On 401, tries to refresh and retry once.
 */
export async function hubFetch<T = unknown>(
  path: string,
  options?: RequestInit
): Promise<T> {
  const url = getApiUrl(path);
  let token = getAccessToken();

  const doRequest = async (accessToken: string | null) => {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...options?.headers,
      },
    });
    return res;
  };

  let res = await doRequest(token);
  if (res.status === 401) {
    const refreshRes = await fetch("/api/auth/refresh", { method: "POST", credentials: "include" });
    if (refreshRes.ok) {
      const data = (await refreshRes.json()) as { access?: string };
      if (data.access) {
        setAccessToken(data.access);
        res = await doRequest(data.access);
      }
    }
    if (res.status === 401) {
      performSessionExpiryLogout();
      throw new Error("Session expired. Please sign in again.");
    }
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error((err as { detail?: string }).detail || "Request failed");
  }
  // 204 No Content has empty body - do not parse JSON
  if (res.status === 204 || res.headers.get("content-length") === "0") {
    return undefined as T;
  }
  return res.json() as Promise<T>;
}

/** Upload a file to Hub CMS (e.g. hero image). Do not set Content-Type so browser sends multipart/form-data. Returns path for image_path. */
export async function hubUploadFile(
  path: string,
  file: File,
  fieldName: string = "file",
  extra?: Record<string, string>
): Promise<{ path: string }> {
  const url = getApiUrl(path);
  const token = getAccessToken();
  const form = new FormData();
  form.append(fieldName, file);
  if (extra) {
    for (const [k, v] of Object.entries(extra)) {
      if (v != null && v !== "") form.append(k, v);
    }
  }

  let res = await fetch(url, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });
  if (res.status === 401) {
    const refreshRes = await fetch("/api/auth/refresh", { method: "POST", credentials: "include" });
    if (refreshRes.ok) {
      const data = (await refreshRes.json()) as { access?: string };
      if (data.access) {
        setAccessToken(data.access);
        res = await fetch(url, { method: "POST", headers: { Authorization: `Bearer ${data.access}` }, body: form });
      }
    }
    if (res.status === 401) {
      performSessionExpiryLogout();
      throw new Error("Session expired. Please sign in again.");
    }
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error((err as { detail?: string }).detail || "Upload failed");
  }
  return res.json() as Promise<{ path: string }>;
}
