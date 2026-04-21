"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight, Check, FileText, Clock, DollarSign,
  MessageCircle, Phone, Calendar, CheckCircle,
  ArrowLeft, Shield, Plane, Building2, Scale, Stamp, Languages, Code, ClipboardCheck,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { StickyServiceCTA, DEFAULT_PHONE, toWhatsAppNumber } from "./StickyServiceCTA";
import { TeamLeadCard } from "./TeamLeadCard";
import { SubServiceData, getSubServicesByParent } from "@/data/subServicesData";
import { getServiceBySlug } from "@/data/servicesData";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/** Sub-service data from API (no icon component; has iconKey) */
type SubServiceDataFromServer = Omit<SubServiceData, "icon"> & { iconKey: string };

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  Plane, Building2, FileText, Scale, Stamp, Languages, Code, ClipboardCheck,
};

interface RelatedSubServiceItem {
  id: string;
  title: string;
  slug: string;
  description?: string;
  startingPrice?: string;
  timeline?: string;
}

interface SubServiceDetailPageProps {
  service_type: "service" | "formation";
  subService: SubServiceData | SubServiceDataFromServer;
  /** When provided (e.g. from API), used for breadcrumb and back link instead of getServiceBySlug */
  parentShortTitle?: string;
  /** When provided (e.g. from API), used instead of getSubServicesByParent */
  relatedSubServices?: RelatedSubServiceItem[];
  /** When provided (e.g. from API sub-service team_lead), shown instead of parent service team lead */
  teamLead?: { name: string; role: string; image: string; email?: string; phone?: string; specialization: string };
}

