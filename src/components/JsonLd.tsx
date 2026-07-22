import type { Menu } from "@/lib/menu";
import { site } from "@/data/site";

/** Serialize a schema.org object into a JSON-LD script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Restaurant / LocalBusiness schema — used on every page via the root layout. */
export function restaurantJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}#restaurant`,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    servesCuisine: ["African", "Rwandan", "Barbecue", "Grill"],
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.neighbourhood}`,
      addressLocality: site.address.city,
      addressRegion: site.address.district,
      addressCountry: site.address.countryCode,
    },
    openingHours: site.hours.schema,
    hasMenu: `${site.url}/menu`,
    acceptsReservations: "True",
    sameAs: [site.socials.instagram, site.socials.facebook, site.socials.tripadvisor],
  };
}

/** Full Menu schema for the /menu page. Items with unknown prices omit `offers`. */
export function menuJsonLd(menu: Menu): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${site.url}/menu#menu`,
    name: `${site.name} Menu`,
    inLanguage: "en",
    hasMenuSection: menu.categories.map((cat) => ({
      "@type": "MenuSection",
      name: cat.name,
      hasMenuItem: cat.items.map((item) => {
        const mi: Record<string, unknown> = {
          "@type": "MenuItem",
          name: item.name,
        };
        if (item.description) mi.description = item.description;
        if (item.priceRwf !== null) {
          mi.offers = {
            "@type": "Offer",
            price: String(item.priceRwf),
            priceCurrency: "RWF",
          };
        }
        return mi;
      }),
    })),
  };
}
