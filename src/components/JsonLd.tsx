import { site } from "@/data/site";
import { getVenueById } from "@/data/venues";
import type { Menu } from "@/lib/menu";

/** Serialize a schema.org object into a JSON-LD script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Dual-Venue Restaurant / LocalBusiness schema — included via root layout. */
export function restaurantJsonLd(): Record<string, unknown> {
  const flagship = getVenueById("kimihurura");
  const arena = getVenueById("bk-arena");

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${site.url}#restaurant`,
    name: flagship.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    servesCuisine: ["Rwandan", "East African", "Nyama Choma", "Barbecue", "Grill"],
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${flagship.address.line1}, ${flagship.address.neighbourhood}`,
      addressLocality: flagship.address.city,
      addressRegion: flagship.address.district,
      addressCountry: flagship.address.countryCode,
    },
    openingHours: site.hours.schema,
    hasMenu: `${site.url}/menu`,
    acceptsReservations: "True",
    department: [
      {
        "@type": "Restaurant",
        name: arena.name,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${arena.address.line1}, ${arena.address.neighbourhood}`,
          addressLocality: arena.address.city,
          addressRegion: arena.address.district,
          addressCountry: arena.address.countryCode,
        },
        sameAs: [arena.contacts.instagramUrl],
      },
    ],
    sameAs: [
      site.socials.instagram,
      site.socials.instagramSportsCafe,
      site.socials.facebook,
      site.socials.tripadvisor,
    ],
  };
}

/** Full Menu schema for the /menu page. Items with unknown prices omit `offers`. */
export function menuJsonLd(menu: Menu): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${site.url}/menu#menu`,
    name: `${site.name} Dual-Venue Menu`,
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
