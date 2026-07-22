import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { site, whatsappLink, whatsappMessages } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Find Us",
  description:
    "Find Sundowner Bar & Grill: KG 625 St, Kimihurura, Kigali. Open daily 11 AM till late. Call +250 787 395 868 or chat on WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pb-24">
      <header className="hero-glow border-b border-line px-5 pb-14 pt-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
          Contact · Find us
        </p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          Come find the <em className="italic text-gold-lt">fire</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[48ch] text-cream-2/85">
          Kimihurura knows the way. If you don&apos;t yet — here&apos;s everything.
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardTitle>Address</CardTitle>
            <CardBody>
              {site.address.street}, {site.address.neighbourhood},{" "}
              {site.address.district}, {site.address.city}, {site.address.country}
            </CardBody>
            <div className="mt-5">
              <Button
                href={site.mapsUrl}
                variant="gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </Button>
            </div>
          </Card>

          <Card>
            <CardTitle>Hours</CardTitle>
            <CardBody>
              {site.hours.display}
              <br />
              Lunch buffet every day from midday — 9,000 RWF.
            </CardBody>
          </Card>

          <Card>
            <CardTitle>Call or WhatsApp</CardTitle>
            <CardBody>
              Fastest way to reach us for reservations, group bookings and
              catering.
            </CardBody>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={`tel:${site.phone}`} variant="outline">
                {site.phoneDisplay}
              </Button>
              <Button
                href={whatsappLink(whatsappMessages.general)}
                variant="ember"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </Button>
            </div>
          </Card>

          <Card>
            <CardTitle>Reservations</CardTitle>
            <CardBody>
              Table for two or the whole crew — message us with your name, date,
              time and party size and we&apos;ll confirm right back. Online
              booking is coming soon.
            </CardBody>
            <div className="mt-5">
              <Button
                href={whatsappLink(whatsappMessages.reserve)}
                variant="gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                Reserve via WhatsApp
              </Button>
            </div>
          </Card>
        </div>

        {/* Map embed — plain Google Maps iframe, no API key required. */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-line">
          <iframe
            title="Map showing Sundowner Bar & Grill, Kimihurura, Kigali"
            src="https://www.google.com/maps?q=Sundowner%20Bar%20%26%20Grill%2C%20KG%20625%20St%2C%20Kimihurura%2C%20Kigali&output=embed"
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
