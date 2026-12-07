"use client";

import { Play } from "lucide-react";
import { useSyncExternalStore } from "react";
import { isReleased, release } from "@/content/site-content";
import { recordReleaseEvent } from "@/lib/release-analytics";
import { TeaserPlayer } from "./teaser-player";

function subscribeToPremiere(refresh: () => void) {
  if (!release.listenUrl || isReleased()) return () => {};
  const timer = window.setTimeout(refresh, release.premiereAt - Date.now());
  window.addEventListener("pageshow", refresh);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("pageshow", refresh);
  };
}

export function ReleaseCue({ initiallyReleased }: { initiallyReleased: boolean }) {
  const released = useSyncExternalStore(subscribeToPremiere, isReleased, () => initiallyReleased);
  const label = (
    <>
      <span className="mini-disc" aria-hidden="true" />
      <Play size={12} fill="currentColor" strokeWidth={1} aria-hidden="true" />
      <span>{released ? <>Listen to <span lang="bg">{release.title}</span></> : "Play teaser"}</span>
    </>
  );

  return (
    <div className="release-cue">
      {released ? (
        <a className="teaser-link" href={release.listenUrl} target="_blank" rel="noopener"
          title="Opens YouTube in a new tab" onClick={() => recordReleaseEvent("listen_click", "youtube")}
          onAuxClick={event => { if (event.button === 1) recordReleaseEvent("listen_click", "youtube"); }}>
          {label}
        </a>
      ) : <TeaserPlayer>{label}</TeaserPlayer>}
      <p className="timing">{released ? (
        <>Out now <span aria-hidden="true">·</span>{" "}
          <a className="spotify-link" href={release.spotifyUrl} target="_blank" rel="noopener"
            title="Opens Spotify in a new tab" onClick={() => recordReleaseEvent("listen_click", "spotify")}
            onAuxClick={event => { if (event.button === 1) recordReleaseEvent("listen_click", "spotify"); }}>
            Listen on Spotify
          </a>
        </>
      ) : release.announcement}</p>
    </div>
  );
}
