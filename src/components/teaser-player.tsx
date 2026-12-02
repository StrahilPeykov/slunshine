"use client";

import { useRef, useState, type ReactNode } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { release } from "@/content/site-content";
import { recordReleaseEvent } from "@/lib/release-analytics";

export function TeaserPlayer({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  function play(film: HTMLVideoElement) {
    // If autoplay is blocked, the Play button can retry from another user gesture.
    void film.play().catch(() => setPlaying(!film.paused));
  }

  function openTeaser(event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const film = player.current;
    if (!dialog.current || !film) return;
    event.preventDefault();
    dialog.current.showModal();
    title.current?.focus({ preventScroll: true });
    setEnded(false);
    setTime(0);
    if (film.error) film.load();
    film.currentTime = 0;
    play(film);
  }

  const playbackLabel = ended ? "Replay" : playing ? "Pause" : "Play";
  const PlaybackIcon = ended ? RotateCcw : playing ? Pause : Play;

  return (
    <>
      <a ref={trigger} className="teaser-link" href={release.video} aria-haspopup="dialog" onClick={openTeaser}>{children}</a>
      <dialog ref={dialog} className="screening" aria-labelledby="film-title"
        onClose={() => {
          if (dialog.current?.open) return;
          player.current?.pause();
          trigger.current?.focus({ preventScroll: true });
        }}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="screening-inner">
          <header className="screening-head">
            <h2 ref={title} id="film-title" tabIndex={-1}><span lang="bg">{release.title}</span> <small>/ Teaser</small></h2>
            <button type="button" aria-label="Close teaser" onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
          </header>
          <video ref={player} playsInline preload="none" aria-label={`${release.transliteration} official teaser`} src={release.video}
            onLoadedMetadata={event => { setDuration(event.currentTarget.duration); setFailed(false); }}
            onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
            onVolumeChange={event => setMuted(event.currentTarget.muted)}
            onError={() => setFailed(true)}
            onPlay={() => { setPlaying(true); setEnded(false); }}
            onPlaying={() => recordReleaseEvent("teaser_start")}
            onPause={() => setPlaying(false)}
            onEnded={() => { setPlaying(false); setEnded(true); recordReleaseEvent("teaser_complete"); }} />
          {failed ? <a className="film-controls source-link" href={release.video}>Open teaser video</a> : (
            <div className="film-controls">
              <button type="button" onClick={() => {
                const film = player.current;
                if (!film) return;
                if (film.paused) play(film);
                else film.pause();
              }}><PlaybackIcon size={15} aria-hidden="true" />{playbackLabel}</button>
              <input type="range" aria-label="Teaser position" min={0} max={duration || 0} step="0.1"
                value={time} disabled={!duration} aria-valuetext={`${Math.floor(time)} of ${Math.round(duration)} seconds`}
                onChange={event => {
                  const position = event.currentTarget.valueAsNumber;
                  if (player.current) player.current.currentTime = position;
                  setTime(position);
                  setEnded(false);
                }} />
              <button type="button" aria-label={muted ? "Unmute teaser" : "Mute teaser"} onClick={() => {
                if (player.current) player.current.muted = !player.current.muted;
              }}>{muted ? <VolumeX aria-hidden="true" size={18} /> : <Volume2 aria-hidden="true" size={18} />}</button>
            </div>
          )}
          <div className="film-caption">
            <p lang="bg">Първият ми солов проект</p>
            <a className="source-link" href={release.originalPost}>Ally on Instagram</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
