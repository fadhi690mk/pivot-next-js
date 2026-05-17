import { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsPostClient } from "@/components/blog/NewsPostClient";
import { fetchNewsBySlug, fetchNewsList, type NewsDetail, type NewsListItem } from "@/lib/newsApi";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const news = await fetchNewsBySlug(slug);
  if (!news) {
    return { title: "News Not Found" };
  }
  return {
    title: news.meta_title || `${news.title} | UAE Business News`,
    description: news.meta_description || news.excerpt,
    openGraph: {
      title: news.meta_title || news.title,
      description: news.meta_description || news.excerpt,
      images: news.image ? [news.image] : undefined,
      type: "article",
    },
    alternates: { canonical: `https://pivot-travels.com/news/${news.slug}` },
  };
}

function pickRelated(all: NewsListItem[], currentSlug: string, category: string, limit: number): NewsListItem[] {
  const sameCategory = all.filter((n) => n.slug !== currentSlug && n.category === category);
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const rest = all.filter((n) => n.slug !== currentSlug && n.category !== category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export default async function NewsPostPage({ params }: PageProps) {
  const { slug } = await params;
  const [news, list] = await Promise.all([fetchNewsBySlug(slug), fetchNewsList()]);
  if (!news) notFound();
  const relatedNews = pickRelated(list, news.slug, news.category ?? "", 3);
  return <NewsPostClient news={news as NewsDetail} relatedNews={relatedNews} />;
}