export function SubServiceDetailPage({
  service_type,
  subService,
  parentShortTitle,
  relatedSubServices: relatedFromProps,
  teamLead: teamLeadFromProps,
}: SubServiceDetailPageProps) {
  const hasIconKey = "iconKey" in subService;
  const IconComponent = hasIconKey
    ? (ICON_MAP[(subService as SubServiceDataFromServer).iconKey] ?? FileText)
    : (subService as SubServiceData).icon;

  const parentService = getServiceBySlug(subService.parentSlug);
  const parentLabel = parentShortTitle ?? parentService?.shortTitle ?? "Service";
  const showTeamLead = teamLeadFromProps ?? parentService?.teamLead;
  const contactPhone = showTeamLead?.phone ?? DEFAULT_PHONE;
  const contactWa = toWhatsAppNumber(showTeamLead?.phone);

  const relatedStatic = getSubServicesByParent(subService.parentSlug)
    .filter((s) => s.id !== subService.id)
    .slice(0, 4);
  const relatedSubServices = relatedFromProps?.length ? relatedFromProps : relatedStatic;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main id="main-content" className="pt-24">
        {/* Breadcrumbs */}
        <div className="container mx-auto px-4">
          <Breadcrumbs
            items={[
              { label: service_type === "service" ? "Services" : "Company Formation", href: service_type === "service" ? "/services" : "/company-formation" },
              { label: parentLabel, href: service_type === "service" ? `/services/${subService.parentSlug}` : `/company-formation/${subService.parentSlug}` },
              { label: subService.title }
            ]}
          />
        </div>

        {/* Back Link */}
        <div className="container mx-auto px-4 mt-4">
          <Link
            href={service_type === "service" ? `/services/${subService.parentSlug}` : `/company-formation/${subService.parentSlug}`}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors focus-ring rounded-lg px-2 py-1 -ml-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {parentLabel}
          </Link>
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
                {subService.offerBadge && (
                  <span className="inline-block px-4 py-2 rounded-full bg-destructive/20 text-destructive text-sm font-semibold mb-4 animate-pulse">
                    🔥 {subService.offerBadge}
                  </span>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <IconComponent className="h-6 w-6 text-primary" aria-hidden={true} />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    {parentLabel}
                  </span>
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
                  {subService.title.split(' ').slice(0, -1).join(' ')}{' '}
                  <span className="text-gradient-gold">{subService.title.split(' ').slice(-1)}</span>
                </h1>

                <p className="text-xl text-primary font-medium mb-4">
                  {subService.tagline}
                </p>

                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  {subService.longDescription}
                </p>

                {/* Quick Stats */}
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border">
                    <Clock className="h-4 w-4 text-primary" aria-hidden={true} />
                    <span className="text-sm">{subService.timeline}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border">
                    <DollarSign className="h-4 w-4 text-primary" aria-hidden={true} />
                    <span className="text-sm">Starting {subService.startingPrice}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border">
                    {/* <Star className="h-4 w-4 text-primary" aria-hidden={true} /> */}
                    <span className="text-sm">4.9/5 Rating</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <a
                    href={`https://wa.me/${contactWa}?text=Hi, I'm interested in ${subService.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold flex items-center gap-2"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden={true} />
                    Get Free Quote
                  </a>
                  <Link
                    href={`/calculator?service=${subService.parentSlug}&sub=${subService.slug}`}
                    className="px-6 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors flex items-center gap-2 focus-ring"
                  >
                    Calculate Cost
                    <ArrowRight className="h-4 w-4" aria-hidden={true} />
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
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={subService.heroImage}
                    alt={`${subService.title} - Professional services in UAE`}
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
                        <Shield className="h-6 w-6 text-primary" aria-hidden={true} />
                      </div>
                      <div>
                        <p className="font-semibold">99% Success Rate</p>
                        <p className="text-sm text-muted-foreground">Trusted by 5000+ clients</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Eligibility Section (if available) */}
        {subService.eligibility && subService.eligibility.length > 0 && (
          <section className="section-padding bg-gradient-to-b from-secondary/20 to-background" aria-labelledby="eligibility-heading">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto"
              >
                <h2 id="eligibility-heading" className="text-2xl md:text-3xl font-display font-bold mb-8 text-center">
                  Eligibility <span className="text-gradient-gold">Requirements</span>
                </h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  {subService.eligibility.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3 p-4 rounded-lg bg-secondary/30 border border-border/50"
                    >
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" aria-hidden={true} />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>
        )}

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
                  Key <span className="text-gradient-gold">Benefits</span>
                </h2>
                <div className="space-y-4">
                  {subService.benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-start gap-3 p-4 rounded-lg bg-secondary/30 border border-border/50"
                    >
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" aria-hidden={true} />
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
                    {subService.requiredDocuments.map((doc, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" aria-hidden={true} />
                        <span className="text-muted-foreground">{doc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Note:</strong> Documents must be valid and may require attestation. Our team will guide you through specific requirements.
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
                Step-by-Step <span className="text-gradient-gold">Process</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our streamlined process ensures fast and efficient completion
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent hidden md:block" aria-hidden={true} />

                <div className="space-y-8">
                  {subService.processSteps.map((step, index) => (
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
                              <Clock className="h-3 w-3" aria-hidden={true} />
                              {step.timeline}
                            </span>
                          )}
                        </div>
                        <p className="text-muted-foreground">{step.description}</p>

                        {/* Step Documents (if any) */}
                        {step.documents && step.documents.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-border">
                            <p className="text-sm font-medium mb-2">Documents needed:</p>
                            <div className="flex flex-wrap gap-2">
                              {step.documents.map((doc, docIndex) => (
                                <span
                                  key={docIndex}
                                  className="text-xs bg-secondary/50 px-2 py-1 rounded"
                                >
                                  {doc}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="section-padding" aria-labelledby="deliverables-heading">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 id="deliverables-heading" className="text-2xl md:text-3xl font-display font-bold mb-4">
                What You'll <span className="text-gradient-gold">Receive</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Complete package of documents and services
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {subService.deliverables.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 p-4 card-premium"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="h-5 w-5 text-primary" aria-hidden={true} />
                  </div>
                  <span className="font-medium">{item}</span>
                </motion.div>
              ))}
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
                Ready to Get Your {subService.title}?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Our experts are ready to assist you. Get a free consultation and personalized quote today.
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={`https://wa.me/${contactWa}?text=Hi, I need help with ${subService.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex items-center gap-2"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden={true} />
                  WhatsApp Us
                </a>
                <a
                  href={`tel:${contactPhone.startsWith("+") ? contactPhone : `+${contactPhone}`}`}
                  className="px-6 py-4 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors flex items-center gap-2 focus-ring"
                >
                  <Phone className="h-5 w-5" aria-hidden={true} />
                  Call Now
                </a>
                <Link
                  href="/contact"
                  className="px-6 py-4 border-2 border-border text-foreground rounded-lg font-semibold hover:bg-secondary/50 transition-colors flex items-center gap-2 focus-ring"
                >
                  <Calendar className="h-5 w-5" aria-hidden={true} />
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
                Transparent pricing with no hidden fees
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {subService.priceTiers.map((tier, index) => (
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
                    <span className="text-3xl font-bold text-primary">{tier.price}</span>
                  </div>

                  <ul className="space-y-3 mb-8" role="list">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" aria-hidden={true} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`https://wa.me/${contactWa}?text=Hi, I'm interested in the ${tier.name} package for ${subService.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors focus-ring ${tier.popular
                        ? 'btn-gold'
                        : 'border-2 border-primary text-primary hover:bg-primary/10'
                      }`}
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" aria-hidden={true} />
                  </a>
                </motion.div>
              ))}
            </div>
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
                Find answers to common questions about {subService.title.toLowerCase()}
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {subService.faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="card-premium px-6 border-border/50"
                  >
                    <AccordionTrigger className="text-left hover:no-underline py-6">
                      <span className="font-display font-semibold pr-4">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Team Lead Card */}
        {showTeamLead && (
          <section className="section-padding bg-gradient-to-b from-secondary/20 to-background" aria-labelledby="team-lead-heading">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 id="team-lead-heading" className="text-2xl md:text-3xl font-display font-bold mb-4">
                  Your Dedicated <span className="text-gradient-gold">Expert</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Get personalized assistance from our specialist
                </p>
              </motion.div>

              <TeamLeadCard {...showTeamLead} />
            </div>
          </section>
        )}

        {/* Related Sub-Services */}
        {relatedSubServices.length > 0 && (
          <section className="section-padding" aria-labelledby="related-heading">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h2 id="related-heading" className="text-2xl md:text-3xl font-display font-bold mb-4">
                  Related <span className="text-gradient-gold">Services</span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Explore more {parentLabel.toLowerCase()} services
                </p>
              </motion.div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedSubServices.map((related, index) => {
                  const parentSlug = "parentSlug" in related ? related.parentSlug : subService.parentSlug;
                  const RelatedIcon = "icon" in related && related.icon ? (related as { icon: React.ComponentType<{ className?: string }> }).icon : IconComponent;
                  return (
                    <motion.div
                      key={related.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={`/services/${parentSlug}/${related.slug}`}
                        className="block card-premium p-6 h-full hover:border-primary/50 transition-colors group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                          <RelatedIcon className="h-6 w-6 text-primary" aria-hidden={true} />
                        </div>
                        <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">
                          {related.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {(related as { description?: string }).description ?? ""}
                        </p>
                        <div className="flex items-center justify-between text-sm">
                          {(related as { startingPrice?: string }).startingPrice && (
                            <span className="text-primary font-medium">{(related as { startingPrice?: string }).startingPrice}</span>
                          )}
                          {(related as { timeline?: string }).timeline && (
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {(related as { timeline?: string }).timeline}
                            </span>
                          )}
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
      <FloatingButtons />
      <AIChatBox />
      <StickyServiceCTA serviceName={subService.title} expert={showTeamLead ? { phone: showTeamLead.phone, email: showTeamLead.email, name: showTeamLead.name } : undefined} />
    </div>
  );
}
