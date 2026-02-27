import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";
import { Building, Landmark, FileCheck, Users, Shield, Plane, Scale, Award } from "lucide-react";
import { cn } from "@/lib/utils";

// Client and agency images from public/assets (add files to public/assets/)
const damacLogo = "/assets/clients/damac.png";
const emaarLogo = "/assets/clients/emaar.png";
const dubaiHoldingsLogo = "/assets/clients/dubai-holdings.png";
const dubaiEconomyLogo = "/assets/agencies/dubai-economy.png";
const gdrfaLogo = "/assets/agencies/gdrfa.png";
const mohrLogo = "/assets/agencies/mohr.png";

// Types for reusable data
interface CarouselItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
  category?: string;
}

interface CarouselCategory {
  id: string;
  label: string;
  tagline: string;
  description: string;
  items: CarouselItem[];
  stats?: { value: string; label: string }[];
  badges?: string[];
}

interface SpatialCarouselSectionProps {
  categories?: CarouselCategory[];
  className?: string;
}

// Default data combining clients and government agencies with images
const defaultCategories: CarouselCategory[] = [
  {
    id: "clients",
    label: "Trusted By Leading Businesses",
    tagline: "Our Valued Clients",
    description: "We are proud to partner with some of the most prestigious companies and individuals in the UAE.",
    items: [
      { id: "c1", title: "DAMAC Properties", icon: Building, image: damacLogo },
      { id: "c2", title: "Emaar Properties", icon: Landmark, image: emaarLogo },
      { id: "c3", title: "Dubai Holdings", icon: Building, image: dubaiHoldingsLogo },
      { id: "c4", title: "Nakheel", icon: Landmark },
      { id: "c5", title: "Majid Al Futtaim", icon: Building },
      { id: "c6", title: "Al Futtaim Group", icon: Award },
      { id: "c7", title: "Meraas", icon: Building },
      { id: "c8", title: "Dubai Properties", icon: Landmark },
    ],
    stats: [
      { value: "500+", label: "Companies Served" },
      { value: "1000+", label: "Visas Processed" },
      { value: "10+", label: "Years Experience" },
      { value: "98%", label: "Client Satisfaction" },
    ],
  },
  {
    id: "agencies",
    label: "Government Approved",
    tagline: "Government Agencies",
    description: "Our strong relationships with UAE government authorities ensure smooth and efficient processing.",
    items: [
      { id: "a1", title: "Dubai Economy & Tourism", subtitle: "Trade License & Business Registration", icon: Building, image: dubaiEconomyLogo },
      { id: "a2", title: "GDRFA Dubai", subtitle: "Immigration & Visa Services", icon: Users, image: gdrfaLogo },
      { id: "a3", title: "Ministry of Human Resources", subtitle: "Labor & Employment Services", icon: FileCheck, image: mohrLogo },
      { id: "a4", title: "Abu Dhabi DED", subtitle: "Business Licensing", icon: Landmark },
      { id: "a5", title: "Federal Authority for Identity", subtitle: "Emirates ID & Citizenship", icon: Shield },
      { id: "a6", title: "Ministry of Foreign Affairs", subtitle: "Document Attestation", icon: Plane },
      { id: "a7", title: "Dubai Courts", subtitle: "Legal Documentation", icon: Scale },
      { id: "a8", title: "DMCC", subtitle: "Free Zone Authority", icon: Award },
      { id: "a9", title: "JAFZA", subtitle: "Jebel Ali Free Zone", icon: Building },
      { id: "a10", title: "RAK FTZ", subtitle: "Ras Al Khaimah Free Zone", icon: Landmark },
    ],
    badges: [
      "Authorized Service Provider",
      "Licensed & Registered",
      "Fast-Track Processing",
      "Expert Government Liaisons",
    ],
  },
];

