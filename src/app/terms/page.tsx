import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Sundowner website.",
  alternates: { canonical: "/terms" },
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-16">
      <h1 className="font-display text-4xl font-bold tracking-[-0.02em] text-espresso sm:text-5xl">
        Terms of Use
      </h1>
      <p className="mt-3 text-sm text-muted">Last updated: December 2026</p>

      <div className="mt-10 space-y-8 leading-[1.6] text-muted">
        <section>
          <h2 className="font-display text-2xl font-bold text-espresso">
            Overview
          </h2>
          <p className="mt-3">
            This website is operated by {site.legalName} across Sundowner
            Restaurant ({site.address.street}, {site.address.neighbourhood},{" "}
            {site.address.city}) and Sundowner Sports Cafe (BK Arena, Remera,{" "}
            {site.address.city}). By using this site you agree to these terms.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-espresso">
            Menu, prices &amp; venue availability
          </h2>
          <p className="mt-3">
            All prices are listed in Rwandan Francs (RWF) and include applicable
            taxes unless stated otherwise. Venue availability badges
            (Kimihurura, BK Arena, Both Venues) indicate typical kitchen
            offerings; items and prices may vary on arena event days or sell out
            during service. Items marked &ldquo;ask&rdquo; are confirmed directly
            with your server.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-espresso">
            Reservations, WhatsApp pre-orders &amp; catering
          </h2>
          <p className="mt-3">
            Reservation requests, WhatsApp grill pre-orders, and Outside
            Catering inquiries are finalized once confirmed back by our staff.
            Table dining and takeaway bills are settled directly with Sundowner.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-espresso">
            Intellectual property &amp; governing law
          </h2>
          <p className="mt-3">
            The Sundowner name, official Restaurant &amp; Sports Cafe marks, and
            site content belong to {site.legalName}. These terms are governed by
            the laws of the Republic of Rwanda.
          </p>
        </section>
      </div>
    </div>
  );
}
