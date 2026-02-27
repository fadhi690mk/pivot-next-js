"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Calendar, ArrowLeft, ExternalLink, Share2, MessageCircle } from "lucide-react";
import type { NewsDetail, NewsListItem } from "@/lib/newsApi";

interface NewsPostClientProps {
  news: NewsDetail;
  relatedNews: NewsListItem[];
}

export function NewsPostClient({ news, relatedNews }: NewsPostClientProps) {
  const isHtmlContent = news.content?.trim().includes("<");
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <article>
          {/* Hero Section */}
          <section className="relative">
            <div className="absolute inset-0 h-[350px] md:h-[450px]">
              {news.image ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-secondary/50" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
                        </div>

                        <div className="container mx-auto px-4 relative z-10 pt-8">
                            <Breadcrumbs
                                items={[
                                    { label: "News", href: "/news" },
                                    { label: news.title },
                                ]}
                            />

                            <Link
                                href="/news"
                                className="inline-flex items-center gap-2 text-primary hover:underline mt-4 focus-ring rounded-xl"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to News
                            </Link>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="max-w-4xl mt-12 pb-8"
                            >
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-sm font-medium">
                                        {news.category || "News"}
                                    </span>
                                </div>

                                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 leading-tight">
                                    {news.title}
                                </h1>

                                <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
                                    <span className="flex items-center gap-1.5">
                                        <Calendar className="h-4 w-4" />
                                        {news.date}
                                    </span>
                                    {news.source && (
                                        <span className="flex items-center gap-1.5">
                                            <ExternalLink className="h-4 w-4" />
                                            Source: {news.source}
                                        </span>
                                    )}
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
                                        {news.excerpt && (
                                          <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                                            {news.excerpt}
                                          </p>
                                        )}
                                        {news.content && (
                                          isHtmlContent ? (
                                            <div
                                              className="news-content text-muted-foreground leading-relaxed"
                                              dangerouslySetInnerHTML={{ __html: news.content }}
                                            />
                                          ) : (
                                            <div className="text-muted-foreground leading-relaxed whitespace-pre-line">
                                              {news.content}
                                            </div>
                                          )
                                        )}
                                    </div>

                                    {/* Share */}
                                    <div className="mt-12 pt-8 border-t border-border flex items-center gap-4">
                                        <span className="text-sm font-medium">Share this news:</span>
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
                                            Stay ahead of regulatory changes. Our experts can help you navigate new requirements.
                                        </p>
                                        <a
                                            href="https://wa.me/971586323869?text=Hello%2C%20I%20need%20expert%20advice%20regarding%20recent%20regulatory%20changes."
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-gold rounded-xl w-full flex items-center justify-center gap-2 text-sm"
                                        >
                                            <MessageCircle className="h-4 w-4" />
                                            Get Expert Advice
                                        </a>
                                    </div>

                                    {/* Related News */}
                                    <div className="card-premium p-6">
                                        <h4 className="font-semibold mb-4">Related News</h4>
                                        <div className="space-y-4">
                                            {relatedNews.map((item) => (
                                                <Link
                                                    key={item.id}
                                                    href={`/news/${item.slug}`}
                                                    className="block group"
                                                >
                                                    <p className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
                                                        {item.title}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </motion.aside>
                            </div>
                        </div>
                    </section>
                </article>
            </main>
            <Footer />
            <FloatingButtons />
            <AIChatBox />
        </div>
    );
}
