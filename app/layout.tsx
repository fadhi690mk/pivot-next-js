
import type { Metadata } from "next";
import "./globals.css";
import StyledComponentsRegistry from "./lib/antd-registry";
import { ConfigProvider } from "antd";
import { SEO, SITE_NAME_FULL, SITE_URL, CONTACT } from "@/lib/siteConfig";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: SITE_NAME_FULL,
  description: SEO.defaultDescription,
  url: SITE_URL,
  logo: SEO.ogImage,
  image: SEO.ogImage,
  telephone: [CONTACT.phonePrimaryTel, CONTACT.phoneOfficeTel],
  email: CONTACT.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Suite 20, 2nd Floor, Mobco Building, Ibn Al Anbari Street",
    addressLocality: "Al Amal, Riyadh",
    addressCountry: "SA",
  },
  areaServed: {
    "@type": "Country",
    name: "Saudi Arabia",
  },
  priceRange: "$$$",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SEO.defaultTitle,
    template: `%s | ${SITE_NAME_FULL}`,
  },
  description: SEO.defaultDescription,
  keywords: SEO.defaultKeywords,
  authors: [{ name: SITE_NAME_FULL, url: SITE_URL }],
  creator: SITE_NAME_FULL,
  publisher: SITE_NAME_FULL,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: SEO.locale,
    url: SITE_URL,
    siteName: SITE_NAME_FULL,
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    images: [
      {
        url: SEO.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME_FULL} - Premium Business Class Travel Riyadh`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO.defaultTitle,
    description: SEO.defaultDescription,
    images: [SEO.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/assets/icons/favicon.ico", sizes: "any" },
      { url: "/assets/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/icons/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [
      { url: "/assets/icons/apple-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/assets/icons/apple-icon-60x60.png", sizes: "60x60", type: "image/png" },
      { url: "/assets/icons/apple-icon-76x76.png", sizes: "76x76", type: "image/png" },
      { url: "/assets/icons/apple-icon-120x120.png", sizes: "120x120", type: "image/png" },
      { url: "/assets/icons/apple-icon-152x152.png", sizes: "152x152", type: "image/png" },
      { url: "/assets/icons/apple-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <StyledComponentsRegistry>
          <ConfigProvider theme={{
            token: {
              colorPrimary: '#E6A32F', // Gold color from CSS variables
              fontFamily: 'var(--font-sans)',
            }
          }}>
            {children}
          </ConfigProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
