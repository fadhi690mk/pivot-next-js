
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
