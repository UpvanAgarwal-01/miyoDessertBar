import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/components/fonts";
import SiteHeader from "@/components/miyo/SiteHeader";
import CustomCursor from "@/components/miyo/CustomCursor";
import { SITE_NAME, SITE_URL, businessJsonLd } from "@/lib/site";

const DESCRIPTION =
  "Grab a cup, fill it your own way, weigh and pay. MIYO is a freestyle, self-serve dessert bar in Bandra West, Mumbai. Go crazy. Go MIYO.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "MIYO Dessert Bar | The cooler kind of a bar", template: "%s | MIYO Dessert Bar" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  // Link previews on WhatsApp, Instagram, X and the rest. The image is app/opengraph-image.jpg
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: "/",
    title: "MIYO Dessert Bar | The cooler kind of a bar",
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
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
        <script
          type="application/ld+json"
          // The bar's address, hours and map pin for Google
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd()).replace(/</g, "\\u003c") }}
        />
        <SiteHeader />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
