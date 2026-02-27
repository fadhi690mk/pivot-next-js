import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Building, Landmark, Award } from "lucide-react";
import { cn } from "@/lib/utils";

// Client images from public/assets (add files to public/assets/clients/)
const damacLogo = "/assets/clients/damac.png";
const emaarLogo = "/assets/clients/emaar.png";
const dubaiHoldingsLogo = "/assets/clients/dubai-holdings.png";

interface ClientItem {
  id: string;
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  image?: string;
}

const defaultClients: ClientItem[] = [
  { id: "c1", title: "DAMAC Properties", icon: Building, image: damacLogo },
  { id: "c2", title: "Emaar Properties", icon: Landmark, image: emaarLogo },
  { id: "c3", title: "Dubai Holdings", icon: Building, image: dubaiHoldingsLogo },
  { id: "c4", title: "Nakheel", icon: Landmark },
  { id: "c5", title: "Majid Al Futtaim", icon: Building },
  { id: "c6", title: "Al Futtaim Group", icon: Award },
  { id: "c7", title: "Meraas", icon: Building },
  { id: "c8", title: "Dubai Properties", icon: Landmark },
];

const stats = [
  { value: "500+", label: "Companies Served" },
  { value: "1000+", label: "Visas Processed" },
  { value: "10+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

function MarqueeCard({ item }: { item: ClientItem }) {
  const Icon = item.icon;

  const cardClasses = cn(
    "flex-shrink-0 w-48 sm:w-56 md:w-64 h-32 sm:h-36 md:h-40 rounded-2xl overflow-hidden",
    "bg-white border border-gray-200 shadow-md",
    "transition-all duration-300 hover:shadow-xl hover:border-dark-blue/30"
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
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center bg-dark-blue/10">
            <Icon className="h-6 w-6 md:h-7 md:w-7 text-dark-blue" />
          </div>
        )}
        <h3 className="font-semibold text-sm md:text-base line-clamp-2 text-dark-blue">
          {item.title}
        </h3>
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
  items: ClientItem[]; 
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

interface ClientsMarqueeSectionProps {
  apiClients?: { id: string; title: string; image?: string }[] | null;
}

export function ClientsMarqueeSection({ apiClients = null }: ClientsMarqueeSectionProps) {
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const clients: ClientItem[] =
    apiClients && apiClients.length > 0
      ? apiClients.map((c) => ({ id: c.id, title: c.title, image: c.image }))
      : defaultClients;

  const midPoint = Math.ceil(clients.length / 2);
  const topRowItems = clients.slice(0, midPoint);
  const bottomRowItems = clients.slice(midPoint);

  return (
    <section className="section-padding section-light bg-white" aria-labelledby="clients-heading">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-14"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-dark-blue text-gold text-sm font-medium mb-4">
            Trusted By Leading Businesses
          </span>
          <h2 
            id="clients-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 text-dark-blue leading-tight"
          >
            Our Valued{" "}
            <span className="text-gradient-gold">Clients</span>
          </h2>
          <p className="text-base md:text-lg text-dark-blue/70">
            We are proud to partner with some of the most prestigious companies and individuals in the UAE.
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
            speed={25}
            isPaused={isPaused || !!prefersReducedMotion}
          />
          
          {bottomRowItems.length > 0 && (
            <MarqueeRow 
              items={bottomRowItems} 
              direction="right" 
              speed={20}
              isPaused={isPaused || !!prefersReducedMotion}
            />
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-10 md:mt-14 max-w-4xl mx-auto"
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              className="bg-dark-blue border-2 border-gold/30 rounded-xl p-4 md:p-5 text-center hover:border-gold/60 transition-all duration-300 shadow-lg"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-1 text-gold">
                {stat.value}
              </div>
              <div className="w-8 h-0.5 bg-gold/50 mx-auto mb-1"></div>
              <div className="text-xs sm:text-sm text-white font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
