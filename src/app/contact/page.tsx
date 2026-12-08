import type { Metadata } from "next";
import { ContactDualVenueClient } from "@/components/ContactDualVenueClient";

export const metadata: Metadata = {
  title: "Find Us — Kimihurura Flagship & BK Arena Sports Cafe",
  description:
    "Visit Sundowner Restaurant (KG 625 St #2, Kimihurura — open from 8:00 AM) or Sundowner Sports Cafe (Inside BK Arena, KG 17 Ave, Remera). Call +250 787 395 868 or message us on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-ivory pb-20">
      <header className="header-sunlit border-b border-border-warm px-5 pb-14 pt-14 text-center sm:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
          Two Kigali Addresses · Direct Contacts
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-espresso sm:text-6xl">
          Find <em className="font-normal italic text-ember">Sundowner</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[54ch] text-base leading-[1.55] text-muted">
          Join us under the acacia trees in Kimihurura or inside BK Arena in
          Remera — switch locations below for hours, contacts, and live maps.
        </p>
      </header>

      <ContactDualVenueClient />
    </div>
  );
}
