import { BlogPageClient } from "@/components/blog/BlogPageClient";
import { fetchBlogList } from "@/lib/blogApi";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Stay updated with the latest news, guides, and tips for business setup in the UAE. Company formation, visas, PRO services.",
  openGraph: {
    title: "Blog & Insights | Al Awamer Al Sareeah",
    description:
      "Latest insights on UAE business setup, company formation, visa services, and regulatory updates.",
  },
  alternates: { canonical: "https://alawamer.com/blog" },
};

export default async function BlogPage() {
  const posts = await fetchBlogList();
  return <BlogPageClient posts={posts} />;
}
