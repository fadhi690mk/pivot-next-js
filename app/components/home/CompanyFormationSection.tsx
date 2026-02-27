import { motion } from "framer-motion";
import Link from "next/link";
import { Building, Globe2, Anchor, Check, ArrowRight } from "lucide-react";

const formations = [
  {
    icon: Building,
    title: "Mainland",
    description: "Trade freely across UAE with direct government licenses",
    benefits: [
      "Trade with any business in UAE",
      "No restrictions on activities",
      "Flexible visa allocation",
      "Government contracts eligible",
    ],
    href: "/company-formation/mainland",
    highlight: "Most Popular",
    color: "primary",
  },
  {
    icon: Globe2,
    title: "Freezone",
    description: "100% ownership with tax benefits and simplified setup",
    benefits: [
      "100% foreign ownership",
      "Tax exemptions",
      "Full profit repatriation",
      "Quick setup process",
    ],
    href: "/company-formation/freezone",
    highlight: "Best Value",
    color: "emerald",
  },
  {
    icon: Anchor,
    title: "Offshore",
    description: "International business operations and asset protection",
    benefits: [
      "International invoicing",
      "Asset protection",
      "No physical presence required",
      "Bank account opening",
    ],
    href: "/company-formation/offshore",
    highlight: "For Global Trade",
    color: "blue",
  },
];

export function CompanyFormationSection() {
  return (
    <section className="section-padding section-dark" aria-labelledby="formation-heading">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Company Formation
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Choose Your <span className="text-gradient-gold">Business Structure</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Whether you're looking for local trade freedom, tax benefits, or international operations, we have the right solution for you.
          </p>
        </motion.div>

        {/* Formation Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {formations.map((formation, index) => (
            <motion.div
              key={formation.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <Link href={formation.href}>
                <motion.div
                  className="relative card-premium p-8 h-full flex flex-col overflow-visible"
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Highlight Badge */}
                  <div className="absolute -top-3 right-6" style={{ zIndex: 20 }}>
                    <span className="inline-block px-4 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-full shadow-lg">
                      {formation.highlight}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center">
                      <formation.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{formation.title}</h3>
                      <p className="text-sm text-muted-foreground">Company</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6">{formation.description}</p>

                  {/* Benefits */}
                  <ul className="space-y-3 mb-8 flex-grow">
                    {formation.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className="flex items-center justify-between pt-6 border-t border-border/50">
                    <span className="text-primary font-medium">Learn More</span>
                    <ArrowRight className="h-5 w-5 text-primary" />
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Compare CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground mb-4">Not sure which one is right for you?</p>
          <Link href="/calculator">
            <button className="btn-gold rounded-xl inline-flex items-center">
              Compare & Calculate Cost
              <ArrowRight className="h-5 w-5 ml-2" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
