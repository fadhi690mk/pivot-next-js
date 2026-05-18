import type { Metadata, Viewport } from "next";
import HubLayoutClient from "./HubLayoutClient";

export const metadata: Metadata = {
  title: "Pivot Travels Hub",
  description: "Al Pivot Travels management hub",
  manifest: "/hub-manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Pivot Travels Hub",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
};

export default function HubLayout({ children }: { children: React.ReactNode }) {
  return <HubLayoutClient>{children}</HubLayoutClient>;
}
