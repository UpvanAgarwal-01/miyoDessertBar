import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/components/fonts";
import SiteHeader from "@/components/miyo/SiteHeader";

export const metadata: Metadata = {
  title: "MIYO Dessert Bar | The cooler kind of a bar",
  description:
    "Grab a cup, fill it your own way, weigh and pay. MIYO is a freestyle, self-serve dessert bar in Bandra West, Mumbai. Go crazy. Go MIYO.",
  // Google Search Console ownership check: the token from Search Console's "HTML tag" method,
  // set where the site is hosted. Without it, no tag is added.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${fontVariables} font-sans antialiased bg-miyo-ink text-white`}>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
