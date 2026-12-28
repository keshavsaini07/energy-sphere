import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/a11y/SkipLink";

// SkipLink targets the page's main-content landmark.

export const metadata: Metadata = {
  title: { default: "EnergySphere", template: "%s | EnergySphere" },
  description: "Oil and Gas Digital Experience Platform - a Next.js proof of concept.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <SkipLink />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
