"use client";

import { useState, useSyncExternalStore } from "react";
import { analyticsAllowed, browserRequestsPrivacy, setAnalyticsAllowed, subscribeToPreference } from "@/lib/analytics-consent";

export function AnalyticsPreference() {
  const enabled = useSyncExternalStore(subscribeToPreference, analyticsAllowed, () => false);
  const privacySignal = useSyncExternalStore<boolean | null>(subscribeToPreference, browserRequestsPrivacy, () => null);
  const [message, setMessage] = useState("");

  return (
    <div className="privacy-choice">
      <label><input type="checkbox" checked={enabled} disabled={privacySignal !== false} onChange={event => {
        const allow = event.target.checked;
        try {
          setAnalyticsAllowed(allow);
          setMessage(allow ? "Analytics are on for this browser." : "Analytics are off for this browser.");
        } catch {
          setMessage("Your browser could not save this change. Check your site storage settings.");
        }
      }} /> Allow optional analytics</label>
      <p role="status">{privacySignal ? "Analytics are off because your browser requests tracking protection." : message}</p>
    </div>
  );
}
