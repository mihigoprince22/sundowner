import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Wordmark } from "@/components/ui/SunMark";
import { en } from "@/lib/i18n/en";
import { site, whatsappLink, whatsappMessages } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#120F0E]">
      {/* Newsletter band */}
      <div className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-cream sm:text-3xl">
              {en.newsletter.title}
            </h2>
            <p className="mt-2 max-w-[48ch] text-smoke">{en.newsletter.subtitle}</p>
          </div>
          <NewsletterForm />
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Wordmark className="text-2xl" />
          <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-smoke">
            {site.tagline} Bar &amp; Grill · Nyama Choma · Late Nights.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
            {en.footer.hours}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-cream-2">
            {site.hours.display}
          </p>
          <p className="mt-2 text-sm text-smoke">
            Lunch buffet every day · 9,000 RWF
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
            {en.footer.findUs}
          </h3>
          <address className="mt-3 text-sm not-italic leading-relaxed text-cream-2">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-lt"
            >
              {site.address.street}, {site.address.neighbourhood},
              <br />
              {site.address.city}, {site.address.country}
            </a>
            <br />
            <a href={`tel:${site.phone}`} className="mt-2 inline-block hover:text-gold-lt">
              {site.phoneDisplay}
            </a>
            <br />
            <a
              href={whatsappLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block hover:text-gold-lt"
            >
              WhatsApp us
            </a>
          </address>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
            {en.footer.follow}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-cream-2">
            <li>
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-lt"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={site.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-lt"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href={site.socials.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-lt"
              >
                Tripadvisor
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-smoke sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. {en.footer.rights}
          </p>
          <p className="flex gap-5">
            <Link href="/privacy" className="hover:text-gold-lt">
              {en.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-gold-lt">
              {en.footer.terms}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
