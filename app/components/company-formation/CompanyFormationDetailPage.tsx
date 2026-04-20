"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Check, ArrowRight, MessageCircle, Phone } from "lucide-react";
import type { FormationDetail } from "@/data/companyFormationData";
import * as Icons from "lucide-react";

interface Props {
  formation: FormationDetail;
}

export function CompanyFormationDetailPage({ formation }: Props) {

  const Icon = Icons[formation.icon as keyof typeof Icons] as React.ElementType;
  if (!Icon) {
    return null;
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 section-dark pt-8">
          <Breadcrumbs
            items={[
              { label: "Company Formation", href: "/company-formation" },
              { label: formation.title.replace(" Formation", "") },
            ]}
          />
        </div>

        {/* Hero Section */}
        <section className="section-padding section-dark">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold/20 flex items-center justify-center mx-auto mb-6">
                {Icon && <Icon className="h-8 w-8 text-gold" />}
              </div>
              <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
                {formation.tagline}
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                {formation.title.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="text-gradient-gold">{formation.title.split(" ").slice(-1)}</span>
              </h1>
              <p className="text-white/70 text-lg">{formation.longDescription}</p>

              <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
                <div className="text-center">
                  <p className="text-sm text-white/50">Starting from</p>
                  <p className="text-2xl font-bold text-gold">{formation.priceFrom}</p>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div className="text-center">
                  <p className="text-sm text-white/50">Timeline</p>
                  <p className="text-2xl font-bold text-white">{formation.timeline}</p>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <a
                  href={`https://wa.me/971586323869?text=${formation.whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="btn-gold flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Get Free Consultation
                  </button>
                </a>
                <a href="tel:+971586323869">
                  <button className="flex items-center gap-2 px-6 py-4 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                    <Phone className="h-5 w-5" />
                    Call Now
                  </button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section - White */}
        <section className="section-padding section-light">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-display font-bold mb-4">
                Key <span className="text-gradient-gold">Benefits</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {formation.benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="card-premium p-6"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center mb-4">
                    <Check className="h-5 w-5 text-gold" />
                  </div>
                  <p className="text-white font-medium">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Steps - Dark Blue */}
        <section className="section-padding section-dark">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-display font-bold mb-4 text-white">
                Setup <span className="text-gradient-gold">Process</span>
              </h2>
              <p className="text-white/70 max-w-2xl mx-auto">
                Our streamlined process ensures your company is set up efficiently and professionally.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {formation.steps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-premium p-6 relative"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mb-4">
                    <span className="text-gold font-bold">{step.step}</span>
                  </div>
                  <h3 className="font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-white/70 text-sm">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements - White */}
        <section className="section-padding section-light">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-display font-bold mb-4">
                Documents <span className="text-gradient-gold">Required</span>
              </h2>
            </motion.div>

            <div className="card-premium p-8">
              <div className="grid md:grid-cols-2 gap-4">
                {formation.requirements.map((req, index) => (
                  <motion.div
                    key={req}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 rounded-full bg-gold flex-shrink-0" />
                    <span className="text-white/80">{req}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQs - Dark Blue */}
        <section className="section-padding section-dark">
          <div className="container mx-auto px-4 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-display font-bold mb-4 text-white">
                Frequently Asked <span className="text-gradient-gold">Questions</span>
              </h2>
            </motion.div>

            <div className="space-y-4">
              {formation.faqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-premium p-6"
                >
                  <h4 className="font-bold mb-2 text-white">{faq.question}</h4>
                  <p className="text-white/70 text-sm">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA - Dark Blue */}
        <section className="section-padding section-dark">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto"
            >
              <h2 className="text-3xl font-display font-bold mb-4 text-white">
                Ready to Get Started?
              </h2>
              <p className="text-white/70 mb-8">
                Our experts are ready to help you set up your {formation.title.replace(" Formation", "").toLowerCase()} quickly and hassle-free.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={`https://wa.me/971586323869?text=${formation.whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="btn-gold flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp Us
                  </button>
                </a>
                <Link href="/company-formation">
                  <button className="flex items-center gap-2 px-6 py-4 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors">
                    <ArrowRight className="h-5 w-5" />
                    Compare All Options
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
      <AIChatBox />
    </div>
  );
}
