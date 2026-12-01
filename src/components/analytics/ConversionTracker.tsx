"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function pushToDataLayer(payload: Record<string, unknown>) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(payload);
}

export default function ConversionTracker() {
  const pathname = usePathname();
  const scrollTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    scrollTrackedRef.current = null;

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
          page_path: pathname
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
        href.startsWith("mailto:") ||
        href.startsWith("tel:");
      if (!isConversionLink) return;

      pushToDataLayer({
        event: "cta_click",
        cta_href: href,
        cta_text: (anchor.textContent || "").trim().slice(0, 80),
        page_path: pathname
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
