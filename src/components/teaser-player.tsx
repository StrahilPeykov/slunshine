"use client";

import { useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { release } from "@/content/site-content";
import { recordReleaseEvent } from "@/lib/release-analytics";

export function TeaserPlayer({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  function openTeaser(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const film = player.current;
    if (!dialog.current || !film) return;
    event.preventDefault();
    dialog.current.showModal();
    film.currentTime = 0;
    // Some browsers require a second tap. Native playback controls remain visible.
    void film.play().catch(() => {});
  }

  return (
    <>
      <a className="teaser-link" href={release.video} aria-haspopup="dialog" onClick={openTeaser}>{children}</a>
      <dialog ref={dialog} className="screening" aria-labelledby="film-title"
        onClose={() => player.current?.pause()}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="screening-inner">
          <header className="screening-head">
            <h2 id="film-title"><span lang="bg">{release.title}</span> <small>/ Teaser</small></h2>
            <button type="button" aria-label="Close teaser" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
          </header>
          <video ref={player} controls playsInline preload="none" aria-label={`${release.transliteration} official teaser`} src={release.video}
            onPlaying={() => recordReleaseEvent("teaser_start")}
            onEnded={() => recordReleaseEvent("teaser_complete")} />
          <div className="film-caption">
            <p lang="bg">Първият ми солов проект 🧚‍♂️</p>
            <a className="source-link" href={release.originalPost}>Ally on Instagram</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
