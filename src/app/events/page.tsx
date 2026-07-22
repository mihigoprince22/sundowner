import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { JsonLd } from "@/components/JsonLd";
import { getEvents } from "@/lib/data";
import { site, whatsappLink, whatsappMessages } from "@/data/site";

export const metadata: Metadata = {
  title: "Events — Friday Hip-Hop & More",
  description:
    "What's on at Sundowner: Friday-night hip-hop, live music through the week, and the famous 9,000 RWF lunch buffet. Kimihurura, Kigali.",
  alternates: { canonical: "/events" },
};

function eventsJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "EventSeries",
    name: "Friday Hip-Hop Night at Sundowner",
    description:
      "Weekly Friday-night hip-hop at Sundowner Bar & Grill, Kimihurura, Kigali.",
    eventSchedule: {
      "@type": "Schedule",
      byDay: "https://schema.org/Friday",
      startTime: "21:00",
      repeatFrequency: "P1W",
    },
    location: {
      "@type": "Place",
      name: site.name,
      address: `${site.address.street}, ${site.address.neighbourhood}, ${site.address.city}, ${site.address.country}`,
    },
    organizer: { "@type": "Organization", name: site.legalName, url: site.url },
  };
}

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <div className="pb-24">
      <header className="hero-glow border-b border-line px-5 pb-14 pt-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
          What&apos;s on
        </p>
        <h1 className="mt-3 font-display text-5xl font-semibold tracking-tight sm:text-6xl">
          The week at <em className="italic text-gold-lt">Sundowner</em>
        </h1>
        <p className="mx-auto mt-4 max-w-[52ch] text-cream-2/85">
          Some things you can set your watch by — the buffet at noon, the grill at
          golden hour, and hip-hop every Friday night.
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {events.map((ev) => (
            <Card key={ev.id} className="flex flex-col overflow-hidden p-0">
              <div className="relative aspect-[16/9]">
                <Image
                  src={ev.imageUrl}
                  alt={ev.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-gold">
                  {ev.schedule}
                </p>
                <CardTitle>{ev.title}</CardTitle>
                <CardBody>{ev.description}</CardBody>
                <div className="mt-auto pt-5">
                  <Button
                    href={whatsappLink(
                      `Hi Sundowner! Tell me more about "${ev.title}".`,
                    )}
                    variant="outline"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    Ask on WhatsApp
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="gradient-sundown mt-14 rounded-2xl p-8 text-center sm:p-12">
          <h2 className="font-display text-3xl font-semibold text-night">
            Planning something bigger?
          </h2>
          <p className="mx-auto mt-2 max-w-[46ch] font-semibold text-night/80">
            Group dinners, birthdays, office nights out — we do outside catering
            too. Talk to us and we&apos;ll set the table.
          </p>
          <div className="mt-6">
            <Button
              href={whatsappLink(whatsappMessages.event)}
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-night text-cream hover:bg-char"
            >
              Plan it on WhatsApp
            </Button>
          </div>
        </div>
      </div>

      <JsonLd data={eventsJsonLd()} />
    </div>
  );
}
