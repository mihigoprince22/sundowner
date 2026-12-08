import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Sundowner handles your data.",
  alternates: { canonical: "/privacy" },
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-20 pt-16">
      <h1 className="font-display text-4xl font-bold tracking-[-0.02em] text-espresso sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-muted">Last updated: December 2026</p>

      <div className="mt-10 space-y-8 leading-[1.6] text-muted">
        <section>
          <h2 className="font-display text-2xl font-bold text-espresso">
            Who we are
          </h2>
          <p className="mt-3">
            {site.legalName} (&ldquo;Sundowner&rdquo;, &ldquo;we&rdquo;) operates
            Sundowner Restaurant at {site.address.street},{" "}
            {site.address.neighbourhood}, {site.address.city},{" "}
            {site.address.country}, Sundowner Sports Cafe inside BK Arena
            (Remera, Kigali), and this website. Questions about this policy:
            call{" "}
            <a
              href={`tel:${site.phone}`}
              className="font-semibold text-espresso underline hover:text-ember"
            >
              {site.phoneDisplay}
            </a>
            , email{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-semibold text-espresso underline hover:text-ember"
            >
              {site.email}
            </a>
            , or message us on WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-espresso">
            What we collect
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong className="text-espresso">
                Reservations &amp; Pre-Orders.
              </strong>{" "}
              Your name, phone number, preferred venue, party size, and booking
              time so our team can confirm your table or start your grill order.
            </li>
            <li>
              <strong className="text-espresso">Newsletter signups.</strong>{" "}
              Your email address and consent choice, used only to send Sundowner
              events and hospitality news. You can unsubscribe anytime.
            </li>
            <li>
              <strong className="text-espresso">Analytics.</strong> If you
              accept the analytics notice, we collect anonymised usage
              statistics to understand which pages are most helpful. If you
              decline, no analytics scripts run.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-espresso">
            Your rights
          </h2>
          <p className="mt-3">
            Under Rwanda&apos;s Law No. 058/2021 relating to the protection of
            personal data and privacy, you may request access to, correction of,
            or deletion of your personal data by contacting us via phone, email,
            or WhatsApp.
          </p>
        </section>
      </div>
    </div>
  );
}
