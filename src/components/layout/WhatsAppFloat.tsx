"use client";

import { useVenue } from "@/components/VenueContext";
import { venueWhatsappLink } from "@/data/venues";

/** Venue-aware floating WhatsApp click-to-chat launcher, positioned cleanly bottom-right. */
export function WhatsAppFloat() {
  const { venue, venueId } = useVenue();

  return (
    <a
      href={venueWhatsappLink(
        `Hi ${venue.name}! I have a question.`,
        venueId,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${venue.name} on WhatsApp`}
      className="fixed bottom-4 right-4 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-after-dark/25 transition-transform hover:scale-105"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-6 w-6"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.004 4c-6.627 0-12 5.373-12 12 0 2.117.55 4.104 1.512 5.827L4 28l6.335-1.652A11.94 11.94 0 0 0 16.004 28c6.627 0 12-5.373 12-12s-5.373-12-12-12Zm0 2.182c5.423 0 9.818 4.395 9.818 9.818s-4.395 9.818-9.818 9.818a9.77 9.77 0 0 1-4.99-1.362l-.357-.212-3.76.98 1.003-3.665-.233-.372a9.77 9.77 0 0 1-1.5-5.187c0-5.423 4.396-9.818 9.837-9.818Zm-4.29 5.062c-.199 0-.52.074-.793.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487 2.48 1.07 2.985.858 3.523.808.539-.05 1.738-.71 1.983-1.397.246-.686.246-1.274.173-1.397-.075-.124-.273-.198-.57-.347-.298-.148-1.759-.867-2.032-.966-.272-.099-.47-.148-.669.15-.198.297-.767.965-.94 1.163-.174.199-.347.223-.645.075-.297-.15-1.254-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.148-.174.198-.298.297-.496.1-.198.05-.372-.025-.52-.074-.15-.652-1.618-.918-2.205-.242-.532-.489-.545-.669-.552-.173-.008-.371-.008-.57-.008Z" />
      </svg>
    </a>
  );
}
