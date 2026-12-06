import { HOSPITAL_INFO } from "@/data/hospitals";

export type ConversionEventName =
  | "click_igd_24jam"
  | "click_whatsapp_admission"
  | "click_rujukan_cepat"
  | "click_daftar_online"
  | "open_melinda_chat";

const GA4_ID_PATTERN = /^G-[A-Z0-9]{6,16}$/;
const EMERGENCY_PHONE_SUFFIX = HOSPITAL_INFO.admissionTelHref
  .replace(/[^0-9]/g, "")
  .slice(-9);
const WHATSAPP_NUMBER = HOSPITAL_INFO.whatsappNumber;
const REFERRAL_SHEET_URL_PREFIX = HOSPITAL_INFO.referralSheetUrl.toLowerCase();

export function parseGaMeasurementId(raw: string | undefined | null): string | null {
  const trimmed = raw?.trim() ?? "";
  return GA4_ID_PATTERN.test(trimmed) ? trimmed : null;
}

export function sanitizeAnalyticsPath(rawPath: string): string {
  const clean = (rawPath || "/").split(/[?#]/)[0]?.trim() || "/";
  return clean.startsWith("/") ? clean : `/${clean}`;
}

export function sanitizeAnalyticsUrl(rawUrl: string): string {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return "/";
  try {
    const parsed = new URL(trimmed);
    return `${parsed.origin}${sanitizeAnalyticsPath(parsed.pathname)}`;
  } catch {
    return sanitizeAnalyticsPath(trimmed);
  }
}

export function classifyConversionClick(input: {
  href?: string | null;
  hasMelindaLauncher?: boolean;
  hasBookingTrigger?: boolean;
}): ConversionEventName | null {
  if (input.hasMelindaLauncher) {
    return "open_melinda_chat";
  }

  const href = (input.href ?? "").trim().toLowerCase();
  if (href) {
    if (href.startsWith("tel:") && href.replace(/[^0-9]/g, "").endsWith(EMERGENCY_PHONE_SUFFIX)) {
      return "click_igd_24jam";
    }
    if (
      (href.includes("api.whatsapp.com/send") || href.includes("wa.me/")) &&
      href.includes(WHATSAPP_NUMBER)
    ) {
      return "click_whatsapp_admission";
    }
    if (
      href === "/rujukan-cepat" ||
      href.startsWith("/rujukan-cepat#") ||
      href.startsWith("/rujukan-cepat?") ||
      href.startsWith(REFERRAL_SHEET_URL_PREFIX)
    ) {
      return "click_rujukan_cepat";
    }
    if (
      href === "/daftar-online" ||
      href.startsWith("/daftar-online#") ||
      href.startsWith("/daftar-online?")
    ) {
      return "click_daftar_online";
    }
  }

  if (input.hasBookingTrigger) {
    return "click_daftar_online";
  }

  return null;
}

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      target: string | Date,
      params?: Record<string, string | boolean | number>,
    ) => void;
  }
}

export function trackPageView(rawPath: string): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  const cleanPath = sanitizeAnalyticsPath(rawPath);
  window.gtag("event", "page_view", {
    page_path: cleanPath,
    page_location: `${window.location.origin}${cleanPath}`,
  });
}

export function trackConversionEvent(eventName: ConversionEventName, rawPath: string): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  const cleanPath = sanitizeAnalyticsPath(rawPath);
  // Zero-PII payload: send only event name, static category, and sanitized pathname without query strings.
  window.gtag("event", eventName, {
    event_category: "patient_conversion",
    page_path: cleanPath,
    page_location: `${window.location.origin}${cleanPath}`,
  });
}

export function handlePiiSafeWhatsAppClick(event: {
  nativeEvent: { stopImmediatePropagation(): void };
}): void {
  // Prevent third-party document/window listeners (such as GA4 Enhanced Measurement)
  // from reading patient names or phone numbers embedded in WhatsApp ?text= URLs.
  event.nativeEvent.stopImmediatePropagation();
  if (typeof window !== "undefined") {
    trackConversionEvent("click_whatsapp_admission", window.location.pathname);
  }
}
