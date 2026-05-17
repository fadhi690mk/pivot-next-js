import { NewsPageClient } from "@/components/blog/NewsPageClient";
import { fetchNewsList } from "@/lib/newsApi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel News & Updates",
  description:
    "Stay informed with the latest travel news, aviation updates, and industry insights from Pivot Travels in Saudi Arabia.",
  keywords: "travel news Saudi Arabia, aviation news, corporate travel updates, Pivot Travels news",
  openGraph: {
    title: "Travel News | Pivot Travels",
    description:
      "Latest travel news and industry updates from Pivot Travels, Riyadh's premier business class travel agency.",
  },
  alternates: { canonical: "https://pivot-travels.com/news" },
};

export default async function NewsPage() {
  const items = await fetchNewsList();
  return <NewsPageClient items={items} />;
}
