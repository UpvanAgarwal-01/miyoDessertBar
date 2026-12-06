import { VISIT } from "@/components/miyo/ui";

/**
 * The site's public address, used for canonical links, the sitemap and link previews.
 * Set NEXT_PUBLIC_SITE_URL to the real domain once there is one (e.g. https://miyodessertbar.com).
 * Until then it's the project's production domain on Vercel, or its vercel.app address.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://miyo-dessert-bar.vercel.app")
).replace(/\/$/, "");

export const SITE_NAME = "MIYO Dessert Bar";

/** What Google reads about the bar itself: address, map pin, hours, Instagram */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "IceCreamShop",
    "@id": `${SITE_URL}/#bar`,
    name: SITE_NAME,
    description:
      "A freestyle, self-serve dessert bar in Bandra West, Mumbai. Grab a cup, fill it with soft serve and toppings your own way, and pay by weight.",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}/opengraph-image.jpg`,
    servesCuisine: ["Desserts", "Soft serve", "Gelato"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shop 3, Silvercroft, Junction of 16th & 33rd Road",
      addressLocality: "Bandra West, Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400050",
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: 19.0655172, longitude: 72.8308469 },
    hasMap: VISIT.maps,
    // Open past midnight: a closing time earlier than the opening time means the next day
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "12:00", closes: "00:20" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "12:00", closes: "01:20" },
    ],
    sameAs: [VISIT.instagram],
  };
}
