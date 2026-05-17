"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, Calendar, X } from "lucide-react";

/** Default contact number when no expert is assigned (UAE). */
export const DEFAULT_PHONE = "+966550518532";
export const DEFAULT_PHONE_WA = "971586323869";

/** Normalize phone to digits with UAE country code for wa.me */
export function toWhatsAppNumber(phone: string | undefined): string {
  if (!phone) return DEFAULT_PHONE_WA;
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 9) return DEFAULT_PHONE_WA;
  return digits.startsWith("971") ? digits : `971${digits.replace(/^0/, "")}`;
}

interface StickyServiceCTAProps {
  serviceName?: string;
  /** Expert contact for this service; used for Call and WhatsApp when provided */
  expert?: { phone?: string; email?: string; name?: string };
}

function phoneToWhatsApp(phone: string | undefined): string {
  return toWhatsAppNumber(phone);
}

/**
 * Sticky CTA bar for service pages
 * Shows after scrolling past hero section
 */
export function StickyServiceCTA({ serviceName = "this service", expert }: StickyServiceCTAProps) {
  const phone = expert?.phone ?? DEFAULT_PHONE;
  const whatsappNumber = phoneToWhatsApp(expert?.phone);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 400px
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-primary/20"
          role="complementary"
          aria-label="Quick contact options"
        >
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between gap-4">
              {/* Text */}
              <div className="hidden sm:block">
                <p className="text-sm font-medium">
                  Get a quote for <span className="text-primary">{serviceName}</span>
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex items-center gap-2 flex-1 sm:flex-none justify-center sm:justify-end">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello, I would like to get a quote for ${serviceName}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded-lg text-sm font-medium hover:bg-[#22c55e] transition-colors focus-ring"
                  aria-label="Chat on WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden xs:inline">WhatsApp</span>
                </a>

                <a
                  href={`tel:${phone.startsWith("+") ? phone : `+${phone}`}`}
                  className="flex items-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-primary/10 transition-colors focus-ring"
                  aria-label="Call us"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden xs:inline">Call</span>
                </a>

                <button
                  className="flex items-center gap-2 px-4 py-2 btn-gold text-sm rounded-lg focus-ring"
                  aria-label="Book a meeting"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Book Meeting</span>
                </button>
              </div>

              {/* Dismiss */}
              <button
                onClick={() => setIsDismissed(true)}
                className="p-1.5 rounded-md hover:bg-secondary/50 transition-colors focus-ring"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