// Marquee card component - Consistent sizing with white/blue theme
function MarqueeCard({ item, isPaused }: { item: CarouselItem; isPaused: boolean }) {
  const Icon = item.icon;

  // Fixed card dimensions for consistency
  const cardClasses = cn(
    "flex-shrink-0 w-48 sm:w-56 md:w-64 h-32 sm:h-36 md:h-40 rounded-2xl overflow-hidden",
    "bg-white border border-gray-200 shadow-md",
    "transition-all duration-300 hover:shadow-xl hover:border-dark-blue/30"
  );

  // If image is provided, show image with proper scaling
  if (item.image) {
    return (
      <div className={cardClasses}>
        <div className="w-full h-full flex items-center justify-center p-4 bg-white">
          <img 
            src={item.image} 
            alt={item.title}
            className="max-w-full max-h-full object-contain"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  // Fallback: icon + title/subtitle layout - same fixed height
  return (
    <div className={cardClasses}>
      <div className="w-full h-full flex flex-col items-center justify-center text-center gap-2 p-4">
        {Icon && (
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center bg-dark-blue/10">
            <Icon className="h-6 w-6 md:h-7 md:w-7 text-dark-blue" />
          </div>
        )}
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="font-semibold text-sm md:text-base mb-1 line-clamp-2 text-dark-blue">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="text-xs md:text-sm line-clamp-2 text-dark-blue/60">
              {item.subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// Continuous marquee row
function MarqueeRow({ 
  items, 
  direction = "left", 
  speed = 30,
  isPaused = false 
}: { 
  items: CarouselItem[]; 
  direction?: "left" | "right"; 
  speed?: number;
  isPaused?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  
  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items, ...items];
  
  // Calculate animation duration based on item count and speed
  const duration = items.length * (100 / speed);
  
  return (
    <div 
      className="overflow-hidden w-full"
      style={{ maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)" }}
    >
      <motion.div
        className="flex gap-4 md:gap-6"
        animate={{
          x: direction === "left" 
            ? ["0%", "-33.33%"] 
            : ["-33.33%", "0%"]
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: prefersReducedMotion ? 0 : duration,
            ease: "linear",
          }
        }}
        style={{
          willChange: "transform",
          animationPlayState: isPaused ? "paused" : "running"
        }}
      >
        {duplicatedItems.map((item, index) => (
          <MarqueeCard key={`${item.id}-${index}`} item={item} isPaused={isPaused} />
        ))}
      </motion.div>
    </div>
  );
}

// Text animation variants for Y-axis masking
const textVariants = {
  enter: {
    y: 40,
    opacity: 0,
  },
  center: {
    y: 0,
    opacity: 1,
  },
  exit: {
    y: -40,
    opacity: 0,
  },
};

export function SpatialCarouselSection({
  categories = defaultCategories,
  className,
}: SpatialCarouselSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-linked state using Framer Motion useScroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth scroll-based category index (0 to 1 mapped to category index)
  const categoryProgress = useTransform(scrollYProgress, [0, 1], [0, categories.length - 1]);
  
  // Current active category based on scroll
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    const unsubscribe = categoryProgress.on("change", (latest) => {
      const newCategory = Math.round(latest);
      if (newCategory !== activeCategory && newCategory >= 0 && newCategory < categories.length) {
        setActiveCategory(newCategory);
      }
    });
    return unsubscribe;
  }, [categoryProgress, activeCategory, categories.length]);

  const currentCategory = categories[activeCategory];
  const items = currentCategory?.items || [];

  // Split items into two rows for visual balance
  const midPoint = Math.ceil(items.length / 2);
  const topRowItems = items.slice(0, midPoint);
  const bottomRowItems = items.slice(midPoint);

  // Pause marquee on hover (desktop only)
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  return (
    <div 
      ref={containerRef}
      className={cn("h-[200vh] relative section-light", className)}
    >
      {/* Sticky Container - using 100svh for mobile browser compatibility */}
      <div className="sticky top-0 h-[100svh] bg-white overflow-hidden flex flex-col justify-center">
        <div className="container mx-auto px-4">
          {/* Top Text Area - Scroll-synced Y-Axis Animation */}
          <div className="text-center max-w-3xl mx-auto mb-6 md:mb-10 overflow-hidden py-4 md:py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}-header`}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ 
                  duration: prefersReducedMotion ? 0 : 0.4, 
                  ease: [0.25, 0.46, 0.45, 0.94] 
                }}
                className="flex flex-col justify-center"
              >
                <h2 
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-3 md:mb-4 text-dark-blue leading-tight"
                >
                  Trusted by Leading{" "}
                  <span className="text-gradient-gold">Businesses & Investors</span>
                </h2>
                <p className="text-base md:text-lg text-dark-blue/70 px-4">
                  {currentCategory.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Marquee Cards Section */}
          <div 
            className="relative py-4 md:py-6 space-y-4 md:space-y-6"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`marquee-${activeCategory}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ 
                  duration: prefersReducedMotion ? 0 : 0.5, 
                  ease: [0.25, 0.46, 0.45, 0.94] 
                }}
                className="space-y-4 md:space-y-6"
              >
                {/* Top Row - moves left */}
                <MarqueeRow 
                  items={topRowItems} 
                  direction="left" 
                  speed={25}
                  isPaused={isPaused || !!prefersReducedMotion}
                />
                
                {/* Bottom Row - moves right */}
                {bottomRowItems.length > 0 && (
                  <MarqueeRow 
                    items={bottomRowItems} 
                    direction="right" 
                    speed={20}
                    isPaused={isPaused || !!prefersReducedMotion}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Category Indicators */}
            <div className="flex justify-center gap-2 mt-6 md:mt-8">
              {categories.map((cat, index) => (
                <motion.div
                  key={cat.id}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    index === activeCategory
                      ? "w-8 bg-dark-blue"
                      : "w-2 bg-dark-blue/30"
                  )}
                  initial={false}
                  animate={{
                    scale: index === activeCategory ? 1 : 0.9,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom Content - Stats or Badges - Scroll-synced Animation */}
          <div className="overflow-hidden mt-4 md:mt-6 py-4 md:py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}-bottom`}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ 
                  duration: prefersReducedMotion ? 0 : 0.4, 
                  ease: [0.25, 0.46, 0.45, 0.94],
                  delay: 0.1 
                }}
                className="flex items-center justify-center"
              >
                {currentCategory.stats && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 w-full max-w-4xl mx-auto">
                    {currentCategory.stats.map((stat, index) => (
                      <motion.div 
                        key={index} 
                        className="bg-dark-blue border-2 border-gold/30 rounded-xl p-4 text-center hover:border-gold/60 transition-all duration-300 shadow-lg"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          delay: prefersReducedMotion ? 0 : index * 0.08,
                          duration: 0.3
                        }}
                      >
                        <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-1 text-gold">
                          {stat.value}
                        </div>
                        <div className="w-8 h-0.5 bg-gold/50 mx-auto mb-1"></div>
                        <div className="text-xs sm:text-sm text-white font-medium">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {currentCategory.badges && (
                  <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-2 md:gap-3 px-4">
                    {currentCategory.badges.map((badge, index) => (
                      <motion.span 
                        key={index}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ 
                          delay: prefersReducedMotion ? 0 : index * 0.08,
                          duration: 0.3
                        }}
                        className="inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-3 rounded-full text-xs md:text-sm font-semibold bg-dark-blue border-2 border-gold/40 hover:border-gold/70 transition-colors shadow-md"
                      >
                        <Shield className="h-3 w-3 md:h-4 md:w-4 text-gold" />
                        <span className="text-gold">{badge}</span>
                      </motion.span>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

// Export default categories for reuse
export { defaultCategories };
export type { CarouselCategory, CarouselItem, SpatialCarouselSectionProps };
