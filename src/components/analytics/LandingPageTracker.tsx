"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { recordLandingPage } from "@/lib/page-source";

export default function LandingPageTracker() {
  const pathname = usePathname();

  useEffect(() => {
    recordLandingPage();
  }, [pathname]);

  return null;
}
