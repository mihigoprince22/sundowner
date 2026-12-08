"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SundownerKineticLogo } from "@/components/SundownerKineticLogo";
import { usePreOrder } from "@/components/PreOrderModal";
import { Button } from "@/components/ui/Button";
import { VenueSwitcher, useVenue } from "@/components/VenueContext";
import { en } from "@/lib/i18n/en";

const links = [
  { href: "/menu", label: en.nav.menu },
  { href: "/#venues", label: en.nav.venues },
  { href: "/events", label: en.nav.events },
  { href: "/events#catering", label: en.nav.catering },
  { href: "/gallery", label: en.nav.gallery },
  { href: "/about", label: en.nav.about },
  { href: "/contact", label: en.nav.contact },
];

export function Header() {
  const pathname = usePathname();
  const [openedForPath, setOpenedForPath] = useState<string | null>(null);
  const open = openedForPath === pathname;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(open) : next;
    setOpenedForPath(resolved ? pathname : null);
  };
  const { venue } = useVenue();
  const { openPreOrder, totalCount } = usePreOrder();

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/88">
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center py-1"
          aria-label={`${venue.name} — home`}
        >
          <SundownerKineticLogo
            variant={venue.logoVariant}
            theme="light"
            animateOnMount={false}
            replayOnHover
            className="h-10 md:h-12"
          />
        </Link>

        <nav
          className="hidden items-center gap-5 xl:flex"
          aria-label="Main navigation"
        >
          {links.map((l) => {
            const isActive = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-ember ${
                  isActive
                    ? "text-ember underline decoration-amber decoration-2 underline-offset-8"
                    : "text-espresso"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <VenueSwitcher size="sm" className="hidden 2xl:inline-flex" />
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => openPreOrder()}
          >
            <span>{en.cta.order}</span>
            {totalCount > 0 && (
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-amber px-1.5 py-0.5 text-[0.65rem] font-bold text-after-dark">
                {totalCount}
              </span>
            )}
          </Button>
          <Button href="/reservations" variant="amber" size="md">
            {en.cta.reserve}
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => openPreOrder()}
          >
            <span>{en.cta.order}</span>
            {totalCount > 0 && (
              <span className="inline-flex min-w-4 items-center justify-center rounded-full bg-amber px-1 text-[0.6rem] font-bold text-after-dark">
                {totalCount}
              </span>
            )}
          </Button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-border-warm bg-sand/60 text-espresso hover:border-amber"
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
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-border-warm bg-ivory px-5 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <div className="mb-3">
            <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted">
              Active Venue
            </p>
            <VenueSwitcher size="sm" />
          </div>

          <ul className="flex flex-col divide-y divide-border-warm">
            {links.map((l) => {
              const isActive = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block py-3 text-xs font-semibold uppercase tracking-[0.16em] ${
                      isActive ? "text-ember" : "text-espresso"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => {
                setOpen(false);
                openPreOrder();
              }}
            >
              {en.cta.order}
            </Button>
            <Button
              href="/reservations"
              variant="amber"
              className="flex-1"
              onClick={() => setOpen(false)}
            >
              {en.cta.reserve}
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
