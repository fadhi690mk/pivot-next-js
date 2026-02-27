import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowRight, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { blogPosts } from "@/data/blogData";
import { Button } from "@/components/ui/button";

type BlogCard = { id: string; title: string; slug: string; excerpt: string; image: string; category: string; date: string; readTime: string; author_name: string; tags: string[] };

interface RecentBlogsSectionProps {
  apiRecentBlogs?: BlogCard[] | null;
}

export function RecentBlogsSection({ apiRecentBlogs = null }: RecentBlogsSectionProps) {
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
      }, 5000);
    };

    startAutoplay();
    
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect, isHovered]);

  const recentBlogs: BlogCard[] = (apiRecentBlogs && apiRecentBlogs.length > 0)
    ? apiRecentBlogs
    : blogPosts.slice(0, 6).map((p) => ({
        id: String(p.id),
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        image: p.image,
        category: p.category,
        date: p.date,
        readTime: p.readTime ?? "—",
        author_name: (p as { author?: { name?: string } }).author?.name ?? "",
        tags: p.tags ?? [],
      }));

  // Duplicate slides for seamless infinite loop
  const duplicatedBlogs = [...recentBlogs, ...recentBlogs];

  return (
    <section className="section-padding section-light" aria-labelledby="blogs-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-2 rounded-full bg-dark-blue/10 text-dark-blue text-sm font-medium mb-4">
              Latest Insights
            </span>
            <h2 id="blogs-heading" className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 text-dark-blue">
              Recent <span className="text-gradient-gold">Blog Posts</span>
            </h2>
            <p className="text-dark-blue/70 text-lg">
              Stay informed with the latest updates on UAE business regulations, visa policies, and company formation tips.
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={scrollPrev}
              className="p-3 rounded-full border border-dark-blue/20 hover:bg-dark-blue hover:text-white transition-colors"
              aria-label="Previous blog"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={scrollNext}
              className="p-3 rounded-full border border-dark-blue/20 hover:bg-dark-blue hover:text-white transition-colors"
              aria-label="Next blog"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Blogs Carousel */}
        <div 
          className="overflow-hidden cursor-grab active:cursor-grabbing" 
          ref={emblaRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex">
            {duplicatedBlogs.map((blog, index) => (
              <motion.article
                key={`${blog.id}-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 6) * 0.1 }}
                className="flex-[0_0_320px] md:flex-[0_0_380px] pl-6 first:pl-0"
              >
                <Link href={`/blog/${blog.slug}`} className="block group">
                  <div className="card-premium rounded-xl overflow-hidden h-full border-0">
                    <div className="aspect-video overflow-hidden">
                      {blog.image ? (
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground" aria-hidden />
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                          {blog.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {blog.readTime}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {blog.excerpt}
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
          <Link href="/blog">
            <Button className="btn-dark-blue text-gold">
              View All Articles
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
