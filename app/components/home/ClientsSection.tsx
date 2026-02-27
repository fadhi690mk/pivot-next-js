import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";

const clients = [
  { name: "DAMAC Properties", logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=100&fit=crop" },
  { name: "Emaar Properties", logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=100&fit=crop" },
  { name: "Dubai Holdings", logo: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=200&h=100&fit=crop" },
  { name: "Nakheel", logo: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=200&h=100&fit=crop" },
  { name: "Majid Al Futtaim", logo: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=200&h=100&fit=crop" },
  { name: "Al Futtaim Group", logo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&h=100&fit=crop" },
  { name: "Meraas", logo: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=100&fit=crop" },
  { name: "Dubai Properties", logo: "https://images.unsplash.com/photo-1606857521015-7f9fcf423571?w=200&h=100&fit=crop" },
];

export function ClientsSection() {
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
    }, 3000);
    
    return () => {
      clearInterval(interval);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="section-padding section-light bg-white" aria-labelledby="clients-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-dark-blue text-gold text-sm font-medium mb-4">
            Trusted By Leading Businesses
          </span>
          <h2 id="clients-heading" className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-dark-blue">
            Our Valued Clients
          </h2>
          <p className="text-dark-blue/70 text-lg">
            We are proud to partner with some of the most prestigious companies and individuals in the UAE.
          </p>
        </motion.div>

        {/* Clients Carousel - Dark Blue Container */}
        <div className="bg-dark-blue rounded-2xl p-6 md:p-8 border border-gold/10">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {clients.map((client, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex-[0_0_180px] md:flex-[0_0_220px]"
                >
                  <div className="bg-dark-blue-light border-2 border-gold/30 p-5 h-32 flex items-center justify-center rounded-xl hover:border-gold/60 hover:bg-dark-blue transition-all duration-300 group shadow-lg">
                    <div className="text-center">
                      <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 border-2 border-gold/50 flex items-center justify-center group-hover:scale-110 group-hover:border-gold transition-all duration-300">
                        <span className="text-xl font-display font-bold text-gold">
                          {client.name.charAt(0)}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-gold line-clamp-1">{client.name}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Gold divider inside dark container */}
          <div className="mt-6 pt-4 border-t border-gold/30">
            <p className="text-center text-gold/80 text-sm font-medium">
              Trusted by 500+ businesses across the UAE
            </p>
          </div>
        </div>

        {/* Stats - Dark Blue Cards with Gold Accents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-12"
        >
          {[
            { value: "500+", label: "Companies Served" },
            { value: "1000+", label: "Visas Processed" },
            { value: "10+", label: "Years Experience" },
            { value: "98%", label: "Client Satisfaction" },
          ].map((stat, index) => (
            <div key={index} className="bg-dark-blue border-2 border-gold/30 rounded-xl p-6 text-center hover:border-gold/60 transition-all duration-300 shadow-lg">
              <div className="text-3xl md:text-4xl font-display font-bold text-gold mb-2">
                {stat.value}
              </div>
              <div className="w-8 h-0.5 bg-gold/50 mx-auto mb-2"></div>
              <div className="text-sm font-medium text-white">{stat.label}</div>
            </div>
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
            Join the ranks of successful businesses we've helped establish in the UAE
          </p>
          <p className="text-gold text-sm">
            Professional • Reliable • Trusted Since 2013
          </p>
        </motion.div>
      </div>
    </section>
  );
}
