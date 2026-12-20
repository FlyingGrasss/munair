"use client";

import { useEffect } from "react";

// Preview any pair with ?font=<name> on any page, e.g. /?font=playfair. Kept for the session
// (also across full page loads) until ?font=default clears it. No parameter = the site default (DM).
const variants = new Set(["current", "dm", "bodoni", "playfair", "cormorant", "baskerville", "sora"]);
const KEY = "munair-font";

export default function FontVariant() {
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("font");
    let value: string | null = null;
    try {
      if (param === "default") window.sessionStorage.removeItem(KEY);
      else if (param && variants.has(param)) window.sessionStorage.setItem(KEY, param);
      value = window.sessionStorage.getItem(KEY);
    } catch {
      value = param;
    }
    if (value && variants.has(value)) document.documentElement.dataset.font = value;
    else delete document.documentElement.dataset.font;
  }, []);

  return null;
}
