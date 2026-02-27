import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { newsItems } from "@/data/blogData";
import { Button } from "@/components/ui/button";

type NewsCard = { id: string; title: string; slug: string; excerpt: string; image: string; category: string; date: string; source?: string };

interface RecentNewsSectionProps {
  apiRecentNews?: NewsCard[] | null;
}

export function RecentNewsSection({ apiRecentNews = null }: RecentNewsSectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    dragFree: true,
    containScroll: false,
  });

  const [, setSelectedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Auto-scroll with pause on hover
  useEffect(() => {
    if (!emblaApi) return;
    
    emblaApi.on("select", onSelect);
    
    const startAutoplay = () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
      autoplayRef.current = setInterval(() => {
        if (!isHovered) {
          emblaApi.scrollNext();
        }
      }, 6000);
    };

    startAutoplay();
    
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect, isHovered]);

  const recentNews: NewsCard[] = (apiRecentNews && apiRecentNews.length > 0)
    ? apiRecentNews
    : newsItems.slice(0, 6).map((n) => ({
        id: String(n.id),
        title: n.title,
        slug: n.slug,
        excerpt: n.excerpt,
        image: n.image,
        category: n.category,
        date: n.date,
        source: n.source,
      }));

  // Duplicate slides for seamless infinite loop
  const duplicatedNews = [...recentNews, ...recentNews];

  return (
    <section className="section-padding section-dark" aria-labelledby="news-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Stay Updated
            </span>
            <h2 id="news-heading" className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Recent <span className="text-gradient-gold">News</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Get the latest news on UAE business laws, government announcements, and industry updates.
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={scrollPrev}
              className="p-3 rounded-full border border-border/50 hover:bg-primary/10 hover:border-primary transition-colors"
              aria-label="Previous news"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={scrollNext}
              className="p-3 rounded-full border border-border/50 hover:bg-primary/10 hover:border-primary transition-colors"
              aria-label="Next news"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* News Carousel */}
        <div 
          className="overflow-hidden cursor-grab active:cursor-grabbing" 
          ref={emblaRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex">
            {duplicatedNews.map((news, index) => (
              <motion.article
                key={`${news.id}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 6) * 0.1 }}
                className="flex-[0_0_320px] md:flex-[0_0_380px] pl-6 first:pl-0"
              >
                <Link href={`/news/${news.slug}`} className="block group">
                  <div className="card-premium rounded-xl overflow-hidden h-full">
                    <div className="aspect-video overflow-hidden relative">
                      {news.image ? (
                        <img
                          src={news.image}
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted" aria-hidden />
                      )}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">
                          {news.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                        <Calendar className="h-4 w-4" />
                        {news.date}
                      </div>
                      <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {news.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {news.excerpt}
                      </p>
                      <div className="flex items-center text-primary text-sm font-medium">
                        Read More
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/news">
            <Button className="btn-gold">
              View All News
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
