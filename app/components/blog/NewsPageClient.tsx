"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Calendar, ArrowRight, ExternalLink } from "lucide-react";
import type { NewsListItem } from "@/lib/newsApi";
import { useState, useMemo } from "react";

interface NewsPageClientProps {
  items: NewsListItem[];
}

export function NewsPageClient({ items }: NewsPageClientProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((n) => n.category).filter(Boolean)))],
    [items]
  );
  const filteredNews = activeCategory === "All" ? items : items.filter((n) => n.category === activeCategory);
  const featuredNews = activeCategory === "All" && filteredNews.length > 0 ? filteredNews[0] : null;
  const gridNews = activeCategory === "All" ? filteredNews.slice(1) : filteredNews;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 section-dark pt-8">
          <Breadcrumbs items={[{ label: "News" }]} />
        </div>

        <section className="section-padding section-dark">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
                Latest News
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                UAE Business <span className="text-gradient-gold">News</span>
              </h1>
              <p className="text-white/70 text-lg">
                Stay informed with the latest updates on UAE business regulations, government announcements, and industry developments.
              </p>
            </motion.div>

            {categories.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap justify-center gap-3 mb-12"
              >
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      activeCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary/50 text-foreground hover:bg-primary/20"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </motion.div>
            )}

            {featuredNews && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-12"
              >
                <Link href={`/news/${featuredNews.slug}`}>
                  <motion.article
                    className="card-premium overflow-hidden group grid md:grid-cols-2 gap-0"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative overflow-hidden h-64 md:h-auto">
                      {featuredNews.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={featuredNews.image}
                          alt={featuredNews.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-secondary/50" />
                      )}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-destructive text-destructive-foreground text-xs font-semibold">
                          Featured
                        </span>
                      </div>
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      <span className="text-sm text-primary font-medium mb-2">{featuredNews.category}</span>
                      <h2 className="text-2xl md:text-3xl font-display font-bold mb-4 group-hover:text-primary transition-colors">
                        {featuredNews.title}
                      </h2>
                      <p className="text-muted-foreground mb-4 line-clamp-3">{featuredNews.excerpt}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {featuredNews.date}
                        </span>
                        {featuredNews.source && (
                          <span className="text-xs text-muted-foreground">Source: {featuredNews.source}</span>
                        )}
                      </div>
                      <div className="mt-4 flex items-center text-primary font-medium">
                        Read More
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.article>
                </Link>
              </motion.div>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gridNews.map((news, index) => (
                <motion.article
                  key={news.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/news/${news.slug}`}>
                    <motion.div
                      className="card-premium overflow-hidden group h-full flex flex-col"
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="relative overflow-hidden h-48 flex-shrink-0">
                        {news.image ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={news.image}
                            alt={news.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        ) : (
                          <div className="w-full h-full bg-secondary/50" />
                        )}
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium">
                            {news.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 flex flex-col flex-grow">
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            {news.date}
                          </span>
                          {news.source && (
                            <span className="flex items-center gap-1 text-xs">
                              <ExternalLink className="h-3 w-3" />
                              {news.source}
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                          {news.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{news.excerpt}</p>

                        <div className="mt-auto flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          Read More
                          <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.article>
              ))}
            </div>

            {filteredNews.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No news articles yet.</p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16"
            >
              <div className="card-premium p-8 md:p-12 text-center max-w-3xl mx-auto border-primary/20">
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
                  Stay Updated on UAE Business News
                </h2>
                <p className="text-muted-foreground mb-6">
                  Get the latest news and updates delivered to your inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-lg bg-secondary/50 border border-border focus:outline-none focus:border-primary"
                  />
                  <button className="btn-gold whitespace-nowrap">Subscribe</button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
      <AIChatBox />
    </div>
  );
}
