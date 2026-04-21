"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight, Check, FileText, Clock, DollarSign,
  MessageCircle, Phone, Calendar,
  CheckCircle, Star,
  Plane, Building2, Scale, Stamp, Languages, Code, ClipboardCheck
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { StickyServiceCTA, DEFAULT_PHONE, toWhatsAppNumber } from "./StickyServiceCTA";
import { TeamLeadCard } from "./TeamLeadCard";
import { RelatedServices } from "./RelatedServices";
import { ServiceData, getRelatedServices } from "@/data/servicesData";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  Plane,
  Building2,
  FileText,
  Scale,
  Stamp,
  Languages,
  Code,
  ClipboardCheck,
};

/** Service data as received from server (no icon component, has iconKey) */
type ServiceDataFromServer = Omit<ServiceData, "icon"> & { iconKey: string };

interface RelatedServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
  price?: string;
}

interface ServiceDetailPageProps {
  service_type: string; // e.g. "formation", "visa", used for analytics or conditional UI if needed
  service: ServiceDataFromServer;
  /** When provided (e.g. from API), used instead of getRelatedServices(service.slug) */
  relatedServices?: RelatedServiceItem[];
}

export function ServiceDetailPage({service_type, service, relatedServices: relatedFromProps }: ServiceDetailPageProps) {
  const contactPhone = service.teamLead?.phone ?? DEFAULT_PHONE;
  const contactWa = toWhatsAppNumber(service.teamLead?.phone);

  const relatedStatic = getRelatedServices(service.slug);
  const relatedServicesFormatted: RelatedServiceItem[] = relatedFromProps?.length
    ? relatedFromProps
    : relatedStatic.map(s => ({
    id: s.id,
    title: s.shortTitle,
    description: s.tagline,
    href: `/services/${s.slug}`,
    price: s.startingPrice
  }));
  const IconComponent = ICON_MAP[service.iconKey] ?? FileText;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main id="main-content" className="pt-24">
        {/* Breadcrumbs */}
        <div className="container mx-auto px-4">
          <Breadcrumbs
            items={[
              { label: service_type === "service" ? "Services" : "Company Formation", href: `/${service_type === "service" ? "services" : "company-formation"}` },
              { label: service.shortTitle }
            ]}
          />
        </div>

        {/* Hero Section */}
        <section className="relative py-12 md:py-20 overflow-hidden">
          <div className="absolute inset-0 hero-pattern opacity-50" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                {service.offerBadge && (
                  <span className="inline-block px-4 py-2 rounded-full bg-destructive/20 text-destructive text-sm font-semibold mb-4 animate-pulse">
                    🔥 {service.offerBadge}
                  </span>
                )}

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                  {service.title.split(' ').slice(0, -1).join(' ')}{' '}
                  <span className="text-gradient-gold">{service.title.split(' ').slice(-1)}</span>
                </h1>

                <p className="text-xl text-primary font-medium mb-4">
                  {service.tagline}
                </p>

                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {service.description}
                </p>

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border">
                    <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span className="text-sm">{service.timeline}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border">
                    <DollarSign className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span className="text-sm">Starting {service.startingPrice}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border">
                    <Star className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span className="text-sm">4.9/5 Rating</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <a
                    href={`https://wa.me/${contactWa}?text=Hi, I'm interested in ${service.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold flex items-center gap-2"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Get Free Quote
                  </a>
                  <Link
                    href={`/calculator?service=${service.slug}`}
                    className="px-6 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors flex items-center gap-2 focus-ring"
                  >
                    Calculate Cost
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>

              {/* Hero Image */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
                  {/* Using regular img for external URLs to avoid config complexity for now, can upgrade to next/image later */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.heroImage}
                    alt={`${service.title} - Professional services in UAE`}
                    className="w-full h-[300px] md:h-[400px] object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                  {/* Floating Badge */}
                  <motion.div
                    className="absolute bottom-4 left-4 right-4 card-premium p-4"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-primary" aria-hidden />
                      </div>
                      <div>
                        <p className="font-semibold">{service.subServices.length}+ {service_type === "service" ? "Services" : "Formation Options"}</p>
                        <p className="text-sm text-muted-foreground">Available in this category</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Sub-Services Grid */}
        {/* This section can be conditionally rendered only if service.subServices.length > 0, but for better analytics and to encourage exploration, we show it even if empty with a message */}
        {service.subServices.length > 0 ? (
          <section className="section-padding bg-gradient-to-b from-secondary/20 to-background" aria-labelledby="sub-services-heading">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 id="sub-services-heading" className="text-2xl md:text-3xl font-display font-bold mb-4">
                Our <span className="text-gradient-gold">{service.shortTitle}</span> {service_type === "service" ? "Services" : "Formation Options"}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Comprehensive solutions tailored to your specific needs
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.subServices.map((subService, index) => (
                <motion.div
                  key={subService.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={`/${service_type === "service" ? "services" : "company-formation"}/${service.slug}/${subService.id}`}
                    className="block card-premium p-6 h-full group hover:border-primary/50 transition-colors focus-ring"
                  >
                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                      {subService.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {subService.description}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      {subService.price && (
                        <span className="text-primary font-medium">{subService.price}</span>
                      )}
                      {subService.timeline && (
                        <span className="text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {subService.timeline}
                        </span>
                      )}
                    </div>
                    <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                      <span className="text-sm text-primary font-medium">View Details</span>
                      <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        ) : (<></>)}
        {/* Benefits & Documents */}
        <section className="section-padding" aria-labelledby="benefits-heading">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Benefits */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 id="benefits-heading" className="text-2xl md:text-3xl font-display font-bold mb-8">
                  Why Choose <span className="text-gradient-gold">Our Service</span>
                </h2>
                <div className="space-y-4">
                  {service.benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3 p-4 rounded-lg bg-secondary/30 border border-border/50"
                    >
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span>{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Required Documents */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-8">
                  Required <span className="text-gradient-gold">Documents</span>
                </h2>
                <div className="card-premium p-6">
                  <ul className="space-y-3" role="list">
                    {service.requiredDocuments.map((doc, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span className="text-muted-foreground">{doc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Note:</strong> Additional documents may be required based on your specific case. Our team will guide you through the complete list.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section className="section-padding bg-gradient-to-b from-secondary/20 to-background" aria-labelledby="process-heading">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 id="process-heading" className="text-2xl md:text-3xl font-display font-bold mb-4">
                Our <span className="text-gradient-gold">Process</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A streamlined process designed for efficiency and transparency
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent hidden md:block" aria-hidden="true" />

                <div className="space-y-8">
                  {service.processSteps.map((step, index) => (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-6"
                    >
                      {/* Step Number */}
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg z-10 relative">
                          {step.step}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="card-premium p-6 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                          <h3 className="font-bold text-lg">{step.title}</h3>
                          {step.timeline && (
                            <span className="inline-flex items-center gap-1 text-sm text-primary bg-primary/10 px-3 py-1 rounded-full">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {step.timeline}
                            </span>
                          )}
                        </div>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mid-Page CTA */}
        <section className="py-16" aria-labelledby="cta-heading">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card-premium p-8 md:p-12 text-center max-w-4xl mx-auto border-primary/30"
            >
              <h2 id="cta-heading" className="text-2xl md:text-3xl font-display font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Our experts are ready to assist you. Get a free consultation and personalized quote for your {service.shortTitle.toLowerCase()} needs.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={`https://wa.me/${contactWa}?text=Hi, I need help with ${service.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex items-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp Us
                </a>
                <a
                  href={`tel:${contactPhone.startsWith("+") ? contactPhone : `+${contactPhone}`}`}
                  className="px-6 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors flex items-center gap-2 focus-ring"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  Call Now
                </a>
                <Link
                  href="/contact"
                  className="px-6 py-4 border-2 border-border text-foreground rounded-lg font-semibold hover:bg-secondary/50 transition-colors flex items-center gap-2 focus-ring"
                >
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                  Book Meeting
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Pricing Tiers */}
        <section className="section-padding bg-gradient-to-b from-background to-secondary/20" aria-labelledby="pricing-heading">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 id="pricing-heading" className="text-2xl md:text-3xl font-display font-bold mb-4">
                Pricing <span className="text-gradient-gold">Packages</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Transparent pricing with no hidden fees. Choose the package that suits your needs.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {service.priceTiers.map((tier, index) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`card-premium p-8 relative overflow-visible ${tier.popular ? 'border-primary ring-2 ring-primary/20' : ''}`}
                >
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-4 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full shadow-lg">
                      Most Popular
                    </span>
                  )}

                  <h3 className="font-bold text-xl mb-2">{tier.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{tier.description}</p>

                  <div className="mb-6">
                    <span className="text-3xl font-bold text-gradient-gold">{tier.price}</span>
                  </div>

                  <ul className="space-y-3 mb-8" role="list">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/${contactWa}?text=Hi, I'm interested in the ${tier.name} package for ${service.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 focus-ring ${tier.popular
                        ? 'btn-gold'
                        : 'border-2 border-primary text-primary hover:bg-primary/10'
                      }`}
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-8"
            >
              <p className="text-muted-foreground">
                Need a custom quote?{' '}
                <Link href="/calculator" className="text-primary hover:underline focus-ring">
                  Use our cost calculator
                </Link>
                {' '}or{' '}
                <Link href="/contact" className="text-primary hover:underline focus-ring">
                  contact us
                </Link>
              </p>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding" aria-labelledby="faq-heading">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 id="faq-heading" className="text-2xl md:text-3xl font-display font-bold mb-4">
                Frequently Asked <span className="text-gradient-gold">Questions</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Find answers to common questions about our {service.shortTitle.toLowerCase()} services
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {service.faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <AccordionItem value={`faq-${index}`} className="card-premium border-border/50 px-6">
                      <AccordionTrigger className="text-left font-medium py-4 hover:no-underline hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Team Lead Card */}
        <section className="section-padding bg-gradient-to-b from-secondary/20 to-background" aria-labelledby="expert-heading">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 id="expert-heading" className="text-2xl md:text-3xl font-display font-bold mb-4">
                Your Dedicated <span className="text-gradient-gold">Expert</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Connect directly with our specialist for personalized assistance
              </p>
            </motion.div>

            <div className="max-w-2xl mx-auto">
              <TeamLeadCard
                name={service.teamLead.name}
                role={service.teamLead.role}
                image={service.teamLead.image}
                email={service.teamLead.email}
                phone={service.teamLead.phone}
                specialization={service.teamLead.specialization}
              />
            </div>
          </div>
        </section>

        {/* Related Services */}
        {service_type === "service" && (
          <RelatedServices
            services={relatedServicesFormatted}
            currentServiceId={service.id}
          />
        )}
      </main>

      <Footer />
      <StickyServiceCTA serviceName={service.shortTitle} expert={service.teamLead ? { phone: service.teamLead.phone, email: service.teamLead.email, name: service.teamLead.name } : undefined} />
      <FloatingButtons />
      <AIChatBox />
    </div>
  );
}
