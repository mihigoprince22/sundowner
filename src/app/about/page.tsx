import type { Metadata } from "next";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { site, whatsappLink, whatsappMessages } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Sundowner is a Kigali institution — a Kimihurura bar & grill famous for the city's best nyama choma and a dance floor that fills as the sun goes down.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pb-24">
      <header className="hero-glow border-b border-line px-5 pb-14 pt-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
          Our Story · Kimihurura, Kigali
        </p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          The name is the <em className="italic text-gold-lt">promise</em>.
        </h1>
      </header>

      <section className="mx-auto max-w-3xl px-5 py-16">
        <p className="font-display text-2xl italic leading-snug text-gold-lt sm:text-3xl">
          A &ldquo;sundowner&rdquo; is the first drink as the sky turns gold — the
          moment the day loosens into the evening.
        </p>
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-cream-2/90">
          <p>
            That moment is the whole brand. Sundowner owns the transition: cold
            beers and grilled goat while the light is still warm, smoke rising off
            the fire at dusk, a full floor and hip-hop by midnight.
          </p>
          <p>
            It&apos;s not a restaurant that happens to have a bar, or a club that
            happens to serve food — it&apos;s the one room in Kimihurura built for
            the entire arc of a great night, from first plate to last song.
          </p>
          <p>
            Everybody knows Sundowner. It&apos;s been here for years — the place
            you end up when you want the night to keep going, and the place you
            plan the whole evening around. The nyama choma has a reputation of its
            own: goat ribs off the open flame that people rate among the best in
            Kigali, backed by a lunch buffet that packs the daytime seats.
          </p>
        </div>
      </section>

      <section className="border-t border-line px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="What we stand for"
            title="Warm before it's cool."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardTitle>Fire &amp; flavour first</CardTitle>
              <CardBody>
                The grill is the heart of the house. Consistency on the plate is
                non-negotiable.
              </CardBody>
            </Card>
            <Card>
              <CardTitle>Everyone&apos;s welcome</CardTitle>
              <CardBody>
                Locals, expats, families at lunch, friends at midnight — one room,
                many reasons to be there.
              </CardBody>
            </Card>
            <Card>
              <CardTitle>The night belongs to the guest</CardTitle>
              <CardBody>
                Music, energy and hospitality exist to make people stay, dance,
                and come back.
              </CardBody>
            </Card>
            <Card>
              <CardTitle>Respect the legacy</CardTitle>
              <CardBody>
                An iconic name is earned nightly, not inherited. We refuse to
                coast.
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-t border-line px-5 py-16 text-center">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">
          Come see for yourself.
        </h2>
        <p className="mx-auto mt-3 max-w-[40ch] text-cream-2/85">
          {site.hours.display}. No dress code, no fuss — just get here before the
          goat ribs run out.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/menu" variant="gold" size="lg">
            See the menu
          </Button>
          <Button
            href={whatsappLink(whatsappMessages.reserve)}
            variant="ember"
            size="lg"
            target="_blank"
            rel="noopener noreferrer"
          >
            Reserve a table
          </Button>
        </div>
      </section>
    </div>
  );
}
