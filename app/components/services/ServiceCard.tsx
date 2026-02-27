import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  price?: string;
  category?: string;
  isOffer?: boolean;
}

/**
 * Service card component for listings
 * SEO-friendly with proper heading hierarchy
 */
export function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  price,
  category,
  isOffer,
}: ServiceCardProps) {
  return (
    <Link href={href} className="block h-full">
      <motion.article
        className="card-premium p-6 h-full flex flex-col group"
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3 }}
      >
        {/* Badges */}
        <div className="flex items-center gap-2 mb-4">
          {category && (
            <span className="text-xs px-2 py-1 rounded-full bg-secondary text-muted-foreground">
              {category}
            </span>
          )}
          {isOffer && (
            <span className="text-xs px-2 py-1 rounded-full bg-destructive/20 text-destructive font-medium">
              Special Offer
            </span>
          )}
        </div>

        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 flex-grow">{description}</p>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-border/50">
          {price && <span className="text-primary font-semibold text-sm">{price}</span>}
          <span className="flex items-center text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Learn More
            <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </motion.article>
    </Link>
  );
}
