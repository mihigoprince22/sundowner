"use client";

import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SundownerKineticLogo } from "@/components/SundownerKineticLogo";
import { useVenue } from "@/components/VenueContext";
import { site, whatsappLink, whatsappMessages } from "@/data/site";
import { getVenueById } from "@/data/venues";
import { en } from "@/lib/i18n/en";

export function Footer() {
  const { venue } = useVenue();
  const flagship = getVenueById("kimihurura");
  const arena = getVenueById("bk-arena");

  return (
    <footer className="theme-after-dark border-t border-ivory/12 bg-after-dark text-ivory">
      {/* Newsletter band */}
      <div className="border-b border-ivory/12">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
              {site.tagline}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ivory sm:text-3xl">
              {en.newsletter.title}
            </h2>
            <p className="mt-2 max-w-[48ch] text-sm leading-[1.55] text-ivory/75">
              {en.newsletter.subtitle}
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Main dual-venue footer */}
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <SundownerKineticLogo
            variant={venue.logoVariant}
            theme="dark"
            animateOnMount={false}
            replayOnHover
            className="h-11"
          />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-amber">
            {site.descriptor}
          </p>
          <p className="mt-2 max-w-[32ch] text-sm leading-[1.55] text-ivory/75">
            {site.tagline} — A timeless Kigali dining experience across our
            Kimihurura garden patio and BK Arena concourse cafe.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
            Kimihurura Flagship
          </h3>
          <address className="mt-3 text-sm not-italic leading-[1.55] text-ivory/85">
            <a
              href={flagship.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber"
            >
              {flagship.address.line1}, {flagship.address.neighbourhood},
              <br />
              {flagship.address.district}, {flagship.address.city}
            </a>
          </address>
          <ul className="mt-3 space-y-1 text-xs leading-[1.55] text-ivory/75">
            <li>Mon–Thu: 8:00 AM – 12:00 AM</li>
            <li>Fri–Sat: 8:00 AM – 1:00 AM</li>
            <li>Sun: 9:00 AM – 12:00 AM</li>
          </ul>
          <p className="mt-2 text-xs font-semibold text-amber">
            Daily Lunch Buffet · 9,000 RWF
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
            BK Arena Sports Cafe
          </h3>
          <address className="mt-3 text-sm not-italic leading-[1.55] text-ivory/85">
            <a
              href={arena.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber"
            >
              {arena.address.line1},
              <br />
              {arena.address.neighbourhood}, {arena.address.city}
            </a>
          </address>
          <p className="mt-2 text-xs leading-[1.55] text-ivory/75">
            Adjacent to Amahoro National Stadium. Daily concourse &amp; arena
            event-day schedule (TBC with BK Arena Management).
          </p>
          <div className="mt-3 space-y-1 text-sm text-ivory/85">
            <a
              href={`tel:${site.phone}`}
              className="block hover:text-amber"
            >
              {site.phoneDisplay}
            </a>
            <a
              href={`tel:${site.secondaryPhone}`}
              className="block text-xs text-ivory/70 hover:text-amber"
            >
              {site.secondaryPhoneDisplay}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="block text-xs text-ivory/70 hover:text-amber"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
            {en.footer.follow}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ivory/85">
            <li>
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber"
              >
                IG: @sundowner.restaurant
              </a>
            </li>
            <li>
              <a
                href={site.socials.instagramSportsCafe}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber"
              >
                IG: @sundowner_sportscafe
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber"
              >
                WhatsApp Direct
              </a>
            </li>
            <li>
              <a
                href={site.socials.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber"
              >
                Tripadvisor
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-ivory/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. {en.footer.rights}
          </p>
          <p className="flex flex-wrap items-center gap-5">
            <Link href="/events#catering" className="hover:text-amber">
              Outside Catering
            </Link>
            <Link href="/privacy" className="hover:text-amber">
              {en.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-amber">
              {en.footer.terms}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
