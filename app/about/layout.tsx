import type { Metadata } from "next";
import { SEO, SITE_NAME_FULL, SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Pivot Travels - Premier Business Class Travel Agency Riyadh",
  description:
    "Learn about Pivot Travels, Riyadh's leading premium travel agency specializing in business class travel, VIP transfers, and corporate travel services across Saudi Arabia.",
  keywords: [
    "about pivot travels",
    "business travel agency Riyadh",
    "premium travel company Saudi Arabia",
    "corporate travel specialists",
    "luxury travel experts Riyadh",
  ].join(", "),
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: `About ${SITE_NAME_FULL} - Premier Business Class Travel Agency`,
    description:
      "Discover why Pivot Travels is Riyadh's most trusted premium travel agency for business class and luxury travel services.",
    url: `${SITE_URL}/about`,
    type: "website",
    images: [{ url: SEO.ogImage, alt: SITE_NAME_FULL }],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
