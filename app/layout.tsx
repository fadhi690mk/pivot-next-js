
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import StyledComponentsRegistry from "./lib/antd-registry";
import { ConfigProvider } from "antd";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Al Awamer Al Sareeah",
    template: "%s | Al Awamer Al Sareeah",
  },
  description: "UAE business setup, company formation, visa services, PRO and legal support. Government approved, fast processing.",
  keywords: "UAE business setup, company formation UAE, Dubai freezone, mainland company, Golden Visa UAE, visa services Dubai, PRO services UAE, Al Awamer",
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
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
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
