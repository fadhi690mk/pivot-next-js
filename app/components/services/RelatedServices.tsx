"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RelatedService {
  id: string;
  title: string;
  description: string;
  href: string;
  price?: string;
}

interface RelatedServicesProps {
  services: RelatedService[];
  currentServiceId: string;
}

/**
 * Related services carousel/grid for service detail pages
 */
export function RelatedServices({ services, currentServiceId }: RelatedServicesProps) {
  const filteredServices = services.filter((s) => s.id !== currentServiceId).slice(0, 4);

  if (filteredServices.length === 0) return null;

  return (
    <section className="section-padding bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-display font-bold">
            Related <span className="text-gradient-gold">Services</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={service.href}>
                <div className="card-premium p-5 h-full group hover:border-primary/50 transition-colors">
                  <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {service.description}
                  </p>
                  <div className="flex items-center justify-between">
                    {service.price && (
                      <span className="text-xs text-primary font-medium">{service.price}</span>
                    )}
                    <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
