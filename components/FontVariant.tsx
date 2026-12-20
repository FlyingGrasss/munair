"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// A font preview applies only to the current URL, e.g. /?font=playfair.
// Anyone arriving without a valid ?font= value gets the site default (DM Serif + DM Sans).
const variants = new Set(["current", "dm", "bodoni", "playfair", "cormorant", "baskerville", "sora"]);

export default function FontVariant() {
  const pathname = usePathname();

  useEffect(() => {
    // Clear the persisted preview left by the previous session-based implementation.
    try {
      window.sessionStorage.removeItem("munair-font");
    } catch {
      // Storage can be unavailable; the URL-only behavior below still applies.
    }

    const value = new URLSearchParams(window.location.search).get("font");
    if (value && variants.has(value)) document.documentElement.dataset.font = value;
    else delete document.documentElement.dataset.font;
  }, [pathname]);

  return null;
}
