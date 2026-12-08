import type { SundownerLogoVariant } from "@/components/SundownerKineticLogo";

export type VenueId = "kimihurura" | "bk-arena";
export type VenueAvailability = "kimihurura" | "bk-arena" | "both";

export interface VenueScheduleLine {
  days: string;
  hours: string;
}

export interface VenueConfig {
  id: VenueId;
  name: string;
  subBrandLockup: string;
  logoVariant: SundownerLogoVariant;
  pillLabel: string;
  shortName: string;
  eyebrow: string;
  tagline: string;
  heroSummary: string;
  address: {
    line1: string;
    neighbourhood: string;
    district: string;
    city: string;
    country: string;
    countryCode: string;
    full: string;
    landmark?: string;
  };
  contacts: {
    phone: string;
    phoneDisplay: string;
    phoneNote?: string;
    secondaryPhone?: string;
    secondaryPhoneDisplay?: string;
    whatsappNumber: string;
    email: string;
    instagramUrl: string;
    instagramHandle: string;
  };
  hours: {
    badge: string;
    display: string;
    lines: VenueScheduleLine[];
    schema?: string[];
    note?: string;
  };
  mapsUrl: string;
  mapsEmbedUrl: string;
  highlights: string[];
  photoPlaceholderLabel: string;
}

/**
 * Unified Dual-Venue & Sub-Location Registry ("Two Venues, One Spirit").
 * Additional sub-locations, pop-ups, or catering desks can be added by appending
 * an entry here without rewriting layout or page components.
 */
export const venues: ReadonlyArray<VenueConfig> = [
  {
    id: "kimihurura",
    name: "Sundowner Restaurant",
    subBrandLockup: "sundowner RESTAURANT",
    logoVariant: "restaurant",
    pillLabel: "Sundowner Restaurant — Kimihurura",
    shortName: "Kimihurura",
    eyebrow: "Flagship Garden Grill & Patio · Kimihurura",
    tagline: "Where Good Friends Meet — From Morning Garden Light to Golden Hour",
    heroSummary:
      "Kigali's cherished all-day garden sanctuary: morning coffees from 8:00 AM, the daily 9,000 RWF Rwandan lunch buffet, slow-roasted Kenyan-style Nyama Choma, outside catering, and iconic weekend DJ nights.",
    address: {
      line1: "KG 625 St #2",
      neighbourhood: "Kimihurura",
      district: "Gasabo",
      city: "Kigali",
      country: "Rwanda",
      countryCode: "RW",
      full: "KG 625 St #2, Kimihurura, Gasabo, Kigali, Rwanda",
    },
    contacts: {
      phone: "+250787395868",
      phoneDisplay: "+250 787 395 868",
      secondaryPhone: "+250783504455",
      secondaryPhoneDisplay: "+250 783 504 455",
      whatsappNumber:
        process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "250787395868",
      email: "sundownerkgl@gmail.com",
      instagramUrl: "https://www.instagram.com/sundowner.restaurant/",
      instagramHandle: "@sundowner.restaurant",
    },
    hours: {
      badge: "Open Daily from 8:00 AM (Sun 9:00 AM) · Kimihurura Garden Patio",
      display:
        "Mon–Thu 8:00 AM – 12:00 AM · Fri–Sat 8:00 AM – 1:00 AM · Sun 9:00 AM – 12:00 AM",
      lines: [
        { days: "Monday – Thursday", hours: "8:00 AM – 12:00 AM" },
        { days: "Friday – Saturday", hours: "8:00 AM – 1:00 AM" },
        { days: "Sunday", hours: "9:00 AM – 12:00 AM" },
      ],
      schema: ["Mo-Th 08:00-24:00", "Fr-Sa 08:00-01:00", "Su 09:00-24:00"],
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sundowner+Restaurant+KG+625+St+2+Kimihurura+Kigali",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Sundowner%20Restaurant%2C%20KG%20625%20St%20%232%2C%20Kimihurura%2C%20Kigali&output=embed",
    highlights: [
      "All-day outdoor garden patio dining from 8:00 AM",
      "Daily Rwandan & East African Lunch Buffet (9,000 RWF)",
      "Kenyan-style wood-roasted Nyama Choma (goat leg, ribs & sharing platters)",
      "Signature cocktails, Outside Catering & Private Event buyouts",
      "Weekend DJ culture: Friday Hip-Hop Night & Way Back When Saturdays with DJ Kagz",
    ],
    photoPlaceholderLabel:
      "Client Photography Slot — Kimihurura Garden Patio (Wide Angle)",
  },
  {
    id: "bk-arena",
    name: "Sundowner Sports Cafe",
    subBrandLockup: "sundowner SPORTS CAFE",
    logoVariant: "sports-cafe",
    pillLabel: "Sundowner Sports Cafe — BK Arena",
    shortName: "BK Arena",
    eyebrow: "Arena Concourse Venue · BK Arena, Remera",
    tagline: "Match-Day Energy, Express Dining & Live Sports Hospitality",
    heroSummary:
      "Positioned inside BK Arena in Remera adjacent to Amahoro National Stadium — serving daily arena staff and visitors, express lunch buffets, multiscreen live sports broadcasts, and high-volume concert & BAL event hospitality.",
    address: {
      line1: "Inside BK Arena, KG 17 Ave",
      neighbourhood: "Remera",
      district: "Gasabo",
      city: "Kigali",
      country: "Rwanda",
      countryCode: "RW",
      full: "Inside BK Arena, KG 17 Ave, Remera, Kigali, Rwanda",
      landmark: "Adjacent to Amahoro National Stadium",
    },
    contacts: {
      phone: "+250787395868",
      phoneDisplay: "+250 787 395 868",
      phoneNote:
        "Central Sundowner Desk — Direct BK Arena venue desk number to be confirmed",
      whatsappNumber:
        process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "250787395868",
      email: "sundownerkgl@gmail.com",
      instagramUrl: "https://www.instagram.com/sundowner_sportscafe/",
      instagramHandle: "@sundowner_sportscafe",
    },
    hours: {
      badge: "Daily & Event-Day Schedule · BK Arena Concourse, Remera",
      display:
        "Daily & Event-Day Schedule — Aligns with BK Arena administration & event calendars (To Be Confirmed with BK Arena Management)",
      lines: [
        {
          days: "Daily Concourse Service",
          hours: "Aligns with BK Arena campus hours (Schedule TBC)",
        },
        {
          days: "Arena Concerts, BAL & Match Days",
          hours: "Extended pre-show & post-game hospitality",
        },
      ],
      note: "To Be Confirmed with BK Arena Management",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=BK+Arena+KG+17+Ave+Remera+Kigali",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=BK%20Arena%2C%20KG%2017%20Ave%2C%20Remera%2C%20Kigali&output=embed",
    highlights: [
      "Daily dining for BK Arena staff, athletes & campus visitors",
      "Express daily lunch buffet & quick-service grill bites",
      "Prime live sports screening atmosphere on multiscreen arrays",
      "High-volume hospitality for BAL championships, Giants of Africa, concerts & international conferences",
    ],
    photoPlaceholderLabel:
      "Client Photography Slot — BK Arena Sports Cafe Concourse",
  },
];

export const DEFAULT_VENUE_ID: VenueId = "kimihurura";

export function getVenueById(id: VenueId): VenueConfig {
  return venues.find((v) => v.id === id) ?? venues[0];
}

export function venueWhatsappLink(
  message: string,
  venueId: VenueId = DEFAULT_VENUE_ID,
): string {
  const venue = getVenueById(venueId);
  return `https://wa.me/${venue.contacts.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
