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
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-16">
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-smoke">Last updated: July 2026</p>

      <div className="mt-10 space-y-8 leading-relaxed text-cream-2/90">
        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">Who we are</h2>
          <p className="mt-3">
            {site.legalName} (&ldquo;Sundowner&rdquo;, &ldquo;we&rdquo;) operates
            the bar &amp; grill at {site.address.street},{" "}
            {site.address.neighbourhood}, {site.address.city}, {site.address.country},
            and this website. Questions about this policy: call{" "}
            <a href={`tel:${site.phone}`} className="text-gold-lt underline">
              {site.phoneDisplay}
            </a>{" "}
            or message us on WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">
            What we collect
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong className="text-cream">Newsletter signups.</strong> Your email
              address and your consent choice, used only to send you Sundowner news,
              events and offers. You can unsubscribe at any time.
            </li>
            <li>
              <strong className="text-cream">Analytics.</strong> If you accept the
              analytics banner, we collect anonymised usage statistics (pages
              visited, device type) to understand what&apos;s working. If you
              decline, no analytics run. We do not use advertising trackers and we
              do not sell data.
            </li>
            <li>
              <strong className="text-cream">Messages you send us.</strong> WhatsApp
              chats and phone calls go directly to our staff and are handled under
              WhatsApp&apos;s own terms.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">
            How long we keep it
          </h2>
          <p className="mt-3">
            Newsletter data is kept until you unsubscribe or ask us to delete it.
            Analytics data is retained in aggregate form only.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">
            Your rights
          </h2>
          <p className="mt-3">
            Under Rwanda&apos;s Law No. 058/2021 on the protection of personal data
            and privacy, you may request access to, correction of, or deletion of
            your personal data. Contact us by phone or WhatsApp and we&apos;ll sort
            it out.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-cream">Cookies</h2>
          <p className="mt-3">
            We use one small piece of local storage to remember your analytics
            choice, and analytics cookies only if you accept them. That&apos;s it.
          </p>
        </section>
      </div>
    </div>
  );
}
