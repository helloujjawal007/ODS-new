"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function extractRouteContext(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  let city = "";
  let service = "";
  if (parts[0] === "locations" && parts.length >= 4) {
    city = parts[2];
    service = parts[3];
  } else if (parts[0] === "services" && parts.length >= 2) {
    service = parts[1];
  } else if (parts[0] === "salesforce") {
    service = "salesforce-consulting";
  }
  return { page_path: pathname, city, service };
}

function pushToDataLayer(payload: Record<string, unknown>) {
  const w = window as unknown as {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(payload);
}

export default function ConversionTracker() {
  const pathname = usePathname();
  const scrollTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    scrollTrackedRef.current = null;
    const ctx = extractRouteContext(pathname);

    const handleScroll = () => {
      if (scrollTrackedRef.current === pathname) return;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = (window.scrollY / scrollable) * 100;
      if (progress >= 75) {
        scrollTrackedRef.current = pathname;
        pushToDataLayer({
          event: "scroll_75",
          ...ctx
        });
      }
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const isConversionLink =
        href.startsWith("/contact") ||
        href.includes("#consultation") ||
        href.includes("#maryland-consultation") ||
        href.includes("#quote-form") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:");
      if (!isConversionLink) return;

      pushToDataLayer({
        event: "cta_click",
        cta_href: href,
        cta_text: (anchor.textContent || "").trim().slice(0, 80),
        ...ctx
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClick);
    };
  }, [pathname]);

  return null;
}
