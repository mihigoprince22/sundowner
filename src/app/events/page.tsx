import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { EditorialMediaFrame } from "@/components/ui/EditorialMediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { VenueSwitcher } from "@/components/VenueContext";
import { JsonLd } from "@/components/JsonLd";
import { site, whatsappLink, whatsappMessages } from "@/data/site";
import { getEvents } from "@/lib/data";

export const metadata: Metadata = {
  title: "Events, DJ Nights & Outside Catering",
  description:
    "Weekly programming & private hospitality at Sundowner: Daily 9,000 RWF lunch buffet, Friday Hip-Hop Night, Way Back When Saturdays with DJ Kagz, BK Arena live sports, and full-service Outside Catering.",
  alternates: { canonical: "/events" },
};

function eventsJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "EventSeries",
    name: "Weekend DJ Nights & Daily Buffet at Sundowner Kigali",
    description:
      "Friday Hip-Hop Night, Way Back When Saturdays with DJ Kagz in Kimihurura, and live sports hospitality at Sundowner Sports Cafe inside BK Arena.",
    location: {
      "@type": "Place",
      name: "Sundowner Restaurant",
      address: `${site.address.street}, ${site.address.neighbourhood}, ${site.address.city}, ${site.address.country}`,
    },
    organizer: { "@type": "Organization", name: site.legalName, url: site.url },
  };
}

const cateringPackages = [
  {
    title: "Corporate & Office Lunch Buffets",
    detail:
      "Full Rwandan & East African hot buffet chafing setups delivered and staffed for conferences, NGOs, embassies, and company milestones.",
  },
  {
    title: "Live On-Site Nyama Choma Grill",
    detail:
      "Our pitmasters bring wood-roasted goat leg, ribs, brochettes, fried plantains, and house pilipili straight to your private compound or garden.",
  },
  {
    title: "Private Patio & BK Arena Hospitality",
    detail:
      "Reserve a dedicated section of the Kimihurura garden patio or coordinate pre-show & VIP group dining at Sundowner Sports Cafe inside BK Arena.",
  },
];

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div className="bg-ivory pb-20">
      <header className="header-sunlit border-b border-border-warm px-5 pb-14 pt-14 text-center sm:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
          Weekly Lineup &amp; Hospitality
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-espresso sm:text-6xl">
          Events, DJ Nights &amp;{" "}
          <em className="font-normal italic text-ember">Catering</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[56ch] text-base leading-[1.55] text-muted">
          From the daily 9,000 RWF lunch buffet and live sports on multiscreen
          arrays at BK Arena to Friday Hip-Hop and Way Back When Saturdays with
          DJ Kagz.
        </p>
        <div className="mt-6 flex justify-center">
          <VenueSwitcher size="sm" />
        </div>
      </header>

      {/* Weekly Events Grid */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {events.map((ev) => (
            <Card
              key={ev.id}
              surface="ivory"
              className="flex flex-col overflow-hidden p-0"
            >
              <div className="p-4 pb-0">
                <EditorialMediaFrame
                  src={ev.imageUrl}
                  alt={ev.photoSlotLabel ?? ev.title}
                  slotLabel={
                    ev.photoSlotLabel ?? `Client Photography Slot — ${ev.title}`
                  }
                  category={
                    ev.venue === "bk-arena"
                      ? "BK Arena Concourse"
                      : ev.venue === "both"
                        ? "Both Venues"
                        : "Kimihurura Patio"
                  }
                  aspectClassName="aspect-[16/9]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ember">
                    {ev.schedule}
                  </p>
                  {ev.venue && <Tag tag={ev.venue} />}
                </div>
                <CardTitle className="mt-2">{ev.title}</CardTitle>
                <CardBody>{ev.description}</CardBody>
                <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
                  <Button
                    href="/reservations"
                    variant="amber"
                    size="sm"
                  >
                    Reserve Table
                  </Button>
                  <Button
                    href={whatsappLink(
                      `Hi Sundowner! Tell me more about "${ev.title}".`,
                    )}
                    variant="outline"
                    size="sm"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ask on WhatsApp
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Dedicated Outside Catering & Private Events Hub (#catering) */}
      <section
        id="catering"
        className="scroll-mt-24 border-y border-border-warm bg-sand py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="RDB-Licensed Outside Catering & Private Events"
                title={
                  <>
                    Full-service catering,{" "}
                    <em className="font-normal italic text-ember">
                      anywhere in Kigali
                    </em>
                    .
                  </>
                }
                lede="Planning an office buffet, diplomatic reception, wedding celebration, birthday dinner, or BK Arena group hospitality? Our kitchen and mobile grill crew handle every plate."
              />
            </div>
            <div className="lg:col-span-5">
              <EditorialMediaFrame
                alt="Client Photography Slot — Outside Catering Chafing Dishes & Grill Team"
                slotLabel="Client Photography Slot — Outside Catering & Event Setup"
                category="Outside Catering"
                aspectClassName="aspect-[16/10]"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {cateringPackages.map((pkg) => (
              <Card key={pkg.title} surface="ivory">
                <CardTitle>{pkg.title}</CardTitle>
                <CardBody>{pkg.detail}</CardBody>
              </Card>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-warm bg-ivory p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-xl font-bold text-espresso">
                Direct Catering &amp; Events Desk
              </p>
              <p className="mt-1 text-sm text-muted">
                Call{" "}
                <a
                  href={`tel:${site.phone}`}
                  className="font-semibold text-espresso underline"
                >
                  {site.phoneDisplay}
                </a>{" "}
                /{" "}
                <a
                  href={`tel:${site.secondaryPhone}`}
                  className="font-semibold text-espresso underline"
                >
                  {site.secondaryPhoneDisplay}
                </a>{" "}
                or email{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-espresso underline"
                >
                  {site.email}
                </a>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                href={whatsappLink(whatsappMessages.catering)}
                variant="amber"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Inquire on WhatsApp
              </Button>
              <Button href="/reservations" variant="outline" size="lg">
                Book Group Table
              </Button>
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={eventsJsonLd()} />
    </div>
  );
}
