/**
 * Static events data for Phase 1. Moves to Supabase in Phase 2.
 * Recurring events (isRecurring) render with their schedule line instead of a date.
 */

export type SundownerEvent = {
  id: string;
  title: string;
  /** ISO date-time for one-off events; null for recurring ones. */
  datetime: string | null;
  /** Human schedule line for recurring events, e.g. "Every Friday · 9 PM till late". */
  schedule: string | null;
  description: string;
  imageUrl: string;
  isRecurring: boolean;
};

export const events: SundownerEvent[] = [
  {
    id: "friday-hiphop",
    title: "Friday Hip-Hop Night",
    datetime: null,
    schedule: "Every Friday · from 9 PM till late",
    description:
      "The one that made the name. The grill keeps going, the DJ takes over, and the floor fills up. Friday. Hip-hop. Goat ribs. You know the move.",
    imageUrl: "/images/events/friday-hiphop.svg",
    isRecurring: true,
  },
  {
    id: "lunch-buffet",
    title: "Lunch Buffet — 9,000 RWF",
    datetime: null,
    schedule: "Every day · from midday until it's gone",
    description:
      "The famous midday spread. Rice, stews, sauces, greens and more — help yourself, then go back for seconds. The best-value lunch in Kimihurura.",
    imageUrl: "/images/events/lunch-buffet.svg",
    isRecurring: true,
  },
  {
    id: "live-music-week",
    title: "Live Music Through the Week",
    datetime: null,
    schedule: "Weeknights · from sundown",
    description:
      "Cold beers, plates off the grill, and live music as the sky turns gold. Golden hour hits different here.",
    imageUrl: "/images/events/live-music.svg",
    isRecurring: true,
  },
];
