"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

/**
 * Floating Action Buttons
 * - WhatsApp and Call buttons with proper accessibility
 * - Keyboard navigable with focus styles
 * - ARIA labels for screen readers
 */
export function FloatingButtons() {
  return (
    <>
      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/971586323869?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20business%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fab-whatsapp focus-ring"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat with us on WhatsApp"
        role="button"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </motion.a>

      {/* Call Button */}
      <motion.a
        href="tel:+971586323869"
        className="fab-call focus-ring"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Call us now"
        role="button"
      >
        <Phone className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
      </motion.a>
    </>
  );
}
