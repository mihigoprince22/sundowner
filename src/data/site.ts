/**
 * Central site configuration — single source of truth for brand details,
 * primary contacts, hours, socials and env-driven settings.
 * Dual-venue specifics live in `src/data/venues.ts`.
 */
import { getVenueById } from "./venues";

const flagship = getVenueById("kimihurura");
const sportsCafe = getVenueById("bk-arena");

export const site = {
  name: "Sundowner",
  legalName: "Sundowner Ltd",
  tagline: "Where Good Friends Meet",
  descriptor: "After Dark | Bar & Grill",
  description:
    "Sundowner is one of Kigali's most cherished social dining institutions — spanning our open-air garden grill & patio in Kimihurura and Sundowner Sports Cafe inside BK Arena. Famous for our daily 9,000 RWF Rwandan lunch buffet, wood-roasted Kenyan-style Nyama Choma, outside catering, live sports, and weekend DJ culture.",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sundowner-one.vercel.app",

  address: {
    street: "KG 625 St #2",
    neighbourhood: "Kimihurura",
    district: "Gasabo",
    city: "Kigali",
    country: "Rwanda",
    countryCode: "RW",
  },

  phone: flagship.contacts.phone,
  phoneDisplay: flagship.contacts.phoneDisplay,
  secondaryPhone: "+250783504455",
  secondaryPhoneDisplay: "+250 783 504 455",
  email: flagship.contacts.email,

  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "250787395868",

  hours: {
    display:
      "Mon–Thu 8:00 AM – 12:00 AM · Fri–Sat 8:00 AM – 1:00 AM · Sun 9:00 AM – 12:00 AM",
    shortDisplay: "Open daily from 8:00 AM (Sun 9:00 AM) till midnight / 1:00 AM",
    schema: ["Mo-Th 08:00-24:00", "Fr-Sa 08:00-01:00", "Su 09:00-24:00"],
  },

  socials: {
    instagram: flagship.contacts.instagramUrl,
    instagramSportsCafe: sportsCafe.contacts.instagramUrl,
    facebook: "https://facebook.com/sundownerkigali",
    tripadvisor:
      "https://www.tripadvisor.com/Restaurant_Review-g293829-d3422165-Reviews-Sundowner-Kigali_Kigali_Province.html",
  },

  mapsUrl: flagship.mapsUrl,

  tableCount: Number(process.env.NEXT_PUBLIC_TABLE_COUNT ?? 30),

  priceRange: "RWF 1,500–80,000 (Daily Buffet 9,000 RWF · Nyama Choma & Grill)",
} as const;

/** Build a WhatsApp click-to-chat URL with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general: "Hi Sundowner! I have a question.",
  reserve:
    "Hi Sundowner! I'd like to reserve a table.\nVenue: Sundowner Restaurant — Kimihurura\nName: ___\nDate: ___\nTime: ___\nParty size: ___",
  order:
    "Hi Sundowner! I'd like to place a pre-order so it's ready off the grill.",
  event:
    "Hi Sundowner! I'd like to inquire about Outside Catering / a Private Event.",
  catering:
    "Hi Sundowner! I'd like a quote for Outside Catering / Private Event hospitality.\nDate: ___\nEstimated guests: ___\nLocation / Venue: ___",
} as const;
