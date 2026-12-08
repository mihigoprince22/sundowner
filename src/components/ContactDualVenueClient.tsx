"use client";

import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { VenueSwitcher, useVenue } from "@/components/VenueContext";
import { site } from "@/data/site";
import { venues, venueWhatsappLink } from "@/data/venues";

export function ContactDualVenueClient() {
  const { venue, venueId, setVenueId } = useVenue();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14">
      <div className="mb-10 flex justify-center">
        <VenueSwitcher size="md" />
      </div>

      {/* Dual-Venue Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {venues.map((v) => {
          const active = v.id === venueId;
          return (
            <Card
              key={v.id}
              surface={active ? "ivory" : "sand"}
              className={`flex flex-col justify-between ${
                active ? "border-amber ring-2 ring-amber/30" : ""
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
                    {v.subBrandLockup}
                  </span>
                  {active ? (
                    <span className="rounded-full bg-amber px-3 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-after-dark">
                      Showing on Map
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setVenueId(v.id)}
                      className="cursor-pointer rounded-full border border-border-strong bg-ivory px-3 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-espresso hover:border-amber"
                    >
                      Show on Map
                    </button>
                  )}
                </div>

                <CardTitle className="mt-2 text-2xl">{v.name}</CardTitle>
                <CardBody className="font-medium text-espresso">
                  {v.address.full}
                  {v.address.landmark ? ` — ${v.address.landmark}` : ""}
                </CardBody>

                <div className="mt-5 rounded-xl border border-border-warm bg-sand/60 p-4">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ember">
                    Opening Hours
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-espresso">
                    {v.hours.lines.map((line) => (
                      <li
                        key={line.days}
                        className="flex flex-wrap justify-between gap-2"
                      >
                        <span className="font-semibold">{line.days}</span>
                        <span className="text-muted">{line.hours}</span>
                      </li>
                    ))}
                  </ul>
                  {v.contacts.phoneNote && (
                    <p className="mt-2 text-xs italic text-muted">
                      {v.contacts.phoneNote}
                    </p>
                  )}
                </div>

                <dl className="mt-5 space-y-2 text-sm">
                  <div className="flex flex-wrap gap-2">
                    <dt className="font-semibold text-espresso">
                      Tel / WhatsApp:
                    </dt>
                    <dd className="text-muted">
                      <a
                        href={`tel:${v.contacts.phone}`}
                        className="underline hover:text-ember"
                      >
                        {v.contacts.phoneDisplay}
                      </a>
                      {v.contacts.secondaryPhone && (
                        <>
                          {" · "}
                          <a
                            href={`tel:${v.contacts.secondaryPhone}`}
                            className="underline hover:text-ember"
                          >
                            {v.contacts.secondaryPhoneDisplay}
                          </a>
                        </>
                      )}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <dt className="font-semibold text-espresso">Email:</dt>
                    <dd>
                      <a
                        href={`mailto:${site.email}`}
                        className="text-muted underline hover:text-ember"
                      >
                        {site.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <dt className="font-semibold text-espresso">Instagram:</dt>
                    <dd>
                      <a
                        href={v.contacts.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-ember underline"
                      >
                        {v.contacts.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border-warm pt-5">
                <Button
                  href={v.mapsUrl}
                  variant="amber"
                  size="sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Google Maps
                </Button>
                <Button
                  href={venueWhatsappLink(
                    `Hi ${v.name}! I'd like directions / booking assistance.`,
                    v.id,
                  )}
                  variant="outline"
                  size="sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </Button>
                <Button href="/reservations" variant="outline" size="sm">
                  Reserve Table
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Synchronized Google Maps Embed */}
      <div className="mt-10 overflow-hidden rounded-3xl border border-border-warm bg-sand shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-warm bg-sand px-5 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-espresso">
            Interactive Map · {venue.pillLabel}
          </p>
          <a
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-ember hover:underline"
          >
            Launch in Google Maps ↗
          </a>
        </div>
        <iframe
          key={venue.id}
          title={`Map showing ${venue.pillLabel}`}
          src={venue.mapsEmbedUrl}
          width="100%"
          height="420"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full border-0"
        />
      </div>
    </div>
  );
}
