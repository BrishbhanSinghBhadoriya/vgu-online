"use client";
import { useEffect } from "react";

export default function GoogleAdsConversion() {
  useEffect(() => {
    // Fire Lead_Submit conversion on Thank You page load
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "conversion", {
        send_to: "AW-18661444959/wKiRCPX_0NYdEN-avMJF",
        value: 1.0,
        currency: "INR",
      });
    }
  }, []);

  return null;
}
