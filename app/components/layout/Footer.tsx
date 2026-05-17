"use client";

import { CONTACT, SITE_NAME, SOCIAL, whatsappLink } from "@/lib/siteConfig";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
// Logo from public/assets (add logo.webp to public/assets/)
const logo = "/assets/logo.webp";

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Our Team", href: "/team" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
  { name: "FAQs", href: "/faqs" },
];

const serviceLinks = [
  { name: "Business Class Travel", href: "/services" },
  { name: "Corporate Travel Management", href: "/services" },
  { name: "VIP Airport Transfers", href: "/services" },
  { name: "Luxury Hotel Bookings", href: "/services" },
  { name: "Holiday & Leisure Packages", href: "/services" },
];


export function Footer() {
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const el = bottomBarRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsFooterVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="relative section-dark border-t border-white/10">
      {/* CTA Banner */}
      <div className="container mx-auto px-4 -mt-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl p-8 md:p-12 border border-white/10 shadow-xl"
          style={{ backgroundColor: "hsl(220, 60%, 15%)" }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                Ready to Experience Premium Travel?
              </h3>
              <p className="text-white/70">
                Contact {SITE_NAME} today for personalized travel solutions tailored to your needs.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href={`tel:${CONTACT.phonePrimaryTel}`}>
                <button className="btn-gold rounded-xl flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call Now
                </button>
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <button className="flex items-center gap-2 px-6 py-4 bg-[#25D366] text-white font-semibold rounded-xl hover:bg-[#22c55e] transition-colors">
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </button>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 pt-24 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <Image
                src={logo}
                alt="Pivot Travels & Tourism"
                width={200}
                height={80}
                className="h-20 w-auto rounded-sm"
                style={{ width: "auto" }}
              />
            </Link>
            <p className="text-muted-foreground max-w-sm">
              {SITE_NAME} is Riyadh&apos;s premier travel agency specializing in business class travel services and
              luxury transportation. We provide exceptional travel experiences across Saudi Arabia and worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Our Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Contact Us</h4>
            <div className="space-y-3">
              <a href={`tel:${CONTACT.phonePrimaryTel}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                {CONTACT.phonePrimary}
              </a>
              <a href={`tel:${CONTACT.phoneOfficeTel}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                {CONTACT.phoneOffice}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                {CONTACT.email}
              </a>
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-1" />
                <span>{CONTACT.addressFormatted}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-12 rounded-xl overflow-hidden border border-border/30">
          <iframe
            src={CONTACT.mapEmbedUrl}
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={CONTACT.mapTitle}
          />
        </div>

        {/* Bottom Bar */}
        <div ref={bottomBarRef} className="mt-12 pt-8 border-t border-border/30">
          <div className="flex flex-col items-center gap-4">
            {/* Social icons: fixed when footer not in view, normal when it is */}
            <div
              className={`flex items-center gap-6 z-50 transition-all duration-300 ${isFooterVisible
                  ? "relative bottom-auto bg-transparent p-0 rounded-none shadow-none"
                  : "fixed bottom-0.5 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-border/30"
                }`}
            >
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
                <Facebook className="h-6 w-6" />
              </a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram className="h-6 w-6" />
              </a>
              <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="WhatsApp">
                <MessageCircle className="h-6 w-6" />
              </a>
            </div>
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Pivot Travels & Tourism. All rights reserved. | Premium Travel Services in Riyadh, Saudi Arabia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
