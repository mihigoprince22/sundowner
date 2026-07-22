"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SunMark, Wordmark } from "@/components/ui/SunMark";
import { en } from "@/lib/i18n/en";
import { whatsappLink, whatsappMessages } from "@/data/site";

const links = [
  { href: "/menu", label: en.nav.menu },
  { href: "/events", label: en.nav.events },
  { href: "/gallery", label: en.nav.gallery },
  { href: "/about", label: en.nav.about },
  { href: "/contact", label: en.nav.contact },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu on navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-night/90 backdrop-blur supports-[backdrop-filter]:bg-night/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Sundowner — home"
        >
          <SunMark className="h-8 w-8" />
          <Wordmark className="text-2xl" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`text-sm font-semibold transition-colors hover:text-gold-lt ${
                pathname === l.href ? "text-gold-lt" : "text-cream-2"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href="/menu" variant="outline" size="md">
            {en.cta.order}
          </Button>
          <Button
            href={whatsappLink(whatsappMessages.reserve)}
            variant="gold"
            size="md"
            target="_blank"
            rel="noopener noreferrer"
          >
            {en.cta.reserve}
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-cream lg:hidden"
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-line bg-night px-5 pb-6 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className={`block border-b border-line py-3.5 text-base font-semibold ${
                    pathname === l.href ? "text-gold-lt" : "text-cream"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-3">
            <Button href="/menu" variant="outline" className="flex-1">
              {en.cta.order}
            </Button>
            <Button
              href={whatsappLink(whatsappMessages.reserve)}
              variant="gold"
              className="flex-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              {en.cta.reserve}
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
