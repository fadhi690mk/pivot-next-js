import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/data/servicesData";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";
import {
  fetchServiceBySlug,
  mapApiServiceToServiceDetail,
} from "@/lib/servicesApi";
import { getMediaUrl } from "@/lib/api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const api = await fetchServiceBySlug(slug);
  if (api) {
    return {
      title: api.meta_title ?? api.title,
      description: api.meta_description ?? api.description ?? undefined,
      keywords: api.meta_keywords ?? undefined,
      openGraph: {
        title: api.meta_title ?? api.title,
        description: api.meta_description ?? api.description ?? undefined,
        images: api.hero_image ? [getMediaUrl(api.hero_image)] : undefined,
        type: "website",
        url: `https://pivot-travels.com/services/${api.slug}`,
      },
      twitter: {
        card: "summary_large_image",
        title: api.meta_title ?? api.title,
        description: api.meta_description ?? api.description ?? undefined,
      },
      alternates: { canonical: `https://pivot-travels.com/services/${api.slug}` },
    };
  }
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords.join(", "),
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.heroImage],
      type: "website",
      url: `https://pivot-travels.com/services/${service.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.heroImage],
    },
    alternates: { canonical: `https://pivot-travels.com/services/${service.slug}` },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const api = await fetchServiceBySlug(slug);
  let serviceForClient: Parameters<typeof ServiceDetailPage>[0]["service"];
  let relatedServices: Parameters<typeof ServiceDetailPage>[0]["relatedServices"] | undefined;
  let jsonLd: object;
  let faqJsonLd: object;

  if (api) {
    const mapped = mapApiServiceToServiceDetail(api);
    serviceForClient = mapped;
    relatedServices = (api.related_services ?? []).map((s) => ({
      id: s.id,
      title: s.short_title ?? s.title,
      description: (s.tagline ?? s.description ?? "").trim(),
      href: `/services/${s.slug}`,
      price: s.starting_price,
    }));
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: mapped.title,
      description: mapped.description,
      provider: { "@type": "Organization", name: "Pivot Travels & Tourism", url: "https://pivot-travels.com" },
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      serviceType: mapped.title,
      offers: {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: mapped.startingPrice.replace(/[^0-9]/g, "") || "0",
          priceCurrency: "SAR",
          description: `Starting from ${mapped.startingPrice}`,
        },
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${mapped.title} Packages`,
        itemListElement: mapped.subServices.map((sub, index) => ({
          "@type": "Offer",
          position: index + 1,
          name: sub.title,
          description: sub.description,
          price: sub.price,
        })),
      },
    };
    faqJsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: mapped.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    };
  } else {
    const service = getServiceBySlug(slug);
    if (!service) notFound();
    const { icon, ...rest } = service;
    serviceForClient = { ...rest, iconKey: service.iconKey };
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      provider: { "@type": "Organization", name: "Pivot Travels & Tourism", url: "https://pivot-travels.com" },
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      serviceType: service.title,
      offers: {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          price: service.startingPrice.replace(/[^0-9]/g, ""),
          priceCurrency: "SAR",
          description: `Starting from ${service.startingPrice}`,
        },
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.title} Packages`,
        itemListElement: service.subServices.map((sub, index) => ({
          "@type": "Offer",
          position: index + 1,
          name: sub.title,
          description: sub.description,
          price: sub.price,
        })),
      },
    };
    faqJsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    };
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <ServiceDetailPage service_type="service" service={serviceForClient} relatedServices={relatedServices} />
    </>
  );
}
