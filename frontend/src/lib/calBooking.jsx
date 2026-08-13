import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";

export const CAL_LINK = "infonexus/consultation";
export const CAL_NAMESPACE = "booking";
export const CAL_CONFIG = JSON.stringify({ layout: "month_view", theme: "light" });

// Spread these on any "Prendre rendez-vous" button to open the Cal.com popup.
export const calAttrs = {
  "data-cal-namespace": CAL_NAMESPACE,
  "data-cal-link": CAL_LINK,
  "data-cal-config": CAL_CONFIG,
};

export function CalBookingInit() {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      if (cancelled) return;
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: { light: { "cal-brand": "#0F81FD" } },
        hideEventTypeDetails: false,
      });
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
