const preferenceKey = "ally.optional-analytics.v1";
const changeEvent = "ally:analytics-preference";

export function browserRequestsPrivacy() {
  return navigator.doNotTrack === "1" ||
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function analyticsAllowed() {
  try {
    return !browserRequestsPrivacy() && localStorage.getItem(preferenceKey) === "on";
  } catch {
    return false;
  }
}

export function setAnalyticsAllowed(allowed: boolean) {
  if (allowed) localStorage.setItem(preferenceKey, "on");
  else localStorage.removeItem(preferenceKey);
  window.dispatchEvent(new Event(changeEvent));
}

export function subscribeToPreference(update: () => void) {
  function storageChanged(event: StorageEvent) {
    if (event.key === preferenceKey || event.key === null) update();
  }
  window.addEventListener("storage", storageChanged);
  window.addEventListener("pageshow", update);
  window.addEventListener(changeEvent, update);
  return () => {
    window.removeEventListener("storage", storageChanged);
    window.removeEventListener("pageshow", update);
    window.removeEventListener(changeEvent, update);
  };
}
