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
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-16">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Terms of Use
      </h1>
      <p className="mt-3 text-sm text-smoke">Last updated: July 2026</p>

      <div className="mt-10 space-y-8 leading-relaxed text-cream-2/90">
        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">The basics</h2>
          <p className="mt-3">
            This website is operated by {site.legalName}, {site.address.street},{" "}
            {site.address.neighbourhood}, {site.address.city},{" "}
            {site.address.country}. By using it you agree to these terms.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">
            Menu, prices &amp; availability
          </h2>
          <p className="mt-3">
            All prices are in Rwandan Francs (RWF) and include applicable taxes
            unless stated otherwise. The menu and prices shown online are kept as
            current as we can make them, but items and prices may change and dishes
            can sell out — what&apos;s confirmed at the table (or by our staff on
            WhatsApp) is what counts. Items marked &ldquo;ask&rdquo; are pending
            price confirmation.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">
            Reservations &amp; enquiries
          </h2>
          <p className="mt-3">
            Reservation requests made by phone or WhatsApp are confirmed by our
            staff. A reservation is only final once we&apos;ve confirmed it back to
            you. Payment for food and drinks happens in person at the venue.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">Content</h2>
          <p className="mt-3">
            The Sundowner name, logo and site content belong to {site.legalName}.
            Don&apos;t reuse them commercially without asking us first.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">Liability</h2>
          <p className="mt-3">
            The site is provided &ldquo;as is&rdquo;. We do our best to keep
            information accurate but accept no liability for decisions made solely
            on the basis of this website. These terms are governed by the laws of
            the Republic of Rwanda.
          </p>
        </section>
      </div>
    </div>
  );
}
