import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { fetchServicesList, mapServiceListItem } from "@/lib/servicesApi";
import { ServicesPageClient, type ServicesPageItem } from "./ServicesPageClient";

const FALLBACK_SERVICES: ServicesPageItem[] = [
  { slug: "business-setup", title: "Business Setup", description: "Complete company formation solutions for mainland, freezone, and offshore businesses in UAE.", href: "/services/business-setup", subServices: ["Trade License", "Commercial License", "Industrial License", "Professional License"] },
  { slug: "golden-visa", title: "Golden Visa", description: "Long-term UAE residence visa for investors, entrepreneurs, executives, and specialized talents.", href: "/services/golden-visa", subServices: ["Investor Golden Visa", "Entrepreneur Golden Visa", "Executive Golden Visa", "Specialist Golden Visa"] },
  { slug: "visa", title: "Visa Services", description: "All types of UAE visas including employment, investor, family, and Golden Visa assistance.", href: "/services/visa", subServices: ["Employment Visa", "Investor Visa", "Family Visa", "Visit Visa"] },
  { slug: "pro", title: "PRO Services", description: "Government liaison, document processing, and administrative support for your business.", href: "/services/pro", subServices: ["Document Clearing", "Government Liaison", "License Renewal", "Trade Mark Registration"] },
  { slug: "legal", title: "Legal Services", description: "Legal documentation, contracts, agreements, and compliance advisory services.", href: "/services/legal", subServices: ["Contract Drafting", "Legal Consultation", "Dispute Resolution", "Compliance Advisory"] },
  { slug: "attestation", title: "Attestation", description: "Document attestation from embassies, ministries, and authorized authorities.", href: "/services/attestation", subServices: ["Embassy Attestation", "MOFA Attestation", "Certificate Attestation", "Document Legalization"] },
  { slug: "translation", title: "Translation", description: "Certified legal translation services in Arabic, English, and other languages.", href: "/services/translation", subServices: ["Legal Translation", "Technical Translation", "Certified Translation", "Document Translation"] },
  { slug: "digital", title: "Digital Solutions", description: "Website development, mobile apps, business software, and cloud hosting solutions.", href: "/services/digital", subServices: ["Website Development", "Mobile Apps", "E-commerce", "Business Software", "Cloud Hosting"] },
  { slug: "external-approvals", title: "External Approvals", description: "Government approvals and NOC processing from all Dubai and UAE authorities.", href: "/services/external-approvals", subServices: ["KHDA Approvals", "Municipality Approvals", "RTA NOC", "RERA Registration", "SIRA Certification", "Customs Registration"] },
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
                Comprehensive <span className="text-gradient-gold">Business Solutions</span>
              </h1>
              <p className="text-white/70 text-lg">
                From company formation to visa processing, we provide end-to-end support for your business journey in the UAE.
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
                Need Help Choosing the Right Service?
              </h2>
              <p className="text-white/70 mb-8">
                Our experts are here to guide you through every step of your business journey.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/calculator">
                  <button className="btn-gold flex items-center">
                    Calculate Your Cost
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </button>
                </Link>
                <a href="https://wa.me/971586323869?text=Hello%2C%20I%20would%20like%20a%20free%20consultation%20about%20your%20business%20services." target="_blank" rel="noopener noreferrer">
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
