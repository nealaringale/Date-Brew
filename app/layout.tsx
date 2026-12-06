import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DateBrew — Meet cute, meet local",
  description: "A thoughtful way to meet people nearby. Discover meaningful connections in Pune and Nashik.",
  applicationName: "DateBrew",
  icons: { icon: "/datebrew-mark.svg" },
  manifest: "/manifest.webmanifest",
  keywords: ["DateBrew", "dating", "Pune", "Nashik", "meet people"],
  openGraph: {
    title: "DateBrew — Meet cute, meet local",
    description: "Good people, good conversations, and a little serendipity.",
    type: "website"
  }
};

export const viewport: Viewport = {
  themeColor: "#f8f5ef",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
