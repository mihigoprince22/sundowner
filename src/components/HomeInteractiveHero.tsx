"use client";

import { SundownerKineticLogo } from "@/components/SundownerKineticLogo";
import { usePreOrder } from "@/components/PreOrderModal";
import { Button } from "@/components/ui/Button";
import { EditorialMediaFrame } from "@/components/ui/EditorialMediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VenueSwitcher, useVenue } from "@/components/VenueContext";
import { venues, venueWhatsappLink } from "@/data/venues";
import { en } from "@/lib/i18n/en";

export function HomeInteractiveHero() {
  const { venue, venueId, setVenueId } = useVenue();
  const { openPreOrder } = usePreOrder();

  return (
    <>
      {/* 1. SUNLIT HERO SECTION (#FAF6F0 with Warm Ambient Aura) */}
      <section className="hero-sunlit relative overflow-hidden border-b border-border-warm">
        <div className="relative z-10 mx-auto flex min-h-[82svh] max-w-6xl flex-col items-center justify-center px-5 py-20 text-center sm:py-24">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
            {venue.eyebrow}
          </p>

          {/* Isolated Hyper-Motion SVG Logo (CLS = 0, fixed aspect ratio & height) */}
          <div className="mt-6 flex items-center justify-center">
            <h1 className="sr-only">
              {venue.name} — {venue.tagline}
            </h1>
            <SundownerKineticLogo
              variant={venue.logoVariant}
              theme="light"
              animateOnMount
              replayOnHover
              className="h-20 sm:h-24 md:h-28"
            />
          </div>

          {/* Interactive Global Venue Switcher Pill */}
          <div className="mt-8">
            <VenueSwitcher size="md" />
          </div>

          <p className="mt-7 font-display text-xl italic tracking-[-0.01em] text-espresso sm:text-2xl">
            &ldquo;{venue.tagline}&rdquo;
          </p>

          <p className="mt-4 max-w-[58ch] text-base leading-[1.55] text-muted sm:text-lg">
            {venue.heroSummary}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/reservations" variant="amber" size="lg">
              {en.cta.reserve}
            </Button>
            <Button href="/menu" variant="espresso" size="lg">
              {en.cta.seeMenu}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => openPreOrder()}
            >
              WhatsApp Pre-Order
            </Button>
          </div>

          {/* Accurate Venue Hours Pill */}
          <div className="mt-9 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-border-warm bg-ivory/85 px-4 py-2 text-xs font-semibold text-espresso shadow-2xs">
            <span
              className="h-2 w-2 rounded-full bg-amber"
              aria-hidden="true"
            />
            <span>{venue.hours.badge}</span>
          </div>
        </div>
      </section>

      {/* 2. TWO VENUES, ONE SPIRIT (#EFE6DA Soft Patio Sand) */}
      <section
        id="venues"
        className="scroll-mt-20 border-b border-border-warm bg-sand py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Two Venues · One Spirit"
            title={
              <>
                From our sunlit Kimihurura garden to{" "}
                <em className="font-normal italic text-ember">BK Arena</em>.
              </>
            }
            lede="One enduring Kigali hospitality institution across two distinct addresses — switch active venues anytime to tailor hours, directions, reservations, and WhatsApp pre-orders."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {venues.map((v) => {
              const isSelected = v.id === venueId;
              return (
                <article
                  key={v.id}
                  className={`flex flex-col justify-between rounded-3xl border bg-ivory p-6 transition-all sm:p-8 ${
                    isSelected
                      ? "border-amber ring-2 ring-amber/30 shadow-md"
                      : "border-border-warm shadow-2xs"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ember">
                        {v.subBrandLockup}
                      </span>
                      {isSelected ? (
                        <span className="rounded-full bg-amber px-3 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-after-dark">
                          Active Venue
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setVenueId(v.id)}
                          className="cursor-pointer rounded-full border border-border-strong bg-sand/70 px-3 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-espresso hover:border-amber"
                        >
                          Switch Here
                        </button>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-espresso sm:text-3xl">
                      {v.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-muted">
                      {v.address.full}
                      {v.address.landmark ? ` (${v.address.landmark})` : ""}
                    </p>

                    <EditorialMediaFrame
                      alt={v.photoPlaceholderLabel}
                      slotLabel={v.photoPlaceholderLabel}
                      category={v.shortName}
                      aspectClassName="aspect-[16/9]"
                      className="mt-5"
                    />

                    {/* Verified Opening Hours Breakdown */}
                    <div className="mt-5 rounded-2xl border border-border-warm bg-sand/55 p-4">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ember">
                        Operating Hours
                      </p>
                      <dl className="mt-2 space-y-1 text-xs leading-[1.55] sm:text-sm">
                        {v.hours.lines.map((line) => (
                          <div
                            key={line.days}
                            className="flex flex-wrap justify-between gap-2"
                          >
                            <dt className="font-semibold text-espresso">
                              {line.days}
                            </dt>
                            <dd className="text-muted">{line.hours}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <ul className="mt-5 space-y-2 text-sm leading-[1.55] text-muted">
                      {v.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-border-warm pt-5">
                    <Button
                      href={v.mapsUrl}
                      variant="amber"
                      size="sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Maps
                    </Button>
                    <Button
                      href={v.contacts.instagramUrl}
                      variant="outline"
                      size="sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {v.contacts.instagramHandle}
                    </Button>
                    <Button
                      href={venueWhatsappLink(
                        `Hi ${v.name}! I'd like to inquire about visiting ${v.shortName}.`,
                        v.id,
                      )}
                      variant="outline"
                      size="sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp Desk
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
