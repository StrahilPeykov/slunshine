"use client";

import { useEffect } from "react";
import { Play } from "lucide-react";
import { release } from "@/content/site-content";
import { recordReleaseEvent } from "@/lib/release-analytics";
import { TeaserPlayer } from "./teaser-player";

export function ReleaseCue() {
  useEffect(() => { recordReleaseEvent("release_visit"); }, []);

  const label = (
    <>
      <span className="mini-disc" aria-hidden="true" />
      <Play size={12} fill="currentColor" strokeWidth={1} aria-hidden="true" />
      <span>{release.listenUrl ? <>Listen to <span lang="bg">{release.title}</span></> : "Play teaser"}</span>
    </>
  );

  return (
    <div className="release-cue">
      {release.listenUrl ? (
        <a className="teaser-link" href={release.listenUrl} onClick={() => recordReleaseEvent("listen_click")}
          onAuxClick={event => { if (event.button === 1) recordReleaseEvent("listen_click"); }}>
          {label}
        </a>
      ) : <TeaserPlayer>{label}</TeaserPlayer>}
      <p className="timing">{release.timing}</p>
    </div>
  );
}
