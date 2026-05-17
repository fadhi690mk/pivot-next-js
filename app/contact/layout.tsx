import type { Metadata } from "next";
import { SEO, SITE_NAME_FULL, SITE_URL, CONTACT } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Pivot Travels - Premium Travel Agency Riyadh Saudi Arabia",
  description: `Contact Pivot Travels for premium business class travel in Riyadh. Call ${CONTACT.phonePrimary} or email ${CONTACT.email} for luxury travel solutions.`,
  keywords: [
    "contact pivot travels Riyadh",
    "travel agency phone number Saudi Arabia",
    "premium travel services contact",
    "business class travel booking Riyadh",
  ].join(", "),
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: `Contact ${SITE_NAME_FULL} - Premium Travel Agency Riyadh`,
    description:
      "Get in touch with Riyadh's premier business class travel agency. Professional travel consultants ready to assist with luxury travel planning.",
    url: `${SITE_URL}/contact`,
    type: "website",
    images: [{ url: SEO.ogImage, alt: SITE_NAME_FULL }],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
