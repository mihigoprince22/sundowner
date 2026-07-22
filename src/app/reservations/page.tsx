import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Reservations",
  description:
    "Reserve a table or book a group / event at Sundowner Bar & Grill, Kimihurura, Kigali. Quick request, confirmed by our team — pay in person as always.",
  alternates: { canonical: "/reservations" },
};

export default function ReservationsPage() {
  return (
    <div className="pb-24">
      <header className="hero-glow border-b border-line px-5 pb-14 pt-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
          Reservations
        </p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          Save your <em className="italic text-gold-lt">seat</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[52ch] text-cream-2/85">
          Table for two or the whole crew. Tell us when and we&apos;ll have it
          ready — before the goat ribs run out.
        </p>
      </header>

      <div className="mx-auto mt-12 max-w-2xl px-5">
        <ReservationForm />

        <p className="mt-8 text-center text-sm text-smoke">
          Prefer to call?{" "}
          <a href={`tel:${site.phone}`} className="font-semibold text-gold-lt hover:underline">
            {site.phoneDisplay}
          </a>
          . Open {site.hours.display.toLowerCase()}.
        </p>
      </div>
    </div>
  );
}
