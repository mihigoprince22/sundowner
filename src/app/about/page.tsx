import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { EditorialMediaFrame } from "@/components/ui/EditorialMediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story — Where Good Friends Meet",
  description:
    "Sundowner is one of Kigali's longest-running and most cherished social dining institutions — spanning our open-air garden grill in Kimihurura and Sundowner Sports Cafe inside BK Arena.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-ivory pb-20">
      <header className="header-sunlit border-b border-border-warm px-5 pb-14 pt-14 text-center sm:pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
          Our Story · Kimihurura &amp; BK Arena, Kigali
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-espresso sm:text-6xl">
          Where good friends{" "}
          <em className="font-normal italic text-ember">meet</em>.
        </h1>
      </header>

      <section className="mx-auto max-w-4xl px-5 py-16">
        <p className="font-display text-2xl italic leading-snug tracking-[-0.01em] text-ember sm:text-3xl">
          &ldquo;A sundowner is the first unhurried drink as the afternoon light
          turns warm gold — the moment the day opens into evening.&rdquo;
        </p>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-5 text-base leading-[1.6] text-muted sm:text-lg lg:col-span-7">
            <p>
              Sundowner stands as one of Kigali&apos;s longest-running and most
              deeply cherished social dining institutions. Rooted in warmth,
              generosity, and unpretentious connection, we are an authentic
              all-day hub rather than a closed-off late-night club.
            </p>
            <p>
              In <strong className="text-espresso">Kimihurura</strong>, our
              flagship garden patio welcomes early diners from{" "}
              <strong className="text-espresso">8:00 AM</strong> for Rwandan
              coffee and breakfast, packs the midday tables for our famous{" "}
              <strong className="text-espresso">9,000 RWF lunch buffet</strong>,
              fires up Kigali&apos;s benchmark Kenyan-style wood-roasted{" "}
              <strong className="text-espresso">Nyama Choma</strong>, and carries
              weekends into Friday Hip-Hop Night and{" "}
              <em>Way Back When</em> Saturdays with DJ Kagz.
            </p>
            <p>
              At <strong className="text-espresso">BK Arena in Remera</strong>,{" "}
              <strong className="text-espresso">Sundowner Sports Cafe</strong>{" "}
              brings that same kitchen spirit to East Africa&apos;s premier arena
              concourse — serving daily staff and visitors, live sports fans on
              multiscreen arrays, and international concert &amp; BAL crowds.
            </p>
          </div>

          <div className="lg:col-span-5">
            <EditorialMediaFrame
              alt="Client Photography Slot — Kimihurura Garden Patio Heritage Shot"
              slotLabel="Client Photography Slot — Kimihurura Garden Patio & Acacia Trees"
              category="Timeless Hospitality"
              aspectClassName="aspect-[4/5]"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-border-warm bg-sand px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="What We Stand For"
            title="A timeless dining experience."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Card surface="ivory">
              <CardTitle>Wood fire &amp; craft first</CardTitle>
              <CardBody>
                Slow-roasted Nyama Choma over real embers and fresh daily buffet
                cooking — consistency on the plate is non-negotiable.
              </CardBody>
            </Card>
            <Card surface="ivory">
              <CardTitle>Open-air daytime warmth</CardTitle>
              <CardBody>
                Families at lunch, colleagues over morning coffee, athletes at
                BK Arena, and lifelong regulars at dusk — everyone belongs.
              </CardBody>
            </Card>
            <Card surface="ivory">
              <CardTitle>Beyond our walls</CardTitle>
              <CardBody>
                Through full-service Outside Catering, we bring Sundowner&apos;s
                buffet spreads and live grills to celebrations across Kigali.
              </CardBody>
            </Card>
            <Card surface="ivory">
              <CardTitle>Kigali music &amp; sports culture</CardTitle>
              <CardBody>
                From match-day screenings to Friday Hip-Hop and DJ Kagz&apos;s
                Saturday classics, evenings feel effortless and alive.
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-5 pt-16 text-center">
        <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-espresso sm:text-4xl">
          Pull up a chair in the garden.
        </h2>
        <p className="mx-auto mt-3 max-w-[52ch] text-base leading-[1.55] text-muted">
          Kimihurura Flagship: {site.hours.display}. No dress code, no fuss —
          just genuine Rwandan hospitality.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/reservations" variant="amber" size="lg">
            Reserve a Table
          </Button>
          <Button href="/menu" variant="outline" size="lg">
            Explore the Menu
          </Button>
        </div>
      </section>
    </div>
  );
}
