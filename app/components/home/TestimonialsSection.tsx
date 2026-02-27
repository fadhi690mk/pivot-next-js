import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { Star, ChevronLeft, ChevronRight, Quote, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

type TestimonialItem = { name: string; role: string; company: string; content: string; rating: number; image: string };

const defaultTestimonials: TestimonialItem[] = [
  { name: "Ahmed Al Rashid", role: "CEO, Tech Startup", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop", content: "Al Awamer Al Sareeah made our company formation process incredibly smooth. Their team handled everything from licensing to visa processing with exceptional professionalism.", rating: 5, company: "Freezone Company" },
  { name: "Sarah Mitchell", role: "Founder, Consulting Firm", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop", content: "Outstanding service! They guided us through every step of setting up our mainland business. The cost calculator helped us budget effectively.", rating: 5, company: "Mainland Company" },
  { name: "Mohammed Hassan", role: "Director, Trading Company", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop", content: "Professional, efficient, and reliable. They helped us with offshore company formation and bank account opening. Highly recommended for international business.", rating: 5, company: "Offshore Company" },
  { name: "Elena Rodriguez", role: "Managing Partner", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop", content: "Their PRO services saved us countless hours. The team is knowledgeable about all government procedures and keeps everything running smoothly.", rating: 5, company: "Legal Firm" },
];

const GOOGLE_REVIEW_URL = "https://share.google/Dnis6qv95RAtiCyZ6";
const RATE_US_URL = "https://g.page/r/CaGtCyT7HDOnEAE/review";

interface TestimonialsSectionProps {
  apiTestimonials?: TestimonialItem[] | null;
}

export function TestimonialsSection({ apiTestimonials = null }: TestimonialsSectionProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const testimonials = (apiTestimonials && apiTestimonials.length > 0) ? apiTestimonials : defaultTestimonials;

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    
    // Auto-play with 5 second interval
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);
    
    return () => { 
      clearInterval(interval); 
      emblaApi.off("select", onSelect); 
    };
  }, [emblaApi, onSelect]);

  return (
    <section className="section-padding section-dark" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 id="testimonials-heading" className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-white">
            What Our <span className="text-gradient-gold">Clients Say</span>
          </h2>
          
          {/* Google Rating */}
          <div className="flex flex-wrap justify-center items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-2xl font-bold text-white">4.9</span>
            <span className="text-white/70">Based on 200+ Google Reviews</span>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">
              <Button className="btn-dark-blue text-gold">
                <Star className="h-4 w-4 mr-2 fill-gold text-gold" />
                View Google Reviews
                <ExternalLink className="h-3 w-3 ml-2" />
              </Button>
            </a>
            <a href={RATE_US_URL} target="_blank" rel="noopener noreferrer">
              <Button className="btn-dark-blue text-gold">
                <Star className="h-4 w-4 mr-2 fill-gold text-gold" />
                Rate Us
                <ExternalLink className="h-3 w-3 ml-2" />
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Single Testimonial Slider */}
        <div className="overflow-hidden max-w-4xl mx-auto" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                className="flex-[0_0_100%] px-4"
              >
                <div className="card-premium p-8 md:p-12 rounded-xl text-center">
                  <Quote className="h-12 w-12 text-gold/50 mx-auto mb-6" />
                  <p className="text-lg md:text-xl leading-relaxed mb-8 text-white/90">
                    "{t.content}"
                  </p>
                  <div className="flex flex-col items-center gap-4">
                    {t.image ? (
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-gold/50"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-gold/20 border-2 border-gold/50 flex items-center justify-center text-gold font-semibold text-lg" aria-hidden>
                        {t.name.slice(0, 1)}
                      </div>
                    )}
                    <div className="text-center">
                      <h4 className="font-semibold text-lg text-white">{t.name}</h4>
                      <p className="text-sm text-white/70">{t.role}</p>
                      <p className="text-xs text-gold">{t.company}</p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button 
            onClick={scrollPrev} 
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors" 
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                onClick={() => emblaApi?.scrollTo(i)} 
                className={`h-2 rounded-full transition-all ${
                  i === selectedIndex 
                    ? "w-8 bg-gold" 
                    : "w-2 bg-white/30"
                }`} 
                aria-label={`Go to testimonial ${i + 1}`} 
              />
            ))}
          </div>
          
          <button 
            onClick={scrollNext} 
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors" 
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
