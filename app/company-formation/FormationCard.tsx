"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import * as Icons from "lucide-react";
import type { FormationDetail } from "@/data/companyFormationData";

interface Props {
  formation: FormationDetail;
  index?: number;
}
export interface ServicesPageItem {
    slug: string;
    title: string;
    description: string;
    href: string;
    /** Lucide icon name from backend (e.g. Building2, Plane). */
    icon?: string;
    subServices?: string[];
  }
export function FormationCard({ formation, index = 0 }: Props) {
  const [Icon, setIcon] = useState<React.ElementType | null>(null);

  useEffect(() => {
    const iconName = formation.icon || "Building2";
    const IconComponent = Icons[iconName as keyof typeof Icons] as React.ElementType;
    setIcon(() => IconComponent);
  }, [formation.icon]);

  return (
    <motion.div
      key={formation.slug}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      className="card-premium overflow-hidden border-primary/20"
    >
      <div className="grid lg:grid-cols-3 gap-0">
        
        {/* Main Info */}
        <div className="p-8 bg-linear-to-br from-primary/20 to-primary/5">
          <div className="w-14 h-14 rounded-xl bg-background/50 flex items-center justify-center mb-6">
            {Icon && <Icon className="h-7 w-7 text-primary" />}
          </div>

          <h3 className="text-2xl font-bold mb-3">{formation.title}</h3>
          <p className="text-muted-foreground mb-6">{formation.description}</p>

          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Starting from</span>
              <span className="text-xl font-bold text-primary">{formation.priceFrom}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Timeline</span>
              <span className="font-medium">{formation.timeline}</span>
            </div>
          </div>

          <Link href={`/company-formation/${formation.slug}`}>
            <button className="btn-gold w-full flex items-center justify-center gap-2">
              Learn More
              <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </div>

        {/* Benefits */}
        <div className="p-8 border-r border-border/30 bg-background/50">
          <h4 className="font-bold mb-4 text-lg">Benefits</h4>
          <ul className="space-y-3">
            {formation.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="h-3 w-3 text-primary" />
                </div>
                <span className="text-sm">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Requirements */}
        <div className="p-8 bg-background/30">
          <h4 className="font-bold mb-4 text-lg">Requirements</h4>
          <ul className="space-y-3 mb-6">
            {formation.requirements.map((req) => (
              <li key={req} className="flex items-center gap-3 text-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                {req}
              </li>
            ))}
          </ul>

          <a
            href="https://wa.me/971586323869?text=Hello%2C%20I%20would%20like%20a%20quote%20for%20company%20formation%20in%20UAE."
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="w-full px-4 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-colors text-sm">
              Get Quote on WhatsApp
            </button>
          </a>
        </div>
      </div>
    </motion.div>
  );
}