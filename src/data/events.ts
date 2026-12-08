import type { VenueAvailability } from "./venues";

/**
 * Verified recurring & hospitality programming across Kimihurura & BK Arena.
 */
export type SundownerEvent = {
  id: string;
  title: string;
  /** ISO date-time for one-off events; null for recurring ones. */
  datetime: string | null;
  /** Human schedule line for recurring events, e.g. "Every Friday · 9:00 PM – 1:00 AM". */
  schedule: string | null;
  description: string;
  imageUrl: string;
  isRecurring: boolean;
  venue?: VenueAvailability;
  photoSlotLabel?: string;
};

export const events: SundownerEvent[] = [
  {
    id: "lunch-buffet",
    title: "Daily Rwandan Lunch Buffet — 9,000 RWF",
    datetime: null,
    schedule: "Every Day · 12:00 PM – 3:30 PM",
    description:
      "Kigali's beloved midday spread: traditional Rwandan & East African dishes, stews, plantains, greens, salads, and vegetarian-friendly options. Outside Catering also available for offices and private gatherings.",
    imageUrl: "/images/events/lunch-buffet.svg",
    isRecurring: true,
    venue: "both",
    photoSlotLabel: "Client Photography Slot — Daily 9,000 RWF Rwandan Lunch Buffet",
  },
  {
    id: "friday-hiphop",
    title: "Friday Hip-Hop Night",
    datetime: null,
    schedule: "Every Friday · 9:00 PM – 1:00 AM",
    description:
      "The Friday tradition that defined Kimihurura evenings. Wood-roasted Nyama Choma off the grill, signature cocktails on the patio, and Kigali's finest hip-hop selectors after dark.",
    imageUrl: "/images/events/friday-hiphop.svg",
    isRecurring: true,
    venue: "kimihurura",
    photoSlotLabel: "Client Photography Slot — Friday Hip-Hop Night Atmosphere",
  },
  {
    id: "way-back-when-saturday",
    title: "Way Back When Saturdays with DJ Kagz",
    datetime: null,
    schedule: "Every Saturday · 8:30 PM – 1:00 AM",
    description:
      "Timeless R&B, Soul, 90s/2000s throwbacks, and Old School Classics curated by DJ Kagz under the warm lights of the Kimihurura garden.",
    imageUrl: "/images/events/live-music.svg",
    isRecurring: true,
    venue: "kimihurura",
    photoSlotLabel: "Client Photography Slot — Way Back When Saturday DJ Night",
  },
  {
    id: "bk-arena-match-nights",
    title: "Live Sports & BK Arena Event Hospitality",
    datetime: null,
    schedule: "Daily & Arena Event Days · BK Arena, Remera",
    description:
      "Multiscreen live football & basketball broadcasts alongside high-energy pre-show and post-game dining for Basketball Africa League (BAL), Giants of Africa, concerts, and international conferences.",
    imageUrl: "/images/gallery/venue-02.svg",
    isRecurring: true,
    venue: "bk-arena",
    photoSlotLabel: "Client Photography Slot — BK Arena Sports Cafe Concourse",
  },
];
