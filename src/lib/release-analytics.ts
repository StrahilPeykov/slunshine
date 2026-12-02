import { release } from "@/content/site-content";

type ReleaseEvent = "release_visit" | "teaser_start" | "teaser_complete" | "listen_click" | "booking_click" | "social_click";

// A visit lasts for this page load. Replays and pauses don't inflate the funnel.
let visitId: string | undefined;
const recorded = new Set<string>();

function trafficSource() {
  const tags = new URLSearchParams(location.search);
  const tagged = tags.get("utm_source")?.toLowerCase();
  // Only send known campaign values. Other query parameters and full URLs stay local.
  if (tagged && ["instagram", "tiktok", "youtube"].includes(tagged)) return tagged;
  if (!document.referrer) return "direct";
  const host = new URL(document.referrer).hostname;
  for (const source of ["instagram", "tiktok", "youtube"]) {
    if (host === source + ".com" || host.endsWith("." + source + ".com")) return source;
  }
  return host === "youtu.be" ? "youtube" : "other";
}

export function recordReleaseEvent(event: ReleaseEvent, destination?: "youtube" | "tiktok" | "instagram") {
  const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
  const key = destination ? `${event}:${destination}` : event;
  if (!token || !globalThis.crypto?.randomUUID || recorded.has(key) || navigator.doNotTrack === "1" ||
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return;

  const host = process.env.NEXT_PUBLIC_POSTHOG_REGION === "us" ? "us.i.posthog.com" : "eu.i.posthog.com";
  visitId ??= crypto.randomUUID();
  const placement = new URLSearchParams(location.search).get("utm_content");
  const payload = {
    api_key: token,
    distinct_id: visitId,
    event,
    properties: {
      release: release.transliteration,
      phase: release.listenUrl ? "released" : "teaser",
      source: trafficSource(),
      destination,
      placement: placement && ["bio", "story", "description"].includes(placement) ? placement : "unspecified",
      $process_person_profile: false,
      $geoip_disable: true,
    },
  };
  recorded.add(key);
  void fetch(`https://${host}/i/v0/e/`, {
    method: "POST",
    body: JSON.stringify(payload),
    headers: { "Content-Type": "application/json" },
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => {});
}
