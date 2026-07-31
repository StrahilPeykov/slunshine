"use client";

import {
  musicReleases,
  musicSectionCopy,
  musicVideos,
} from "@/content/site-content";
import { CurrentWork } from "./music/current-work";
import { Releases } from "./music/releases";
import { VideoGallery } from "./music/video-gallery";

export function Music() {
  return (
    <section id="music" className="relative scroll-mt-20 pb-0 pt-20 md:pt-28">
      <div className="container mx-auto max-w-6xl px-4">
        <header className="mb-12 grid gap-4 border-t border-foreground/20 pt-6 md:grid-cols-[1fr_2fr] md:gap-12">
          <p className="text-xs tracking-[0.14em] text-foreground/60">01 / MUSIC</p>
          <div>
            <h2 className="font-cormorant text-[clamp(3rem,6vw,5rem)] font-light leading-none">
              {musicSectionCopy.title}
            </h2>
            <p className="mt-4 max-w-xl text-foreground/70">
              {musicSectionCopy.description}
            </p>
          </div>
        </header>

        <VideoGallery videos={musicVideos} />
        <CurrentWork />
        <Releases releases={musicReleases} />
      </div>
    </section>
  );
}
