import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Plane, Award, FileText, Scale, Stamp, Languages, ClipboardCheck, Code, ArrowRight } from "lucide-react";

type ServiceCard = {
  /** Lucide icon name from API (e.g. Building2, Plane). Resolved to component in render. */
  icon: string;
  title: string;
  description: string;
  href: string;
  color: string;
  featured?: boolean;
  subServices?: string[];
};

/** Allowed Lucide icon names for service cards (safe lookup from backend). */
const LUCIDE_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Plane,
  Award,
  FileText,
  Scale,
  Stamp,
  Languages,
  ClipboardCheck,
  Code,
};
const DEFAULT_ICON = FileText;

/** Fallback icon name by slug when API does not provide icon. */
const SLUG_ICON_FALLBACK: Record<string, string> = {
  "business-setup": "Building2",
  "golden-visa": "Award",
  visa: "Plane",
  pro: "FileText",
  legal: "Scale",
  attestation: "Stamp",
  translation: "Languages",
  "external-approvals": "ClipboardCheck",
  digital: "Code",
};

const SLUG_COLOR_MAP: Record<string, string> = {
  "business-setup": "from-primary/20 to-primary/5",
  "golden-visa": "from-amber-500/20 to-amber-500/5",
  visa: "from-blue-500/20 to-blue-500/5",
  pro: "from-emerald-500/20 to-emerald-500/5",
  legal: "from-purple-500/20 to-purple-500/5",
  attestation: "from-orange-500/20 to-orange-500/5",
  translation: "from-pink-500/20 to-pink-500/5",
  "external-approvals": "from-cyan-500/20 to-cyan-500/5",
  digital: "from-primary/20 to-primary/5",
};

/** Fallback when API returns no services; uses same icon names as backend. */
const defaultServices: ServiceCard[] = [
  { icon: "Plane", title: "Premium Business Class Flights", description: "Exclusive access to business class seats with priority booking, lounge access, and premium in-flight service.", href: "/services", color: "from-primary/20 to-primary/5", featured: true, subServices: ["Priority check-in", "Executive lounges", "Lie-flat seats", "Dedicated cabin crew"] },
  { icon: "Building2", title: "Corporate Travel Management", description: "Comprehensive travel solutions for businesses with dedicated account management and corporate rates.", href: "/services", color: "from-blue-500/20 to-blue-500/5", subServices: ["Account management", "Corporate rates", "Policy compliance", "Emergency support"] },
  { icon: "Award", title: "VIP Airport Transfers", description: "Luxury Mercedes-Benz and BMW fleet with professional chauffeurs for airport and corporate transfers.", href: "/services", color: "from-amber-500/20 to-amber-500/5", subServices: ["Airport transfers", "Meet and greet", "Flight tracking", "Event transport"] },
  { icon: "FileText", title: "Luxury Hotel Bookings", description: "Premium accommodations at world-class hotels with exclusive rates and concierge services.", href: "/services", color: "from-emerald-500/20 to-emerald-500/5", subServices: ["5-star partnerships", "Suite upgrades", "Late check-out", "Concierge"] },
  { icon: "Scale", title: "Personalized Concierge", description: "Dedicated travel consultants for special requests, events, and custom itinerary planning.", href: "/services", color: "from-purple-500/20 to-purple-500/5", subServices: ["Event planning", "Restaurant bookings", "Entertainment", "Custom itineraries"] },
  { icon: "Stamp", title: "Holiday & Leisure Packages", description: "Carefully crafted vacation packages for families and individuals across global destinations.", href: "/services", color: "from-orange-500/20 to-orange-500/5", subServices: ["All-inclusive packages", "Family travel", "Group arrangements", "Seasonal deals"] },
  { icon: "Languages", title: "Visa Processing Assistance", description: "Complete visa application support and document processing for international destinations.", href: "/services", color: "from-pink-500/20 to-pink-500/5", subServices: ["Visa applications", "Document support", "Travel insurance", "Group visas"] },
];

function buildCardsFromApi(apiServices: { slug: string; title: string; description: string; href: string; icon?: string; subServices?: string[] }[]): ServiceCard[] {
  return apiServices.map((s) => ({
    icon: (s.icon && s.icon.trim()) ? s.icon.trim() : (SLUG_ICON_FALLBACK[s.slug] ?? "FileText"),
    title: s.title,
    description: s.description || "Learn more about this service.",
    href: s.href,
    color: SLUG_COLOR_MAP[s.slug] ?? "from-primary/20 to-primary/5",
    featured: s.slug === "golden-visa",
    subServices: Array.isArray(s.subServices) && s.subServices.length > 0 ? s.subServices.slice(0, 4) : undefined,
  }));
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

interface ServicesSectionProps {
  /** From API (GET /api/cms/services/). When provided, first 6 are used with sub-services and icon from backend. */
  apiServices?: { slug: string; title: string; description: string; href: string; icon?: string; subServices?: string[] }[] | null;
}

const HOME_SERVICES_LIMIT = 6;

export function ServicesSection({ apiServices }: ServicesSectionProps = {}) {
  const raw = apiServices && apiServices.length > 0 ? buildCardsFromApi(apiServices) : defaultServices;
  const services = raw.slice(0, HOME_SERVICES_LIMIT);
  return (
    <section className="section-padding section-light relative overflow-hidden" aria-labelledby="services-heading">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-primary/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-primary/5 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full bg-dark-blue/10 text-dark-blue text-sm font-medium mb-4"
          >
            Our Services
          </motion.span>
          <h2 id="services-heading" className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 text-dark-blue">
            Our Premium <span className="text-gradient-gold">Travel Services</span>
          </h2>
          <p className="text-dark-blue/70 text-lg">
            From business class flights to luxury ground transportation, we handle every detail of your travel experience in Saudi Arabia and beyond.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const IconComponent = LUCIDE_ICON_MAP[service.icon] ?? DEFAULT_ICON;
            return (
            <motion.div key={service.href + service.title} variants={itemVariants}>
              <Link href={service.href}>
                <motion.div
                  className="card-premium group p-8 h-full"
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Icon (from backend or fallback) */}
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-7 w-7 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {service.subServices && service.subServices.length > 0 && (
                    <ul className="space-y-2 mb-4">
                      {service.subServices.map((sub) => (
                        <li key={sub} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {sub}
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Link */}
                  <div className="flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/services">
            <button className="btn-dark-blue rounded-xl inline-flex items-center">
              <span className="text-gold">View All Services</span>
              <ArrowRight className="h-5 w-5 ml-2 text-gold" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
