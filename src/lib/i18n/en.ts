/**
 * English UI strings. i18n-ready structure: add rw.ts (Kinyarwanda) and fr.ts
 * (French) with the same shape later, then switch on a locale param.
 */

export const en = {
  nav: {
    home: "Home",
    menu: "Menu",
    venues: "Venues",
    events: "Events",
    catering: "Catering",
    gallery: "Gallery",
    about: "Our Story",
    contact: "Find Us",
  },
  cta: {
    order: "Pre-Order",
    reserve: "Reserve",
    whatsapp: "Chat on WhatsApp",
    call: "Call Us",
    seeMenu: "Explore Menu",
    seeEvents: "Events & Nights",
    catering: "Inquire About Catering",
  },
  menu: {
    all: "All",
    food: "Food",
    drinks: "Drinks",
    signature: "Signatures",
    veg: "Veg",
    spicy: "Spicy",
    priceOnRequest: "ask",
    pricesNote: "All prices in Rwandan Francs (RWF).",
    unavailable: "Out of stock",
    searchLabel: "Search the menu",
    searchPlaceholder: "Search nyama choma, buffet, soups, cocktails…",
    noResults: "Nothing on the menu matches that filter.",
    noResultsHint: "Try another dish name, or switch venue / category filters.",
  },
  newsletter: {
    title: "Where Good Friends Stay in Touch",
    subtitle:
      "Weekend DJ lineups, BK Arena match-day hospitality, and seasonal grill specials — straight to your inbox.",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    consent: "I'm happy to receive news and event updates from Sundowner.",
    submit: "Join the List",
    success: "You're on the list. See you in the garden at golden hour.",
    error: "Something went wrong — try again or message us on WhatsApp.",
    invalidEmail: "Please enter a valid email address.",
    consentRequired: "Please tick the consent box so we can email you.",
  },
  cookies: {
    message:
      "We use privacy-friendly analytics to improve the site — no ad trackers, no data selling.",
    accept: "Accept",
    decline: "Decline",
    learnMore: "Privacy policy",
  },
  footer: {
    hours: "Opening Hours",
    findUs: "Two Venues",
    follow: "Connect",
    rights: "All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
  },
} as const;

export type Dictionary = typeof en;
