import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Building, Landmark, FileCheck, Users, Shield, Plane, Scale, Award } from "lucide-react";

const agencies = [
  { name: "Dubai Economy & Tourism", icon: Building, description: "Trade License & Business Registration" },
  { name: "GDRFA Dubai", icon: Users, description: "Immigration & Visa Services" },
  { name: "Ministry of Human Resources", icon: FileCheck, description: "Labor & Employment Services" },
  { name: "Abu Dhabi Department of Economic Development", icon: Landmark, description: "Business Licensing" },
  { name: "Federal Authority for Identity", icon: Shield, description: "Emirates ID & Citizenship" },
  { name: "Ministry of Foreign Affairs", icon: Plane, description: "Document Attestation" },
  { name: "Dubai Courts", icon: Scale, description: "Legal Documentation" },
  { name: "DMCC", icon: Award, description: "Free Zone Authority" },
  { name: "JAFZA", icon: Building, description: "Jebel Ali Free Zone" },
  { name: "RAK FTZ", icon: Landmark, description: "Ras Al Khaimah Free Zone" },
];

export function GovernmentAgenciesSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const [, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    emblaApi.on("select", onSelect);
    
    // Auto-scroll
    const interval = setInterval(() => {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext();
      } else {
        emblaApi.scrollTo(0);
      }
    }, 4000);
    
    return () => {
      clearInterval(interval);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="section-padding section-light bg-white" aria-labelledby="agencies-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-dark-blue text-gold text-sm font-medium mb-4">
            Government Approved
          </span>
          <h2 id="agencies-heading" className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-dark-blue">
            We Work Closely With All Government Agencies
          </h2>
          <p className="text-dark-blue/70 text-lg">
            Our strong relationships with UAE government authorities ensure smooth and efficient processing of all your business requirements.
          </p>
        </motion.div>

        {/* Agencies Carousel - Dark Blue Container */}
        <div className="bg-dark-blue rounded-2xl p-6 md:p-8 border border-gold/10">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {agencies.map((agency, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex-[0_0_280px] md:flex-[0_0_320px]"
                >
                  <div className="bg-dark-blue-light border-2 border-gold/30 p-6 h-full rounded-xl hover:border-gold/60 hover:bg-dark-blue transition-all duration-300 shadow-lg">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold/30 to-gold/10 border-2 border-gold/50 flex items-center justify-center flex-shrink-0 group-hover:border-gold transition-colors">
                        <agency.icon className="h-7 w-7 text-gold" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gold mb-1">{agency.name}</h3>
                        <div className="w-10 h-0.5 bg-gold/40 mb-2"></div>
                        <p className="text-sm text-white/90">{agency.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Gold divider inside dark container */}
          <div className="mt-6 pt-4 border-t border-gold/30">
            <p className="text-center text-gold/80 text-sm font-medium">
              Official partnerships with all major UAE government authorities
            </p>
          </div>
        </div>

        {/* Trust Indicators - Dark Blue Badges with Gold Accents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mt-12"
        >
          {[
            "Authorized Service Provider",
            "Licensed & Registered",
            "Fast-Track Processing",
            "Expert Government Liaisons",
          ].map((badge, index) => (
            <span key={index} className="inline-flex items-center gap-2 px-5 py-3 bg-dark-blue border-2 border-gold/40 text-white rounded-full text-sm font-semibold hover:border-gold/70 transition-colors shadow-md">
              <Shield className="h-4 w-4 text-gold" />
              <span className="text-gold">{badge}</span>
            </span>
          ))}
        </motion.div>

        {/* Section Bottom Anchor - Dark Blue Theme */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-dark-blue rounded-xl p-6 text-center border border-gold/20"
        >
          <p className="text-white font-medium mb-2">
            Streamlined government processing through our established relationships
          </p>
          <p className="text-gold text-sm">
            Fast • Efficient • Government-Compliant
          </p>
        </motion.div>
      </div>
    </section>
  );
}
