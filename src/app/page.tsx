import Link from "next/link";
import { HomeInteractiveHero } from "@/components/HomeInteractiveHero";
import { HomePreOrderButton } from "@/components/HomePreOrderButton";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { EditorialMediaFrame } from "@/components/ui/EditorialMediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { site, whatsappLink, whatsappMessages } from "@/data/site";
import { getEvents, getSignatureItems } from "@/lib/data";
import { formatRwf } from "@/lib/menu";

export default async function HomePage() {
  const [signatureItems, events] = await Promise.all([
    getSignatureItems(),
    getEvents(),
  ]);

  return (
    <>
      {/* 1. SUNLIT HERO + 2. TWO VENUES, ONE SPIRIT */}
      <HomeInteractiveHero />

      {/* 3. FROM THE GRILL & DAILY BUFFET (#FAF6F0 Warm Sunlit Ivory) */}
      <section className="border-b border-border-warm bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="From the Grill & Daily Buffet"
              title={
                <>
                  Slow-roasted Nyama Choma &amp; Kigali&apos;s{" "}
                  <em className="font-normal italic text-ember">
                    trusted midday spread
                  </em>
                  .
                </>
              }
              lede="Authentic Kenyan-style wood-roasted goat leg and ribs, sizzling platters made for the whole table, and our famous 9,000 RWF daily Rwandan lunch buffet."
            />
            <HomePreOrderButton />
          </div>

          {/* Highlighted 9,000 RWF Daily Buffet + Macro Grill Photo Frame */}
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <Card
              surface="sand"
              className="flex flex-col justify-between lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Tag tag="signature" />
                  <Tag tag="catering" />
                  <Tag tag="both" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-espresso sm:text-3xl">
                  Sundowner Daily Rwandan Lunch Buffet
                </h3>
                <p className="mt-2 font-display text-2xl font-bold text-ember">
                  9,000 RWF{" "}
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    · Served Daily from Midday
                  </span>
                </p>
                <p className="mt-3 max-w-[54ch] text-[0.95rem] leading-[1.55] text-muted">
                  Generous Rwandan and East African daytime hospitality: rich
                  stews, roasted plantains (imizuzu), matoke, fragrant rice,
                  seasonal greens, fresh salads, and vegetarian-friendly dishes.
                  Also available for corporate &amp; private Outside Catering.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/menu#buffet" variant="amber" size="md">
                  View Buffet &amp; Menu
                </Button>
                <Button
                  href={whatsappLink(whatsappMessages.catering)}
                  variant="outline"
                  size="md"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book Catering Buffet
                </Button>
              </div>
            </Card>

            <div className="lg:col-span-5">
              <EditorialMediaFrame
                alt="Client Photography Slot — Signature Nyama Choma Platter (Macro)"
                slotLabel="Client Photography Slot — Signature Nyama Choma Platter (Macro)"
                category="Signature Nyama Choma"
                aspectClassName="h-full min-h-[260px]"
              />
            </div>
          </div>

          {/* Signature Grill & Kitchen Cards */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {signatureItems
              .filter((i) => i.id !== "lunch-buffet")
              .slice(0, 8)
              .map((item) => (
                <Card
                  key={item.id}
                  surface="ivory"
                  className="flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-1.5">
                      <Tag tag="signature" />
                      {item.venue && <Tag tag={item.venue} />}
                    </div>
                    <CardTitle>{item.name}</CardTitle>
                    {item.description && <CardBody>{item.description}</CardBody>}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-border-warm pt-3">
                    <span className="text-base font-bold text-espresso">
                      {item.priceRwf === null
                        ? "ask"
                        : `${formatRwf(item.priceRwf)} RWF`}
                    </span>
                    <Link
                      href="/menu#specialties"
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-ember hover:underline"
                    >
                      Details →
                    </Link>
                  </div>
                </Card>
              ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/menu"
              className="text-sm font-semibold uppercase tracking-[0.16em] text-espresso underline decoration-amber decoration-2 underline-offset-4 hover:text-ember"
            >
              Browse Full 34-Category Menu &amp; Bar List →
            </Link>
            <p className="text-xs text-muted">
              Slow-roasted Nyama Choma takes care — pre-order on WhatsApp so
              your platter lands hot as you arrive.
            </p>
          </div>
        </div>
      </section>

      {/* 4. OUTSIDE CATERING & PRIVATE EVENTS CALLOUT (#EFE6DA Soft Patio Sand) */}
      <section className="border-b border-border-warm bg-sand py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
              Outside Catering &amp; Private Events
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-espresso sm:text-4xl">
              Bring Sundowner&apos;s grill &amp; buffet to your celebration.
            </h2>
            <p className="mt-4 max-w-[58ch] text-base leading-[1.55] text-muted">
              Licensed full-service Outside Catering across Kigali — corporate
              lunches, embassy &amp; NGO receptions, weddings, birthday tables,
              live on-site Nyama Choma grill teams,Kimihurura garden buyouts,
              and high-volume BK Arena hospitality.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                href={whatsappLink(whatsappMessages.catering)}
                variant="amber"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Request Catering Quote
              </Button>
              <Button href="/events#catering" variant="outline" size="lg">
                Explore Catering Packages
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialMediaFrame
              alt="Client Photography Slot — Outside Catering & Private Event Buffet Setup"
              slotLabel="Client Photography Slot — Outside Catering & Private Event Setup"
              category="Catering & Buyouts"
              aspectClassName="aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      {/* 5. DAY-INTO-NIGHT TRANSITION BAND (#FAF6F0 -> #EFE6DA -> #23140E) */}
      <section className="band-day-into-night py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Sunlit to Golden Hour to After Dark"
            title="One daily rhythm, from morning coffee to the final classic."
            lede="Sundowner opens in bright Kimihurura garden sunlight at 8:00 AM and eases naturally into golden-hour platters, arena match screenings, and warm dark-roast weekend DJ nights."
          />

          {/* Three time-of-day chapters */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <Card surface="ivory">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
                8:00 AM – 3:00 PM · Morning &amp; Afternoon
              </p>
              <CardTitle className="mt-2">
                Garden Coffees &amp; 9,000 RWF Buffet
              </CardTitle>
              <CardBody>
                Sunlit acacia-shaded mornings with Rwandan espresso, omelettes,
                working patio tables, and our signature midday lunch buffet
                spread.
              </CardBody>
            </Card>

            <Card surface="sand">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
                5:00 PM – 9:00 PM · Golden Hour
              </p>
              <CardTitle className="mt-2">
                Patio Sundowners &amp; Sizzling Grills
              </CardTitle>
              <CardBody>
                The hour that gave us our name — Stinger and Sundowner Spiced
                cocktails, ice-cold Skol &amp; Virunga, and wood-roasted Nyama
                Choma platters as dusk settles over Kigali.
              </CardBody>
            </Card>

            <Card surface="dark">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
                9:00 PM – Close · After Dark &amp; Match Nights
              </p>
              <CardTitle tone="dark" className="mt-2">
                DJ Culture &amp; Live Arena Sports
              </CardTitle>
              <CardBody tone="dark">
                Multiscreen live sports at BK Arena &amp; Kimihurura, iconic{" "}
                <strong className="text-ivory">Friday Hip-Hop Nights</strong>,
                and{" "}
                <strong className="text-ivory">
                  Way Back When Saturdays with DJ Kagz
                </strong>{" "}
                spinning R&amp;B, Soul &amp; Old School Classics.
              </CardBody>
            </Card>
          </div>

          {/* After Dark Programming Showcase (#23140E Zone) */}
          <div className="mt-16 rounded-3xl border border-ivory/15 bg-after-dark/95 p-6 text-ivory shadow-xl sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
                  After Dark | Bar &amp; Grill · Weekly Programming
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ivory sm:text-3xl">
                  Weekend DJ Nights &amp; BK Arena Match Days
                </h3>
              </div>
              <Button href="/events" variant="outlineDark" size="md">
                Full Weekly Lineup
              </Button>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {events.map((ev) => (
                <Card
                  key={ev.id}
                  surface="dark"
                  className="flex flex-col justify-between p-5"
                >
                  <div>
                    <EditorialMediaFrame
                      src={ev.imageUrl}
                      alt={ev.photoSlotLabel ?? ev.title}
                      slotLabel={ev.photoSlotLabel ?? `Client Photography Slot — ${ev.title}`}
                      category={
                        ev.venue === "bk-arena"
                          ? "BK Arena"
                          : ev.venue === "both"
                            ? "Both Venues"
                            : "Kimihurura"
                      }
                      tone="dark"
                      aspectClassName="aspect-[16/10]"
                    />
                    <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-amber">
                      {ev.schedule}
                    </p>
                    <h4 className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-ivory">
                      {ev.title}
                    </h4>
                    <p className="mt-2 text-xs leading-[1.55] text-ivory/75">
                      {ev.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-ivory/12 pt-6 sm:flex-row sm:items-center">
              <p className="text-sm text-ivory/80">
                <strong className="text-amber">{site.tagline}</strong> ·{" "}
                {site.address.street}, {site.address.neighbourhood} &amp; BK
                Arena, Remera · {site.phoneDisplay}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/reservations" variant="amber" size="md">
                  Reserve Your Table
                </Button>
                <Button
                  href={whatsappLink(whatsappMessages.general)}
                  variant="outlineDark"
                  size="md"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
