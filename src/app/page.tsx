import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { events } from "@/data/events";
import { formatRwf, signatureItems } from "@/lib/menu";
import { en } from "@/lib/i18n/en";
import { site, whatsappLink, whatsappMessages } from "@/data/site";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero-glow relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="absolute bottom-[-38%] left-1/2 aspect-square w-[min(760px,120vw)] -translate-x-1/2 rounded-full opacity-55 blur-md"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, #F4C46A 0%, #EBA43B 30%, #C1440E 62%, transparent 72%)",
          }}
        />
        <div className="relative z-10 mx-auto flex min-h-[88svh] max-w-6xl flex-col items-center justify-center px-5 py-24 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Bar &amp; Grill · Kimihurura, Kigali
          </p>
          <h1 className="mt-4 font-display text-[clamp(64px,14vw,160px)] font-semibold leading-[0.9] tracking-tighter">
            Sun<em className="italic text-gold-lt">downer</em>
          </h1>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.42em] text-cream-2 sm:text-lg">
            Fire · Flavour · After Dark
          </p>
          <p className="mt-8 max-w-[46ch] text-lg leading-relaxed text-cream-2/90">
            Pull up a chair. The grill&apos;s already going. Kigali&apos;s best nyama
            choma, cold beers, and a floor that fills up as the sun goes down.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button href="/menu" variant="gold" size="lg">
              {en.cta.seeMenu}
            </Button>
            <Button
              href={whatsappLink(whatsappMessages.reserve)}
              variant="ember"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {en.cta.reserve}
            </Button>
            <Button href={`tel:${site.phone}`} variant="outline" size="lg">
              {en.cta.call}
            </Button>
          </div>
          <p className="mt-10 text-xs uppercase tracking-[0.2em] text-smoke">
            {site.hours.display}
          </p>
        </div>
      </section>

      {/* SIGNATURES */}
      <section className="border-b border-line py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="From the grill"
            title={
              <>
                The plates that made the <em className="italic text-gold-lt">name</em>.
              </>
            }
            lede="Goat ribs off the open flame, whole grilled tilapia, platters made for sharing — and the passion juice our regulars won't leave without."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {signatureItems.slice(0, 8).map((item) => (
              <Card key={item.id} className="flex flex-col justify-between">
                <div>
                  <CardTitle>{item.name}</CardTitle>
                  {item.description && <CardBody>{item.description}</CardBody>}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-display text-lg font-semibold text-gold-lt">
                    {item.priceRwf === null ? "ask" : `${formatRwf(item.priceRwf)} RWF`}
                  </span>
                  <Tag tag="signature" />
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/menu"
              className="font-semibold text-gold-lt underline-offset-4 hover:underline"
            >
              See the full menu →
            </Link>
          </div>
        </div>
      </section>

      {/* THE ARC OF THE NIGHT */}
      <section className="border-b border-line py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Day into night"
            title="Built for the entire arc of a great night."
            lede="Not a restaurant that happens to have a bar. Not a club that happens to serve food. One room in Kimihurura, from first plate to last song."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            <Card>
              <p className="font-display text-sm text-gold">12 PM — Lunch</p>
              <CardTitle>The buffet</CardTitle>
              <CardBody>
                The famous 9,000 RWF midday spread. Help yourself, then go back for
                seconds.
              </CardBody>
            </Card>
            <Card>
              <p className="font-display text-sm text-gold">6 PM — Golden hour</p>
              <CardTitle>The sundowner</CardTitle>
              <CardBody>
                First drinks as the sky turns gold, smoke rising off the grill.
                Golden hour hits different here.
              </CardBody>
            </Card>
            <Card>
              <p className="font-display text-sm text-gold">11 PM — After dark</p>
              <CardTitle>The floor</CardTitle>
              <CardBody>
                Friday hip-hop, a full dance floor, and a kitchen that keeps up.
                The night everyone remembers.
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* EVENTS TEASER */}
      <section className="border-b border-line py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="What's on"
              title={
                <>
                  Friday. Hip-hop. Goat ribs.{" "}
                  <em className="italic text-gold-lt">You know the move.</em>
                </>
              }
            />
            <Button href="/events" variant="outline">
              {en.cta.seeEvents}
            </Button>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {events.map((ev) => (
              <Card key={ev.id} className="overflow-hidden p-0">
                <div className="relative aspect-[16/9]">
                  <Image
                    src={ev.imageUrl}
                    alt={ev.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-gold">
                    {ev.schedule}
                  </p>
                  <CardTitle>{ev.title}</CardTitle>
                  <CardBody>{ev.description}</CardBody>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION / CTA BAND */}
      <section className="gradient-sundown">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold text-night sm:text-4xl">
              Where the day ends and the night begins.
            </h2>
            <p className="mt-3 max-w-[50ch] font-semibold text-night/80">
              {site.address.street}, {site.address.neighbourhood}, {site.address.city}{" "}
              · {site.hours.display}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              href={site.mapsUrl}
              variant="outline"
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="border-night/40 text-night hover:border-night hover:text-night"
            >
              Get directions
            </Button>
            <Button
              href={whatsappLink(whatsappMessages.general)}
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-night text-cream hover:bg-char"
            >
              {en.cta.whatsapp}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
