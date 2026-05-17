/**
 * Pivot Travels — canonical site content migrated from pivot-travels-bolt.
 * Use this module for contact info, SEO defaults, and shared copy.
 */

export const SITE_NAME = "Pivot Travels";
export const SITE_NAME_FULL = "Pivot Travels & Tourism";
export const SITE_URL = "https://pivot-travels.com";

export const CONTACT = {
  phonePrimary: "+966 55 051 8532",
  phonePrimaryTel: "+966550518532",
  phoneOffice: "+966 11 220 0296",
  phoneOfficeTel: "+966112200296",
  email: "info@pivot-travels.com",
  whatsappNumber: "966550518532",
  whatsappUrl: "https://wa.me/966550518532",
  whatsappMessage:
    "Hello, I would like to inquire about Pivot Travels premium travel services.",
  addressLines: [
    "Suite 20, 2nd Floor, Mobco Building",
    "Ibn Al Anbari Street, Al Amal",
    "Riyadh, Kingdom of Saudi Arabia",
  ],
  addressFormatted:
    "Suite 20, 2nd Floor, Mobco Building, Ibn Al Anbari Street, Al Amal, Riyadh, Kingdom of Saudi Arabia",
  hoursWeekdays: "Sunday - Thursday: 9:00 AM - 6:00 PM",
  hoursEmergency: "24/7 Emergency Support Available",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.4956842710873!2d46.71984758500858!3d24.648138884091435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f03890d489399%3A0xe596d0422b036c01!2sAl%20Amal%2C%20Riyadh%20Saudi%20Arabia!5e0!3m2!1sen!2sus!4v1647356789123!5m2!1sen!2sus",
  mapTitle: "Pivot Travels Office Location - Al Amal, Riyadh",
} as const;

export const SOCIAL = {
  facebook: "https://www.facebook.com/profile.php?id=61558143537932",
  instagram: "https://www.instagram.com/al_aw_amer/",
  linkedin: "https://www.linkedin.com/company/pivot-travels",
  whatsapp: "https://wa.me/966550518532",
} as const;

/** Set to true to show the floating AI chat button site-wide. */
export const AI_CHAT_ENABLED = false;

export const SEO = {
  defaultTitle: "Pivot Travels - Premium Business Class Travel Services Riyadh Saudi Arabia",
  defaultDescription:
    "Pivot Travels offers premium business class travel services in Riyadh, Saudi Arabia. Luxury travel packages, VIP airport transfers, and professional travel solutions for corporate clients.",
  defaultKeywords: [
    "business class travel Riyadh",
    "premium travel services Saudi Arabia",
    "luxury travel agency Riyadh",
    "corporate travel Saudi Arabia",
    "VIP airport transfers Riyadh",
    "Pivot Travels",
  ].join(", "),
  ogImage: `${SITE_URL}/assets/logo.webp`,
  locale: "en_SA",
} as const;

export function whatsappLink(message?: string): string {
  const text = encodeURIComponent(message ?? CONTACT.whatsappMessage);
  return `${CONTACT.whatsappUrl}?text=${text}`;
}
