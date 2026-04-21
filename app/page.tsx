/**
 * Home page — Server Component (SSR).
 * All CMS data (hero, services, clients, testimonials, FAQs, recent blog/news) is fetched
 * on the server and passed as props. No client-side fetching for this data.
 */
import type { Metadata } from "next";
import { getApiUrl, getMediaUrl } from "@/lib/api";
import { HomeClient } from "@/components/home/HomeClient";
import type { HeroSlideData } from "@/components/home/HeroSection";
import { fetchServicesList,fetchFormationsList, mapServiceListItem, mapFormationListItem,mapApiFormationToFormationDetail, fetchServiceBySlug} from "@/lib/servicesApi";
import { fetchBlogList } from "@/lib/blogApi";
import { fetchNewsList } from "@/lib/newsApi";
import { formationDetails } from "@/data/companyFormationData";

const SITE_NAME = "Al Awamer Al Sareeah";
const DEFAULT_DESCRIPTION =
  "UAE business setup, company formation, visa services, PRO and legal support. Mainland, freezone and offshore. Government approved, fast processing.";
const DEFAULT_KEYWORDS = [
  "UAE business setup",
  "company formation UAE",
  "Dubai freezone",
  "mainland company",
  "Golden Visa UAE",
  "visa services Dubai",
  "PRO services UAE",
  "business license UAE",
  "Al Awamer",
].join(", ");

async function fetchHeroSlides(): Promise<HeroSlideData[] | null> {
  try {
    const url = getApiUrl("/api/cms/hero/");
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<Record<string, unknown>>;
    if (!Array.isArray(data) || data.length === 0) return null;
    return data.map((s) => ({
      badge: String(s.badge ?? ""),
      title: String(s.title ?? ""),
      highlight: String(s.highlight ?? ""),
      subtitle: String(s.subtitle ?? ""),
      description: String(s.description ?? ""),
      image: getMediaUrl((s.image as string) ?? null),
      keyServices: Array.isArray(s.key_services) ? (s.key_services as string[]) : [],
      stats: Array.isArray(s.stats)
        ? (s.stats as Array<{ value?: string; label?: string }>).map((st) => ({
            value: String(st?.value ?? ""),
            label: String(st?.label ?? ""),
          }))
        : [],
    }));
  } catch {
    return null;
  }
}

const REVALIDATE = 60;

async function fetchClients(): Promise<{ id: string; title: string; image?: string }[] | null> {
  try {
    const url = getApiUrl("/api/cms/clients/");
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ id?: string; title?: string; logo?: string | null }>;
    if (!Array.isArray(data)) return null;
    return data.map((c) => ({
      id: String(c.id ?? ""),
      title: String(c.title ?? ""),
      image: c.logo ? getMediaUrl(c.logo) : undefined,
    }));
  } catch {
    return null;
  }
}

async function fetchTestimonials(): Promise<{ name: string; role: string; company: string; content: string; rating: number; image: string }[] | null> {
  try {
    const url = getApiUrl("/api/cms/testimonials/");
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ name?: string; role?: string; company?: string; content?: string; rating?: number; image?: string | null }>;
    if (!Array.isArray(data)) return null;
    return data.map((t) => ({
      name: String(t.name ?? ""),
      role: String(t.role ?? ""),
      company: String(t.company ?? ""),
      content: String(t.content ?? ""),
      rating: Number(t.rating) || 5,
      image: t.image ? getMediaUrl(t.image) : "",
    }));
  } catch {
    return null;
  }
}

async function fetchFaqs(): Promise<{ id: string; question: string; answer: string }[] | null> {
  try {
    const url = getApiUrl("/api/cms/faqs/?category=global");
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ id?: string; question?: string; answer?: string }>;
    if (!Array.isArray(data)) return null;
    return data.map((f) => ({
      id: String(f.id ?? ""),
      question: String(f.question ?? ""),
      answer: String(f.answer ?? ""),
    }));
  } catch {
    return null;
  }
}

async function fetchAgencies(): Promise<{ id: string; title: string; subtitle?: string; image?: string }[] | null> {
  try {
    const url = getApiUrl("/api/cms/agencies/");
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ id?: string; title?: string; subtitle?: string; logo?: string | null }>;
    if (!Array.isArray(data)) return null;
    return data.map((a) => ({
      id: String(a.id ?? ""),
      title: String(a.title ?? ""),
      subtitle: a.subtitle ? String(a.subtitle) : undefined,
      image: a.logo ? getMediaUrl(a.logo) : undefined,
    }));
  } catch {
    return null;
  }
}

/** Force server-side rendering on every request so home data is always fetched from the backend. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  openGraph: {
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    type: "website",
  },
};

export default async function Home() {

  const [heroSlides, apiServicesList, apiFormationsList, apiClients, apiAgencies, apiTestimonials, apiFaqs, blogList, newsList] = await Promise.all([
    fetchHeroSlides(),
    fetchServicesList().then((list) => (list ? list.map(mapServiceListItem).slice(0, 6) : null)),
    fetchFormationsList().then(async (list) => {
      if (!list) return null;
      const top3 = list.slice(0, 3);
      const details = await Promise.all(top3.map(item => fetchServiceBySlug(item.slug)));
      return details.filter((d): d is NonNullable<typeof d> => d !== null).map(mapFormationListItem);
    }),
    fetchClients(),
    fetchAgencies(),
    fetchTestimonials(),
    fetchFaqs(),
    fetchBlogList().then((list) => (list && list.length > 0 ? list.slice(0, 6) : null)),
    fetchNewsList().then((list) => (list && list.length > 0 ? list.slice(0, 6) : null)),
  ]);
  return (
    <HomeClient
      heroSlides={heroSlides}
      apiServices={apiServicesList}
      apiFormations={apiFormationsList}
      apiClients={apiClients}
      apiAgencies={apiAgencies}
      apiTestimonials={apiTestimonials}
      apiFaqs={apiFaqs}
      apiRecentBlogs={blogList}
      apiRecentNews={newsList}
    />
  );
}
