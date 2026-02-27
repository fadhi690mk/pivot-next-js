import { NewsPageClient } from "@/components/blog/NewsPageClient";
import { fetchNewsList } from "@/lib/newsApi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "UAE Business News",
  description:
    "Stay informed with the latest UAE business news, government regulations, and industry updates affecting companies in Dubai and the Emirates.",
  keywords: "UAE business news, Dubai news, UAE regulations, business updates, company formation news",
  openGraph: {
    title: "UAE Business News | Al Awamer Al Sareeah",
    description:
      "Stay updated with the latest UAE business news, government regulations, and industry developments.",
  },
  alternates: { canonical: "https://alawamer.com/news" },
};

export default async function NewsPage() {
  const items = await fetchNewsList();
  return <NewsPageClient items={items} />;
}
