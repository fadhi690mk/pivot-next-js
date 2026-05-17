import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SEO, SITE_NAME_FULL, SITE_URL } from "@/lib/siteConfig";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { fetchServicesList, mapServiceListItem } from "@/lib/servicesApi";
import { ServicesPageClient, type ServicesPageItem } from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Premium Business Class Travel Services - Pivot Travels Riyadh",
  description:
    "Explore Pivot Travels' premium business class travel services in Riyadh. Luxury flights, corporate travel, VIP transfers, hotel bookings, and more.",
  keywords:
    "business class travel services Riyadh, luxury travel packages Saudi Arabia, corporate travel management, VIP airport transfers, premium hotel bookings Riyadh",
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: `Premium Travel Services | ${SITE_NAME_FULL}`,
    description:
      "Comprehensive business class travel services and standard travel solutions tailored for corporate and leisure travelers in Saudi Arabia.",
    url: `${SITE_URL}/services`,
    type: "website",
    images: [{ url: SEO.ogImage, alt: SITE_NAME_FULL }],
  },
};

const FALLBACK_SERVICES: ServicesPageItem[] = [
  { slug: "business-class", title: "Premium Business Class Flights", description: "Exclusive access to business class seats on major airlines with priority booking, lounge access, and lie-flat comfort.", href: "/services", subServices: ["Priority check-in", "Executive lounges", "Premium dining", "Dedicated cabin crew"] },
  { slug: "corporate-travel", title: "Corporate Travel Management", description: "Comprehensive travel solutions for businesses including group bookings and executive travel programs.", href: "/services", subServices: ["Account management", "Corporate rates", "Policy compliance", "Emergency support"] },
  { slug: "vip-transfers", title: "VIP Airport Transfers", description: "Luxury ground transportation with premium vehicles and professional chauffeurs in Riyadh and across Saudi Arabia.", href: "/services", subServices: ["Airport transfers", "Meet and greet", "Flight tracking", "Corporate transport"] },
  { slug: "hotel-bookings", title: "Luxury Hotel Bookings", description: "Premium accommodations at world-class hotels with exclusive rates, suite upgrades, and concierge services.", href: "/services", subServices: ["5-star partnerships", "Suite upgrades", "Late check-out", "Concierge"] },
  { slug: "concierge", title: "Personalized Concierge", description: "Dedicated travel consultants for personalized assistance, special requests, and custom itinerary planning.", href: "/services", subServices: ["Event arrangements", "Restaurant reservations", "Entertainment bookings", "Custom itineraries"] },
  { slug: "holiday-packages", title: "Holiday & Leisure Packages", description: "Carefully crafted vacation packages for families and individuals seeking memorable travel experiences.", href: "/services", subServices: ["All-inclusive packages", "Family destinations", "Adventure tours", "Seasonal deals"] },
];

export default async function ServicesPage() {
  const apiList = await fetchServicesList();
  const items: ServicesPageItem[] =
    apiList && apiList.length > 0
      ? apiList.map((s) => mapServiceListItem(s))
      : FALLBACK_SERVICES;
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        <div className="container mx-auto px-4 section-dark pt-8">
          <Breadcrumbs items={[{ label: "Services" }]} />
        </div>

        <section className="section-padding section-dark">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-medium mb-4">
                Our Services
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
                Our Premium <span className="text-gradient-gold">Travel Services</span>
              </h1>
              <p className="text-white/70 text-lg">
                Comprehensive business class travel services and standard travel solutions tailored for corporate and leisure travelers in Saudi Arabia.
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding section-light">
          <div className="container mx-auto px-4">
            <ServicesPageClient items={items} />
          </div>
        </section>

        <section className="section-padding section-light">
          <div className="container mx-auto px-4">
            <div className="card-premium p-12 text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-display font-bold mb-4 text-white">
                Ready to Experience Premium Travel?
              </h2>
              <p className="text-white/70 mb-8">
                Contact our expert travel consultants to discuss your requirements and receive a personalized quote.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/contact">
                  <button className="btn-gold flex items-center">
                    Get a Free Quote
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                </Link>
                <a href="https://wa.me/966550518532?text=Hello%2C%20I%20would%20like%20a%20free%20consultation%20about%20premium%20travel%20services." target="_blank" rel="noopener noreferrer">
                  <button className="px-6 py-4 border-2 border-gold text-gold rounded-lg font-semibold hover:bg-gold/10 transition-colors">
                    Get Free Consultation
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingButtons />
      <AIChatBox />
    </div>
  );
}
