"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { analyticsAllowed, subscribeToPreference } from "@/lib/analytics-consent";
import { recordReleaseEvent } from "@/lib/release-analytics";

function checkBeforeSend<T extends { url: string }>(event: T) {
  return analyticsAllowed() ? event : null;
}

export function OptionalAnalytics() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    let started = false;
    function sync() {
      if (analyticsAllowed()) {
        started = true;
        setEnabled(true);
        recordReleaseEvent("release_visit");
      } else if (started) {
        // Unmounting alone leaves the providers' browser listeners installed.
        window.location.reload();
      }
    }
    const unsubscribe = subscribeToPreference(sync);
    sync();
    return unsubscribe;
  }, []);

  return enabled ? <><Analytics beforeSend={checkBeforeSend} /><SpeedInsights beforeSend={checkBeforeSend} /></> : null;
}
