import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Building, Landmark, FileCheck, Users, Shield, Plane, Scale, Award } from "lucide-react";
import { cn } from "@/lib/utils";

// Agency images from public/assets (add files to public/assets/agencies/)
const dubaiEconomyLogo = "/assets/agencies/dubai-economy.png";
const gdrfaLogo = "/assets/agencies/gdrfa.png";
const mohrLogo = "/assets/agencies/mohr.png";

interface AgencyItem {
  id: string;
  title: string;
  subtitle?: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
}

const defaultAgencies: AgencyItem[] = [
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
];

const badges = [
  "Authorized Service Provider",
  "Licensed & Registered",
  "Fast-Track Processing",
  "Expert Government Liaisons",
];

function MarqueeCard({ item }: { item: AgencyItem }) {
  const Icon = item.icon;

  const cardClasses = cn(
    "flex-shrink-0 w-48 sm:w-56 md:w-64 h-32 sm:h-36 md:h-40 rounded-2xl overflow-hidden",
    "bg-dark-blue-light border border-gold/20 shadow-md",
    "transition-all duration-300 hover:shadow-xl hover:border-gold/50"
  );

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

  return (
    <div className={cardClasses}>
      <div className="w-full h-full flex flex-col items-center justify-center text-center gap-2 p-4">
        {Icon && (
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center bg-gold/20">
            <Icon className="h-6 w-6 md:h-7 md:w-7 text-gold" />
          </div>
        )}
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="font-semibold text-sm md:text-base mb-1 line-clamp-2 text-white">
            {item.title}
          </h3>
          {item.subtitle && (
            <p className="text-xs md:text-sm line-clamp-2 text-white/60">
              {item.subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ 
  items, 
  direction = "left", 
  speed = 30,
  isPaused = false 
}: { 
  items: AgencyItem[]; 
  direction?: "left" | "right"; 
  speed?: number;
  isPaused?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const duplicatedItems = [...items, ...items, ...items];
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
          <MarqueeCard key={`${item.id}-${index}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

interface AgenciesMarqueeSectionProps {
  apiAgencies?: { id: string; title: string; subtitle?: string; image?: string }[] | null;
}

export function AgenciesMarqueeSection({ apiAgencies = null }: AgenciesMarqueeSectionProps) {
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const agencies: AgencyItem[] =
    apiAgencies && apiAgencies.length > 0
      ? apiAgencies.map((a) => ({ id: a.id, title: a.title, subtitle: a.subtitle, image: a.image }))
      : defaultAgencies;

  const midPoint = Math.ceil(agencies.length / 2);
  const topRowItems = agencies.slice(0, midPoint);
  const bottomRowItems = agencies.slice(midPoint);

  return (
    <section className="section-padding section-dark bg-dark-blue" aria-labelledby="agencies-heading">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-14"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-gold/10 border border-gold/30 text-gold text-sm font-medium mb-4">
            Government Approved
          </span>
          <h2 
            id="agencies-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 text-white leading-tight"
          >
            Government{" "}
            <span className="text-gradient-gold">Agencies</span>
          </h2>
          <p className="text-base md:text-lg text-white/70">
            Our strong relationships with UAE government authorities ensure smooth and efficient processing.
          </p>
        </motion.div>

        {/* Marquee Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative py-4 md:py-6 space-y-4 md:space-y-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <MarqueeRow 
            items={topRowItems} 
            direction="left" 
            speed={22}
            isPaused={isPaused || !!prefersReducedMotion}
          />
          
          {bottomRowItems.length > 0 && (
            <MarqueeRow 
              items={bottomRowItems} 
              direction="right" 
              speed={18}
              isPaused={isPaused || !!prefersReducedMotion}
            />
          )}
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 md:gap-4 mt-10 md:mt-14"
        >
          {badges.map((badge, index) => (
            <motion.span 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-dark-blue-light border-2 border-gold/40 hover:border-gold/70 transition-colors shadow-md"
            >
              <Shield className="h-4 w-4 text-gold" />
              <span className="text-gold">{badge}</span>
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
