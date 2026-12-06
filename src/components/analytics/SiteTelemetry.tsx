"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import { useEffect } from "react";
import { classifyConversionClick, trackConversionEvent } from "@/lib/analytics";

interface SiteTelemetryProps {
  gaMeasurementId: string | null;
  enableVercelTelemetry: boolean;
}

export function SiteTelemetry({ gaMeasurementId, enableVercelTelemetry }: SiteTelemetryProps) {
  useEffect(() => {
    if (!gaMeasurementId) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const launcher = target.closest("[data-melinda-chat-launcher]");
      const anchor = target.closest("a[href]");
      const button = target.closest("button");
      const buttonText = button?.textContent?.trim().toLowerCase() ?? "";
      const hasBookingTrigger =
        Boolean(button) &&
        (buttonText.includes("daftar online") ||
          buttonText.includes("isi pendaftaran online") ||
          buttonText === "reservasi");

      const eventName = classifyConversionClick({
        href: anchor?.getAttribute("href"),
        hasMelindaLauncher: Boolean(launcher),
        hasBookingTrigger,
      });

      if (eventName) {
        trackConversionEvent(eventName, window.location.pathname);
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [gaMeasurementId]);

  const gaInitScript = gaMeasurementId
    ? `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(gaMeasurementId)},{anonymize_ip:true,allow_google_signals:false,allow_ad_personalization_signals:false});`
    : null;

  return (
    <>
      {gaMeasurementId && gaInitScript ? (
        <>
          <Script
            id="ga4-loader"
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-config" strategy="afterInteractive">
            {gaInitScript}
          </Script>
        </>
      ) : null}
      {enableVercelTelemetry ? (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      ) : null}
    </>
  );
}
