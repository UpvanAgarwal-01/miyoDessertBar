import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Meet the MIYO crew: the people behind Bandra West's freestyle dessert bar, how it started, and what goes on behind the counter.",
  alternates: { canonical: "/about" },
  openGraph: { type: "website", siteName: "MIYO Dessert Bar", locale: "en_IN", url: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
