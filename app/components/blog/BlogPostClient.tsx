"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Calendar, Clock, ArrowLeft, Tag, Share2, MessageCircle } from "lucide-react";
import type { BlogPostDetail, BlogPostListItem } from "@/lib/blogApi";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face";

interface BlogPostClientProps {
  post: BlogPostDetail;
  relatedPosts: BlogPostListItem[];
}

export function BlogPostClient({ post, relatedPosts }: BlogPostClientProps) {
  // Render HTML as-is; otherwise treat as markdown and convert
  const formatContent = (content: string): string => {
    if (!content) return "";
    if (content.trim().includes("<")) return content;
    return content
      .replace(/## (.*)/g, '<h2 class="text-2xl font-display font-bold mt-8 mb-4 text-foreground">$1</h2>')
      .replace(/### (.*)/g, '<h3 class="text-xl font-bold mt-6 mb-3 text-foreground">$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
      .replace(/\n- (.*)/g, '<li class="ml-4 text-muted-foreground">$1</li>')
      .replace(/(<li.*<\/li>)+/g, '<ul class="list-disc space-y-2 my-4">$&</ul>')
      .replace(/\n\n/g, '</p><p class="text-muted-foreground leading-relaxed mb-4">')
      .replace(/^/, '<p class="text-muted-foreground leading-relaxed mb-4">')
      .replace(/$/, "</p>")
      .replace(/\| (.*) \|/g, (match) => {
        const cells = match.split("|").filter(Boolean).map((cell) => cell.trim());
        return `<tr>${cells.map((cell) => `<td class="border border-border px-4 py-2">${cell}</td>`).join("")}</tr>`;
      })
      .replace(/✓/g, '<span class="text-primary">✓</span>');
  };

  const authorImage = post.author?.image || DEFAULT_AVATAR;
  const authorName = post.author?.name || post.author_name || "";
  const authorRole = post.author?.role || "";

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-24">
                <article>
                    {/* Hero Section */}
                    <section className="relative">
                        <div className="absolute inset-0 h-[400px] md:h-[500px]">
                            {post.image ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full bg-secondary/50" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
                        </div>

                        <div className="container mx-auto px-4 relative z-10 pt-8">
                            <Breadcrumbs
                                items={[
                                    { label: "Blog", href: "/blog" },
                                    { label: post.title },
                                ]}
                            />

                            <Link
                                href="/blog"
                                className="inline-flex items-center gap-2 text-primary hover:underline mt-4 focus-ring rounded-xl"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Blog
                            </Link>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="max-w-4xl mt-12 pb-8"
                            >
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-sm font-medium">
                                        <Tag className="h-3 w-3" />
                                        {post.category}
                                    </span>
                                </div>

                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
                                    {post.title}
                                </h1>

                                <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                                    {authorName && (
                                    <div className="flex items-center gap-3">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={authorImage}
                                            alt={authorName}
                                            className="w-10 h-10 rounded-full object-cover"
                                        />
                                        <div>
                                            <p className="text-foreground font-medium text-sm">{authorName}</p>
                                            {authorRole && <p className="text-xs">{authorRole}</p>}
                                        </div>
                                    </div>
                                    )}
                                    <span className="flex items-center gap-1.5">
                                        <Calendar className="h-4 w-4" />
                                        {post.date}
                                    </span>
                                    <span className="flex items-center gap-1.5">
                                        <Clock className="h-4 w-4" />
                                        {post.readTime}
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* Content Section */}
                    <section className="py-12 md:py-16">
                        <div className="container mx-auto px-4">
                            <div className="grid lg:grid-cols-4 gap-12">
                                {/* Main Content */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="lg:col-span-3"
                                >
                                    <div className="prose prose-lg prose-invert max-w-none">
                                        <div
                                            className="blog-content"
                                            dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
                                        />
                                    </div>

                                    {/* Tags */}
                                    <div className="mt-12 pt-8 border-t border-border">
                                        <h4 className="text-sm font-medium mb-4">Tags</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {(post.tags || []).map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-3 py-1 rounded-full bg-secondary/50 text-sm text-muted-foreground"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Share */}
                                    <div className="mt-8 flex items-center gap-4">
                                        <span className="text-sm font-medium">Share:</span>
                                        <button className="p-2 rounded-xl bg-secondary/50 hover:bg-primary/20 transition-colors">
                                            <Share2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </motion.div>

                                {/* Sidebar */}
                                <motion.aside
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="lg:col-span-1"
                                >
                                    {/* CTA Card */}
                                    <div className="card-premium p-6 mb-8 sticky top-28">
                                        <h3 className="font-bold text-lg mb-3">
                                            Need Help with Your Business?
                                        </h3>
                                        <p className="text-muted-foreground text-sm mb-4">
                                            Our experts are ready to assist you with company formation, visa processing, and more.
                                        </p>
                                        <a
                                            href="https://wa.me/971586323869?text=Hello%2C%20I%20would%20like%20a%20free%20consultation%20for%20company%20formation%20and%20visa%20services."
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-gold rounded-xl w-full flex items-center justify-center gap-2 text-sm"
                                        >
                                            <MessageCircle className="h-4 w-4" />
                                            Get Free Consultation
                                        </a>
                                    </div>

                                    {authorName && (
                                    <div className="card-premium p-6">
                                        <h4 className="text-sm font-medium text-muted-foreground mb-4">About the Author</h4>
                                        <div className="flex items-center gap-3 mb-3">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={authorImage}
                                                alt={authorName}
                                                className="w-12 h-12 rounded-full object-cover"
                                            />
                                            <div>
                                                <p className="font-semibold">{authorName}</p>
                                                {authorRole && <p className="text-sm text-muted-foreground">{authorRole}</p>}
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            Expert in UAE business setup and regulatory compliance with years of experience helping entrepreneurs.
                                        </p>
                                    </div>
                                    )}
                                </motion.aside>
                            </div>
                        </div>
                    </section>

                    {/* Related Posts */}
                    {relatedPosts.length > 0 && (
                        <section className="py-16 bg-gradient-to-b from-secondary/20 to-background">
                            <div className="container mx-auto px-4">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className="text-center mb-12"
                                >
                                    <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
                                        Related <span className="text-gradient-gold">Articles</span>
                                    </h2>
                                </motion.div>

                                <div className="grid md:grid-cols-3 gap-8">
                                    {relatedPosts.map((relatedPost, index) => (
                                        <motion.article
                                            key={relatedPost.id}
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <Link href={`/blog/${relatedPost.slug}`}>
                                                <motion.div
                                                    className="card-premium overflow-hidden group h-full"
                                                    whileHover={{ y: -8 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <div className="relative overflow-hidden">
                                                        {relatedPost.image ? (
                                                        /* eslint-disable-next-line @next/next/no-img-element */
                                                        <img
                                                            src={relatedPost.image}
                                                            alt={relatedPost.title}
                                                            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                                                        />
                                                        ) : (
                                                        <div className="w-full h-48 bg-secondary/50" />
                                                        )}
                                                    </div>
                                                    <div className="p-6">
                                                        <span className="text-xs text-primary font-medium">{relatedPost.category || "Blog"}</span>
                                                        <h3 className="text-lg font-bold mt-2 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                                                            {relatedPost.title}
                                                        </h3>
                                                        <p className="text-muted-foreground text-sm line-clamp-2">{relatedPost.excerpt}</p>
                                                    </div>
                                                </motion.div>
                                            </Link>
                                        </motion.article>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}
                </article>
            </main>
            <Footer />
            <FloatingButtons />
            <AIChatBox />
        </div>
    );
}
