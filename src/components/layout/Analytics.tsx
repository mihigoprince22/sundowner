"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { getConsent } from "./CookieConsent";

/**
 * GA4 analytics hook. Loads only when NEXT_PUBLIC_GA_ID is set AND the
 * visitor has accepted the consent banner. No consent, no tracking.
 */
export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    setConsented(getConsent() === "accepted");
    const onConsent = (e: Event) => {
      setConsented((e as CustomEvent).detail === "accepted");
    };
    window.addEventListener("sundowner-consent", onConsent);
    return () => window.removeEventListener("sundowner-consent", onConsent);
  }, []);

  if (!gaId || !consented) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
