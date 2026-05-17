"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { MessageCircle, Phone, Mail, Crown, Users } from "lucide-react";
import { serviceNameMap, type TeamMember } from "@/data/teamData";
import { whatsappLink } from "@/lib/siteConfig";

function TeamMemberCard({ member }: { member: TeamMember }) {
  const isManagement = member.department === "management";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card-premium p-6 group"
    >
      <div className="flex flex-col items-center text-center">
        <div className="relative mb-4">
          <img
            src={member.image}
            alt={`${member.name} - ${member.role}`}
            className={`w-32 h-32 rounded-full object-cover border-4 ${
              isManagement ? "border-primary" : "border-primary/30"
            } group-hover:border-primary transition-colors`}
            loading="lazy"
          />
          {isManagement && (
            <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground p-1.5 rounded-full">
              <Crown className="h-4 w-4" />
            </div>
          )}
        </div>

        <h3 className="text-xl font-bold">{member.name}</h3>
        <p className="text-primary font-medium text-sm mt-1">{member.role}</p>

        <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
          {member.bio}
        </p>

        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {member.specializations.map((spec) => (
            <span
              key={spec}
              className="text-xs bg-secondary px-3 py-1 rounded-full text-muted-foreground"
            >
              {spec}
            </span>
          ))}
        </div>

        {member.linkedServices && member.linkedServices.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {member.linkedServices.map((serviceSlug) => (
              <Link
                key={serviceSlug}
                href={`/services/${serviceSlug}`}
                className="text-xs text-primary underline hover:text-primary/80 transition-colors"
              >
                {serviceNameMap[serviceSlug] || serviceSlug}
              </Link>
            ))}
          </div>
        )}

        <div className="flex gap-3 mt-6">
          <a
            href={whatsappLink(`Hi, I'd like to speak with ${member.name.split(" ")[0]} about premium travel services.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded-lg text-sm font-medium hover:bg-[#22c55e] transition-colors focus-ring"
            aria-label={`Chat with ${member.name} on WhatsApp`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Chat
          </a>
          {member.phone && (
            <a
              href={`tel:${member.phone}`}
              className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary/50 transition-colors focus-ring"
              aria-label={`Call ${member.name}`}
            >
              <Phone className="h-4 w-4" aria-hidden />
              Call
            </a>
          )}
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary/50 transition-colors focus-ring"
              aria-label={`Email ${member.name}`}
            >
              <Mail className="h-4 w-4" aria-hidden />
              Email
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function TeamPageClient({
  initialTeam,
}: {
  initialTeam: TeamMember[];
}) {
  const managementTeam = initialTeam.filter((m) => m.department === "management");
  const regularTeam = initialTeam.filter((m) => m.department === "team");

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main id="main-content" className="min-h-screen">
        <div className="container mx-auto px-4 pt-24 section-dark pb-8">
          <Breadcrumbs items={[{ label: "Team" }]} />
        </div>

        <section className="relative pt-12 pb-20 section-dark">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="inline-flex items-center gap-2 text-gold font-medium text-sm uppercase tracking-wider mb-4">
                <Users className="h-4 w-4" />
                Our People
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-white">
                Meet Our <span className="text-gradient-gold">Expert Team</span>
              </h1>
              <p className="text-lg text-white/70 leading-relaxed">
                Our team of experienced travel professionals understands the unique needs of Saudi Arabian
                business travelers—with extensive knowledge of business class services and premium travel worldwide.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-16 section-light">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <span className="inline-flex items-center gap-2 text-dark-blue font-medium text-sm uppercase tracking-wider mb-4">
                <Crown className="h-4 w-4" />
                Leadership
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-dark-blue">
                Management Team
              </h2>
              <p className="text-dark-blue/70 mt-3 max-w-xl mx-auto">
                Strategic leaders ensuring exceptional corporate travel and VIP services for our valued clients.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
            >
              {managementTeam.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-16 section-dark">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="inline-flex items-center gap-2 text-gold font-medium text-sm uppercase tracking-wider mb-4">
                <Users className="h-4 w-4" />
                Specialists
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
                Our Team
              </h2>
              <p className="text-white/70 mt-3 max-w-xl mx-auto">
                Certified travel professionals with specialized training in luxury travel and 24/7 concierge support.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularTeam.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 section-light">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-dark-blue">
                Ready to Experience Premium Travel?
              </h2>
              <p className="text-dark-blue/70 max-w-xl mx-auto mb-8">
                Connect with our travel consultants today for a personalized quote on business class flights, VIP transfers, and more.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-8 py-4 text-lg inline-flex items-center"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="px-8 py-4 text-lg border border-dark-blue text-dark-blue rounded-lg hover:bg-dark-blue/10 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <FloatingButtons />
    </div>
  );
}
