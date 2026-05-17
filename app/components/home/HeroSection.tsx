import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Calculator, MessageCircle, CheckCircle, Shield, Clock, Award, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CONTACT, whatsappLink } from "@/lib/siteConfig";

// Hero images from public/assets (add files to public/assets/hero/) – fallback when API has no slides
const heroImage1 = "/assets/hero/1.png";
const heroImage2 = "/assets/hero/2.png";
const businessProfessionals = "/assets/hero/business-professionals.jpg";
const dubaiSkyline = "/assets/hero/dubai-skyline.jpg";

export type HeroSlideData = {
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  description: string;
  image: string;
  keyServices?: string[];
  stats: { value: string; label: string }[];
};

const defaultHeroSlides: HeroSlideData[] = [
  {
    badge: "Premium Business Class",
    title: "Experience Business Class,",
    highlight: "Redefined",
    subtitle: "",
    description:
      "Pivot Travels delivers seamless, luxurious journeys for corporate and elite travelers in Riyadh and beyond. Discover the next level of premium travel.",
    image: "/assets/hero/hero-bg.webp",
    keyServices: [
      "Premium business class flight bookings",
      "Corporate travel management",
      "Executive lounge access",
      "VIP airport transfers",
      "Luxury hotel accommodations",
    ],
    stats: [
      { value: "500+", label: "Corporate Clients" },
      { value: "5000+", label: "Bookings" },
      { value: "24/7", label: "Support" },
    ],
  },
  {
    badge: "Corporate Travel",
    title: "Your Trusted Partner for",
    highlight: "Executive Travel",
    subtitle: "in Saudi Arabia",
    description:
      "White-glove service tailored for high-value clients and corporate travelers. We specialize in premium business class travel across the Kingdom and worldwide.",
    image: businessProfessionals,
    stats: [
      { value: "50+", label: "Destinations" },
      { value: "500+", label: "Satisfied Clients" },
      { value: "24/7", label: "Concierge" },
    ],
  },
  {
    badge: "VIP Transportation",
    title: "Luxury Fleet &",
    highlight: "VIP Transfers",
    subtitle: "",
    description:
      "Premium Mercedes-Benz and BMW fleet with professional chauffeurs for airport transfers, corporate events, and special occasions throughout Saudi Arabia.",
    image: heroImage1,
    keyServices: [
      "King Khalid International Airport transfers",
      "Meet and greet service",
      "Corporate transportation",
      "Special event convoy service",
    ],
    stats: [
      { value: "24/7", label: "Availability" },
      { value: "Premium", label: "Vehicle Fleet" },
      { value: "100%", label: "Professional" },
    ],
  },
  {
    badge: "Holiday & Leisure",
    title: "Memorable",
    highlight: "Travel Experiences",
    subtitle: "Worldwide",
    description:
      "From holiday packages to group travel arrangements, visa processing, and travel insurance—we handle every detail of your journey.",
    image: dubaiSkyline,
    stats: [
      { value: "Global", label: "Destinations" },
      { value: "Custom", label: "Itineraries" },
      { value: "Expert", label: "Consultants" },
    ],
  },
];

const trustBadges = [
  { icon: Shield, text: "Business Class Expertise" },
  { icon: Clock, text: "Premium Service" },
  { icon: Award, text: "Local Saudi Expertise" },
];

interface HeroSectionProps {
  /** Slides from API (published hero). When provided and non-empty, used instead of default slides. */
  slides?: HeroSlideData[] | null;
}

export function HeroSection({ slides: apiSlides }: HeroSectionProps = {}) {
  const heroSlides = apiSlides && apiSlides.length > 0 ? apiSlides : defaultHeroSlides;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setIsAutoPlaying(false);
  };

  const slide = heroSlides[currentSlide];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" style={{ background: 'linear-gradient(to right, hsl(215 60% 12%) 0%, hsl(215 60% 12% / 0.85) 35%, hsl(215 60% 12% / 0.4) 55%, transparent 65%)' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-background/30" />
          </motion.div>
        </AnimatePresence>
        
        {/* Animated Particles */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, hsl(43, 80%, 55%) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 pt-40 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              {trustBadges.map((badge, index) => (
                <motion.span
                  key={badge.text}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="trust-badge"
                >
                  <badge.icon className="h-4 w-4" />
                  {badge.text}
                </motion.span>
              ))}
            </motion.div>

            {/* Dynamic Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5 }}
              >
                {/* Badge */}
                <motion.span
                  className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  ⭐ {slide.badge}
                </motion.span>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
                  {slide.title}{" "}
                  <span className="text-gradient-gold">{slide.highlight}</span>{" "}
                  {slide.subtitle}
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
                  {slide.description}
                </p>

                {/* Key Benefits or Key Services */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
                  {slide.keyServices ? (
                    slide.keyServices.map((service) => (
                      <div key={service} className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm text-foreground/90">{service}</span>
                      </div>
                    ))
                  ) : (
                    [
                      "Priority check-in and boarding",
                      "Executive lounge access",
                      "VIP airport transfers",
                      "Personalized concierge service",
                    ].map((benefit) => (
                      <div key={benefit} className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-sm text-foreground/90">{benefit}</span>
                      </div>
                    ))
                  )}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact">
                    <Button className="btn-gold text-base">
                      <Calculator className="h-5 w-5 mr-2" />
                      Get a Free Quote
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                  </Link>
                  <a href={whatsappLink("Hello, I would like a free consultation for premium travel services.")} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="rounded-xl border-primary/50 text-primary hover:bg-primary/10 px-6 py-4">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Free Consultation
                    </Button>
                  </a>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-border/30">
                  {slide.stats.map((stat, index) => (
                    <motion.div 
                      key={stat.label} 
                      className="text-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <div className="text-2xl md:text-3xl font-display font-bold text-primary">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  {slide.image ? (
                    <img
                      src={slide.image}
                      alt={slide.highlight}
                      className="w-full h-[500px] object-cover"
                    />
                  ) : (
                    <div className="w-full h-[500px] bg-muted/50 flex items-center justify-center text-muted-foreground" aria-hidden />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
                <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prevSlide}
                className="p-3 rounded-full border border-border/50 hover:bg-primary/10 hover:border-primary transition-all group"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-5 w-5 group-hover:text-primary transition-colors" />
              </button>
              
              {/* Dots */}
              <div className="flex gap-2">
                {heroSlides.map((_: HeroSlideData, index: number) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentSlide(index);
                      setIsAutoPlaying(false);
                    }}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      index === currentSlide 
                        ? "w-10 bg-primary" 
                        : "w-2 bg-border hover:bg-primary/50"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-3 rounded-full border border-border/50 hover:bg-primary/10 hover:border-primary transition-all group"
                aria-label="Next slide"
              >
                <ChevronRight className="h-5 w-5 group-hover:text-primary transition-colors" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-border/30 rounded-full mt-4 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 6, ease: "linear" }}
                key={currentSlide}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 lg:hidden z-20">
        {heroSlides.map((_: HeroSlideData, index: number) => (
          <button
            key={index}
            onClick={() => {
              setCurrentSlide(index);
              setIsAutoPlaying(false);
            }}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentSlide 
                ? "w-8 bg-primary" 
                : "w-2 bg-foreground/30"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
