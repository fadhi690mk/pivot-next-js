import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSubServiceBySlug } from "@/data/subServicesData";
import { getServiceBySlug } from "@/data/servicesData";
import { SubServiceDetailPage } from "@/components/services/SubServiceDetailPage";
import {
  fetchSubServiceBySlug,
  fetchServiceBySlug,
  mapApiSubServiceToSubServiceDetail,
} from "@/lib/servicesApi";
import { getMediaUrl } from "@/lib/api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; subSlug: string }>;
}): Promise<Metadata> {
  const { slug, subSlug } = await params;
  const api = await fetchSubServiceBySlug(slug, subSlug);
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
        url: `https://pivot-travels.com/services/${slug}/${subSlug}`,
      },
      twitter: {
        card: "summary_large_image",
        title: api.meta_title ?? api.title,
        description: api.meta_description ?? api.description ?? undefined,
      },
      alternates: { canonical: `https://pivot-travels.com/services/${slug}/${subSlug}` },
    };
  }
  const subService = getSubServiceBySlug(slug, subSlug);
  if (!subService) {
    return { title: "Service Not Found" };
  }
  return {
    title: subService.metaTitle,
    description: subService.metaDescription,
    keywords: subService.keywords.join(", "),
    openGraph: {
      title: subService.metaTitle,
      description: subService.metaDescription,
      images: [subService.heroImage],
      type: "website",
      url: `https://pivot-travels.com/services/${slug}/${subSlug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: subService.metaTitle,
      description: subService.metaDescription,
      images: [subService.heroImage],
    },
    alternates: { canonical: `https://pivot-travels.com/services/${slug}/${subSlug}` },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string; subSlug: string }>;
}) {
  const { slug, subSlug } = await params;
  const api = await fetchSubServiceBySlug(slug, subSlug);
  let subServiceForClient: Parameters<typeof SubServiceDetailPage>[0]["subService"];
  let parentShortTitle: string | undefined;
  let relatedSubServices: Parameters<typeof SubServiceDetailPage>[0]["relatedSubServices"] | undefined;
  let teamLead: Parameters<typeof SubServiceDetailPage>[0]["teamLead"] | undefined;
  let jsonLd: object;
  let faqJsonLd: object;
  let breadcrumbJsonLd: object;
  let howToJsonLd: object;

  if (api) {
    const mapped = mapApiSubServiceToSubServiceDetail(api);
    subServiceForClient = mapped;
    const parentApi = await fetchServiceBySlug(slug);
    parentShortTitle = parentApi?.short_title ?? parentApi?.title ?? slug;
    relatedSubServices = (parentApi?.sub_services ?? [])
      .filter((s) => s.slug !== subSlug)
      .slice(0, 6)
      .map((s) => ({
        id: s.slug,
        title: s.title,
        slug: s.slug,
        description: s.description,
        startingPrice: s.starting_price,
      }));
    teamLead = mapped.teamLead;
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: mapped.title,
      description: mapped.longDescription,
      provider: { "@type": "Organization", name: "Pivot Travels & Tourism", url: "https://pivot-travels.com" },
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      serviceType: mapped.title,
      offers: {
        "@type": "AggregateOffer",
        lowPrice: mapped.startingPrice.replace(/[^0-9]/g, "") || "0",
        highPrice: mapped.priceTiers[mapped.priceTiers.length - 1]?.price.replace(/[^0-9]/g, "") || mapped.startingPrice.replace(/[^0-9]/g, "") || "0",
        priceCurrency: "SAR",
        offerCount: mapped.priceTiers.length,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${mapped.title} Packages`,
        itemListElement: mapped.priceTiers.map((tier, index) => ({
          "@type": "Offer",
          position: index + 1,
          name: tier.name,
          description: tier.description,
          price: tier.price.replace(/[^0-9]/g, "") || "0",
          priceCurrency: "SAR",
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
    breadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pivot-travels.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://pivot-travels.com/services" },
        { "@type": "ListItem", position: 3, name: parentShortTitle, item: `https://pivot-travels.com/services/${slug}` },
        { "@type": "ListItem", position: 4, name: mapped.title, item: `https://pivot-travels.com/services/${slug}/${subSlug}` },
      ],
    };
    howToJsonLd = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to Get ${mapped.title}`,
      description: mapped.description,
      totalTime: mapped.timeline,
      estimatedCost: { "@type": "MonetaryAmount", currency: "SAR", value: mapped.startingPrice.replace(/[^0-9]/g, "") || "0" },
      step: mapped.processSteps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.description,
        url: `https://pivot-travels.com/services/${slug}/${subSlug}#step-${step.step}`,
      })),
    };
  } else {
    const subService = getSubServiceBySlug(slug, subSlug);
    const parentService = getServiceBySlug(slug);
    if (!subService) notFound();
    subServiceForClient = subService;
    jsonLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: subService.title,
      description: subService.longDescription,
      provider: { "@type": "Organization", name: "Pivot Travels & Tourism", url: "https://pivot-travels.com" },
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      serviceType: subService.title,
      offers: {
        "@type": "AggregateOffer",
        lowPrice: subService.startingPrice.replace(/[^0-9]/g, ""),
        highPrice: subService.priceTiers[subService.priceTiers.length - 1]?.price.replace(/[^0-9]/g, "") || subService.startingPrice.replace(/[^0-9]/g, ""),
        priceCurrency: "SAR",
        offerCount: subService.priceTiers.length,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${subService.title} Packages`,
        itemListElement: subService.priceTiers.map((tier, index) => ({
          "@type": "Offer",
          position: index + 1,
          name: tier.name,
          description: tier.description,
          price: tier.price.replace(/[^0-9]/g, ""),
          priceCurrency: "SAR",
        })),
      },
    };
    faqJsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: subService.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    };
    breadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pivot-travels.com" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://pivot-travels.com/services" },
        { "@type": "ListItem", position: 3, name: parentService?.shortTitle ?? slug, item: `https://pivot-travels.com/services/${slug}` },
        { "@type": "ListItem", position: 4, name: subService.title, item: `https://pivot-travels.com/services/${slug}/${subSlug}` },
      ],
    };
    howToJsonLd = {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `How to Get ${subService.title}`,
      description: subService.description,
      totalTime: subService.timeline,
      estimatedCost: { "@type": "MonetaryAmount", currency: "SAR", value: subService.startingPrice.replace(/[^0-9]/g, "") },
      step: subService.processSteps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.description,
        url: `https://pivot-travels.com/services/${slug}/${subSlug}#step-${step.step}`,
      })),
    };
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      <SubServiceDetailPage
        service_type={"service"}
        subService={subServiceForClient}
        parentShortTitle={parentShortTitle}
        relatedSubServices={relatedSubServices}
        teamLead={teamLead}
      />
    </>
  );
}
