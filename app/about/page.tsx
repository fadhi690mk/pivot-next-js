"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Target, Eye, Award, Users, Globe, Lightbulb, CheckCircle } from "lucide-react";
import { CONTACT, SITE_NAME } from "@/lib/siteConfig";

const stats = [
  { value: "500+", label: "Satisfied Corporate Clients" },
  { value: "5000+", label: "Business Class Bookings" },
  { value: "50+", label: "Destinations Worldwide" },
  { value: "24/7", label: "Premium Support" },
];

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in every aspect of our service delivery.",
  },
  {
    icon: Users,
    title: "Client Focus",
    description: "Your satisfaction and comfort are at the center of everything we do.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Worldwide connections with local expertise in Saudi Arabia.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Constantly improving our services with the latest travel technologies.",
  },
];

const expertisePoints = [
  "Specialized expertise in business class travel",
  "Comprehensive corporate travel management",
  "Personalized service for high-value clients",
  "Deep understanding of Saudi Arabian travel requirements",
];

export default function AboutPage() {
  return (
    <motion.div className="min-h-screen">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 section-dark pt-8">
          <Breadcrumbs items={[{ label: "About Us" }]} />
        </div>

        <section className="section-padding section-dark">
          <div className="container mx-auto px-4">
            <motion.div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
                  About Us
                </span>
                <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                  About <span className="text-gradient-gold">{SITE_NAME}</span>
                </h1>
                <p className="text-white/70 text-lg mb-6">
                  Riyadh&apos;s most trusted premium travel agency, specializing in business class travel
                  services for discerning clients across Saudi Arabia.
                </p>
                <p className="text-white/70 mb-6">
                  Founded in the heart of Riyadh, {SITE_NAME} has established itself as Saudi Arabia&apos;s
                  premier travel agency, specializing in business class travel services and luxury
                  transportation solutions. Our commitment to excellence has made us the preferred choice
                  for corporate clients and discerning travelers throughout the Kingdom.
                </p>
                <p className="text-white/70 mb-8">
                  We understand that business travel is not just about reaching your destination—it&apos;s
                  about arriving refreshed, confident, and ready to achieve your objectives. That&apos;s why we
                  focus exclusively on premium travel experiences that reflect the high standards of our
                  clients.
                </p>

                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-2xl md:text-3xl font-display font-bold text-gold">{stat.value}</div>
                      <div className="text-sm text-white/70">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <div className="card-premium p-8 rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/hero/flight-interior.webp"
                    alt="Premium business class travel services Riyadh"
                    className="w-full h-64 object-cover rounded-xl mb-6"
                  />
                  <div className="space-y-4">
                    {expertisePoints.map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-gold flex-shrink-0" />
                        <span className="font-medium text-white">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="section-padding section-light">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card-premium p-8"
              >
                <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
                  <Target className="h-7 w-7 text-gold" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Our Mission</h3>
                <p className="text-white/80">
                  To deliver seamless, luxurious journeys for corporate and elite travelers in Riyadh and
                  beyond—combining premium business class travel, VIP transfers, and personalized concierge
                  support so every trip exceeds expectations.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="card-premium p-8"
              >
                <div className="w-14 h-14 rounded-xl bg-gold/20 flex items-center justify-center mb-6">
                  <Eye className="h-7 w-7 text-gold" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Our Vision</h3>
                <p className="text-white/80">
                  To be Riyadh&apos;s most trusted premium travel partner—known for business class expertise,
                  white-glove service, and deep local knowledge that helps Saudi businesses travel the world
                  with confidence.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section-padding section-dark">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white">
                Our Core <span className="text-gradient-gold">Values</span>
              </h2>
              <p className="text-white/70">
                These principles guide everything we do at {SITE_NAME}, ensuring exceptional service for our
                clients.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="card-premium p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-6 w-6 text-gold" />
                  </div>
                  <h4 className="font-bold mb-2 text-white">{value.title}</h4>
                  <p className="text-sm text-white/70">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding section-light">
          <motion.div className="container mx-auto px-4 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-dark-blue">
              Visit Our <span className="text-dark-blue">Riyadh Office</span>
            </h2>
            <p className="text-dark-blue/70 mb-6">
              Located in the heart of Riyadh, our premium office reflects our commitment to providing
              exceptional service to our valued clients.
            </p>
            <div className="card-premium p-8 text-left inline-block w-full max-w-lg">
              <p className="font-bold text-white mb-2">{SITE_NAME}</p>
              {CONTACT.addressLines.map((line) => (
                <p key={line} className="text-white/70 text-sm">
                  {line}
                </p>
              ))}
              <p className="text-white/70 text-sm mt-4">
                <a href={`tel:${CONTACT.phonePrimaryTel}`} className="hover:text-gold transition-colors">
                  {CONTACT.phonePrimary}
                </a>
                {" · "}
                <a href={`tel:${CONTACT.phoneOfficeTel}`} className="hover:text-gold transition-colors">
                  {CONTACT.phoneOffice}
                </a>
              </p>
              <p className="text-white/70 text-sm mt-1">
                <a href={`mailto:${CONTACT.email}`} className="hover:text-gold transition-colors">
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
      <AIChatBox />
    </motion.div>
  );
}
