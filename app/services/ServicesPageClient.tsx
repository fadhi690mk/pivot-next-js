"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Plane, FileText, Scale, Stamp, Languages, Code, ClipboardCheck, ArrowRight, Award } from "lucide-react";

/** Lucide icon by name (from backend). */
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
/** Fallback by slug when API does not provide icon. */
const SLUG_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "business-setup": Building2,
  "golden-visa": Award,
  visa: Plane,
  pro: FileText,
  legal: Scale,
  attestation: Stamp,
  translation: Languages,
  digital: Code,
  "external-approvals": ClipboardCheck,
};

export interface ServicesPageItem {
  slug: string;
  title: string;
  description: string;
  href: string;
  /** Lucide icon name from backend (e.g. Building2, Plane). */
  icon?: string;
  subServices?: string[];
}

export function ServicesPageClient({ items }: { items: ServicesPageItem[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((service, index) => {
        const Icon =
          ((service.icon && LUCIDE_ICON_MAP[service.icon]) || SLUG_ICON_MAP[service.slug]) ?? FileText;
        return (
          <motion.div
            key={service.href + service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Link href={service.href} passHref>
              <motion.div
                className="card-premium rounded-2xl p-8 h-full group transition-all"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/30 transition-all">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/70 mb-6">{service.description}</p>
                {service.subServices && service.subServices.length > 0 && (
                  <ul className="space-y-2 mb-6">
                    {service.subServices.map((sub) => (
                      <li key={sub} className="flex items-center gap-2 text-sm text-white/80">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex items-center text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
