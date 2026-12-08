import type { Metadata } from "next";
import { ReservationForm } from "@/components/ReservationForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Reservations — Kimihurura Garden & BK Arena",
  description:
    "Reserve a table, group dinner, or private event at Sundowner Restaurant (Kimihurura) or Sundowner Sports Cafe (BK Arena, Remera). Quick online request with instant WhatsApp confirmation.",
  alternates: { canonical: "/reservations" },
};

export default function ReservationsPage() {
  return (
    <div className="bg-ivory pb-20">
      <header className="header-sunlit border-b border-border-warm px-5 pb-14 pt-14 text-center sm:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
          Table &amp; Group Bookings
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-espresso sm:text-6xl">
          Save your <em className="font-normal italic text-ember">table</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[54ch] text-base leading-[1.55] text-muted">
          Whether it&apos;s lunch in our Kimihurura garden, Friday Hip-Hop, Way
          Back When Saturday, or match day at BK Arena — tell us when you&apos;re
          arriving.
        </p>
      </header>

      <div className="mx-auto mt-12 max-w-2xl px-5">
        <ReservationForm />

        <p className="mt-8 text-center text-sm leading-[1.55] text-muted">
          Prefer to speak directly? Call{" "}
          <a
            href={`tel:${site.phone}`}
            className="font-semibold text-espresso underline hover:text-ember"
          >
            {site.phoneDisplay}
          </a>{" "}
          or{" "}
          <a
            href={`tel:${site.secondaryPhone}`}
            className="font-semibold text-espresso underline hover:text-ember"
          >
            {site.secondaryPhoneDisplay}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
