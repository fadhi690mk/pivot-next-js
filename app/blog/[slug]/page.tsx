import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostClient } from "@/components/blog/BlogPostClient";
import { fetchBlogBySlug, fetchBlogList, type BlogPostDetail, type BlogPostListItem } from "@/lib/blogApi";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogBySlug(slug);
  if (!post) {
    return { title: "Post Not Found" };
  }
  return {
    title: post.meta_title || `${post.title} | Pivot Travels & Tourism Blog`,
    description: post.meta_description || post.excerpt,
    keywords: post.tags?.length ? post.tags.join(", ") : undefined,
    openGraph: {
      title: post.meta_title || post.title,
      description: post.meta_description || post.excerpt,
      images: post.image ? [post.image] : undefined,
      type: "article",
    },
    alternates: { canonical: `https://pivot-travels.com/blog/${post.slug}` },
  };
}

function pickRelated(all: BlogPostListItem[], currentSlug: string, category: string, limit: number): BlogPostListItem[] {
  const sameCategory = all.filter((p) => p.slug !== currentSlug && p.category === category);
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const rest = all.filter((p) => p.slug !== currentSlug && p.category !== category);
  return [...sameCategory, ...rest].slice(0, limit);
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const [post, list] = await Promise.all([fetchBlogBySlug(slug), fetchBlogList()]);
  if (!post) notFound();
  const relatedPosts = pickRelated(list, post.slug, post.category, 3);
  return <BlogPostClient post={post as BlogPostDetail} relatedPosts={relatedPosts} />;
}
