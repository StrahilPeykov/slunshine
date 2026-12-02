"use client";

import type { ComponentProps } from "react";
import { artistLinks } from "@/content/site-content";
import { recordReleaseEvent } from "@/lib/release-analytics";

type ArtistLinkProps = Omit<ComponentProps<"a">, "href"> & { to: keyof typeof artistLinks };

export function ArtistLink({ to, ...props }: ArtistLinkProps) {
  function trackClick() {
    if (to === "email") recordReleaseEvent("booking_click");
    else recordReleaseEvent("social_click", to);
  }
  return <a {...props} href={artistLinks[to]} onClick={trackClick}
    onAuxClick={event => { if (event.button === 1) trackClick(); }} />;
}
