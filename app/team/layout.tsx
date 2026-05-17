import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team | Pivot Travels & Tourism - Meet Our Expert Professionals",
  description:
    "Meet the expert travel consultants at Pivot Travels. Our experienced team provides premium business class travel, corporate travel management, and VIP services in Riyadh, Saudi Arabia.",
  keywords: ["team", "experts", "Riyadh", "premium travel", "corporate travel", "Pivot Travels"],
  openGraph: {
    title: "Our Team | Pivot Travels - Expert Travel Consultants",
    description:
      "Meet the expert travel consultants at Pivot Travels. Premium business class travel and corporate travel specialists in Saudi Arabia.",
    type: "website",
    url: "https://pivot-travels.com/team",
  },
  alternates: { canonical: "https://pivot-travels.com/team" },
};

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
