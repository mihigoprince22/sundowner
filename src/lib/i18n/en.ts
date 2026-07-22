/**
 * English UI strings. i18n-ready structure: add rw.ts (Kinyarwanda) and fr.ts
 * (French) with the same shape later, then switch on a locale param.
 * Long-form page copy lives in the page components for now and moves here
 * when translation actually begins.
 */

export const en = {
  nav: {
    home: "Home",
    menu: "Menu",
    events: "Events",
    gallery: "Gallery",
    about: "Our Story",
    contact: "Find Us",
  },
  cta: {
    order: "Order",
    reserve: "Reserve",
    whatsapp: "Chat on WhatsApp",
    call: "Call us",
    seeMenu: "See the menu",
    seeEvents: "What's on",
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
    searchPlaceholder: "Search dishes, drinks…",
    noResults: "Nothing on the menu matches that.",
    noResultsHint: "Try a different word, or clear the filters.",
  },
  newsletter: {
    title: "Don't miss a Friday",
    subtitle: "Event nights, specials and the occasional free round — straight to your inbox.",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    consent: "I'm happy to receive news and offers from Sundowner.",
    submit: "Sign me up",
    success: "You're on the list. See you at golden hour.",
    error: "Something went wrong — try again or just come say hi in person.",
    invalidEmail: "Please enter a valid email address.",
    consentRequired: "Please tick the consent box so we can email you.",
  },
  cookies: {
    message:
      "We use a little bit of analytics to see what's working — no ad tracking, no selling data.",
    accept: "That's fine",
    decline: "No thanks",
    learnMore: "Privacy policy",
  },
  footer: {
    hours: "Hours",
    findUs: "Find us",
    follow: "Follow",
    rights: "All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
  },
} as const;

export type Dictionary = typeof en;
