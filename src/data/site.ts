/**
 * Central site configuration — single source of truth for contact details,
 * hours, socials and env-driven settings. Change values here (or in .env)
 * and they propagate everywhere: header, footer, contact page, JSON-LD.
 */

export const site = {
  name: "Sundowner",
  legalName: "Sundowner Ltd",
  tagline: "Fire. Flavour. After dark.",
  description:
    "Sundowner is Kimihurura's legendary bar & grill — Kigali's best nyama choma, cold beers, cocktails and Friday-night hip-hop, from golden hour to last call.",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sundowner.rw",

  address: {
    street: "KG 625 St",
    neighbourhood: "Kimihurura",
    district: "Gasabo",
    city: "Kigali",
    country: "Rwanda",
    countryCode: "RW",
  },

  // Tap-to-call number (no spaces) and human-readable form.
  phone: "+250787395868",
  phoneDisplay: "+250 787 395 868",

  // WhatsApp number in international format without "+" (wa.me format).
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "250787395868",

  hours: {
    /** Shown to humans */
    display: "Open daily · 11:00 AM – late (weekends to ~1:00 AM)",
    /** Schema.org openingHours — conservative "late" = midnight weekdays, 1AM weekends. Confirm with owner. */
    schema: ["Mo-Th 11:00-24:00", "Fr-Sa 11:00-01:00", "Su 11:00-24:00"],
  },

  socials: {
    // Placeholder handles — confirm/replace with the real accounts.
    instagram: "https://instagram.com/sundowner.kigali",
    facebook: "https://facebook.com/sundownerkigali",
    tripadvisor:
      "https://www.tripadvisor.com/Restaurant_Review-g293829-d3422165-Reviews-Sundowner-Kigali_Kigali_Province.html",
  },

  /** Google Maps link — no API key needed. */
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Sundowner+Bar+%26+Grill%2C+KG+625+St%2C+Kimihurura%2C+Kigali",

  /**
   * Number of physical tables. Used from Phase 3 onward to generate/validate
   * table QR codes. Single configurable value — set NEXT_PUBLIC_TABLE_COUNT
   * in .env to change it.
   */
  tableCount: Number(process.env.NEXT_PUBLIC_TABLE_COUNT ?? 30),

  priceRange: "RWF 1,000–25,000 (grill & kitchen)",
} as const;

/** Build a WhatsApp click-to-chat URL with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general: "Hi Sundowner! I have a question.",
  reserve:
    "Hi Sundowner! I'd like to reserve a table. Name: ___ · Date: ___ · Time: ___ · Party size: ___",
  order: "Hi Sundowner! I'd like to place an order.",
  event: "Hi Sundowner! I'd like to ask about an event.",
} as const;
