"use client";

/** Receives all home CMS data from the server (SSR in page.tsx). No client-side fetching for hero, services, clients, testimonials, FAQs, blog, news. */
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { HeroSection, type HeroSlideData } from "@/components/home/HeroSection";
import { PivotTravelHero } from "@/components/home/PivotTravelHero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CompanyFormationSection } from "@/components/home/CompanyFormationSection";
import { ClientsMarqueeSection } from "@/components/home/ClientsMarqueeSection";
import { AgenciesMarqueeSection } from "@/components/home/AgenciesMarqueeSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { RecentBlogsSection } from "@/components/home/RecentBlogsSection";
import { RecentNewsSection } from "@/components/home/RecentNewsSection";
import { FAQSection } from "@/components/home/FAQSection";
import { CTASection } from "@/components/home/CTASection";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { AIChatBox } from "@/components/chat/AIChatBox";
import { LeadCapturePopup } from "@/components/popup/LeadCapturePopup";

export type ApiServiceCard = { slug: string; title: string; description: string; href: string; subServices?: string[] };
export type ApiFormationCard = { slug: string; title: string; description: string; benefits?: string[]; href: string; highlight: string, icon?: string };
export type ApiClientItem = { id: string; title: string; image?: string };
export type ApiAgencyItem = { id: string; title: string; subtitle?: string; image?: string };
export type ApiTestimonialItem = { name: string; role: string; company: string; content: string; rating: number; image: string };
export type ApiFaqItem = { id: string; question: string; answer: string };

interface HomeClientProps {
  heroSlides: HeroSlideData[] | null;
  apiServices: ApiServiceCard[] | null;
  // apiFormations: ApiFormationCard[] | null;
  apiClients?: ApiClientItem[] | null;
  apiAgencies?: ApiAgencyItem[] | null;
  apiTestimonials?: ApiTestimonialItem[] | null;
  apiFaqs?: ApiFaqItem[] | null;
  // apiRecentBlogs?: Array<{ id: string; title: string; slug: string; excerpt: string; image: string; category: string; date: string; readTime: string; author_name: string; tags: string[] }> | null;
  // apiRecentNews?: Array<{ id: string; title: string; slug: string; excerpt: string; image: string; category: string; date: string; source?: string }> | null;
}

export function HomeClient({
  heroSlides,
  apiServices,
  // apiFormations,
  apiClients = null,
  apiAgencies = null,
  apiTestimonials = null,
  apiFaqs = null,
  // apiRecentBlogs = null,
  // apiRecentNews = null,
}: HomeClientProps) {
  const [isQuoteFormOpen, setIsQuoteFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PivotTravelHero />
        <HeroSection slides={heroSlides} />
        <ServicesSection apiServices={apiServices} />
        {/* <CompanyFormationSection apiFormations={apiFormations} /> */}
        <ClientsMarqueeSection apiClients={apiClients} />
        <AgenciesMarqueeSection apiAgencies={apiAgencies} />
        <TestimonialsSection apiTestimonials={apiTestimonials} />
        {/* <RecentBlogsSection apiRecentBlogs={apiRecentBlogs} /> */}
        {/* <RecentNewsSection apiRecentNews={apiRecentNews} /> */}
        <FAQSection apiFaqs={apiFaqs} />
        <CTASection />
      </main>
      <Footer />
      <FloatingButtons />
      <AIChatBox />
      <QuoteForm isOpen={isQuoteFormOpen} onClose={() => setIsQuoteFormOpen(false)} />
      <LeadCapturePopup />
    </div>
  );
}
