import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team | Al Awamer Al Sareeah - Meet Our Expert Professionals",
  description:
    "Meet the expert team at Al Awamer Al Sareeah. Our experienced professionals provide visa services, business setup, PRO services, and digital solutions in UAE.",
  keywords: ["team", "experts", "UAE", "business setup", "visa", "PRO services", "Al Awamer"],
  openGraph: {
    title: "Our Team | Al Awamer Al Sareeah - Expert Professionals in UAE",
    description:
      "Meet the expert team at Al Awamer Al Sareeah. Visa, business setup, PRO services, and digital solutions.",
    type: "website",
    url: "https://alawamer.ae/team",
  },
  alternates: { canonical: "https://alawamer.ae/team" },
};

export default function TeamLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
