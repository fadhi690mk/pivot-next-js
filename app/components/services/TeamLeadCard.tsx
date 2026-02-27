"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail } from "lucide-react";
import { DEFAULT_PHONE, DEFAULT_PHONE_WA } from "./StickyServiceCTA";

interface TeamLeadCardProps {
  name: string;
  role: string;
  image: string;
  email?: string;
  phone?: string;
  specialization: string;
}

/** Phone for links: use expert's number or default when no staff assigned */
function contactPhone(phone: string | undefined): string {
  return phone ?? DEFAULT_PHONE;
}
function contactWa(phone: string | undefined): string {
  if (!phone) return DEFAULT_PHONE_WA;
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("971") ? digits : `971${digits.replace(/^0/, "")}`;
}

/**
 * Team lead card for service pages
 * Shows assigned expert with contact options; uses default number when no staff phone
 */
export function TeamLeadCard({
  name,
  role,
  image,
  email,
  phone,
  specialization,
}: TeamLeadCardProps) {
  const tel = contactPhone(phone);
  const wa = contactWa(phone);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card-premium p-6"
    >
      <div className="flex flex-col sm:flex-row items-start gap-6">
        {/* Photo */}
        <img
          src={image}
          alt={`${name} - ${role}`}
          className="w-24 h-24 rounded-xl object-cover border-2 border-primary/30"
          loading="lazy"
        />

        {/* Info */}
        <div className="flex-1">
          <span className="text-xs text-primary font-medium uppercase tracking-wider">
            Your Expert for {specialization}
          </span>
          <h4 className="text-xl font-bold mt-1">{name}</h4>
          <p className="text-muted-foreground text-sm">{role}</p>

          {/* Contact Options */}
          <div className="flex flex-wrap gap-3 mt-4">
            <a
              href={`https://wa.me/${wa}?text=Hi ${encodeURIComponent(name.split(" ")[0])}, I'm interested in ${encodeURIComponent(specialization)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded-lg text-sm font-medium hover:bg-[#22c55e] transition-colors focus-ring"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat with {name.split(" ")[0]}
            </a>
            <a
              href={`tel:${tel.startsWith("+") ? tel : `+${tel}`}`}
              className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary/50 transition-colors focus-ring"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call
            </a>
            {email && (
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary/50 transition-colors focus-ring"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
