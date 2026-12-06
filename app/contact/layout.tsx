import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find us in Bandra West",
  description:
    "MIYO Dessert Bar, Shop 3, Silvercroft, Bandra West, Mumbai. Open from 12 PM till past midnight, 7 days a week. Directions, hours and how to reach us.",
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", siteName: "MIYO Dessert Bar", locale: "en_IN", url: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
