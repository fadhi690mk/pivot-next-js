import { BlogPageClient } from "@/components/blog/BlogPageClient";
import { fetchBlogList } from "@/lib/blogApi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Travel insights, guides, and tips from Pivot Travels—Riyadh's premier business class travel agency.",
  openGraph: {
    title: "Blog & Insights | Pivot Travels",
    description:
      "Latest insights on premium travel, corporate travel management, and luxury travel in Saudi Arabia.",
  },
  alternates: { canonical: "https://pivot-travels.com/blog" },
};

export default async function BlogPage() {
  const posts = await fetchBlogList();
  return <BlogPageClient posts={posts} />;
}
