"use client";

import { Play, X } from "lucide-react";
import { useState } from "react";
import type { VideoShowcaseItem } from "@/content/site-content";

interface VideoGalleryProps {
  videos: ReadonlyArray<VideoShowcaseItem>;
}

export function VideoGallery({ videos }: VideoGalleryProps) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="mb-20">
      <h3 className="mb-6 font-playfair text-xl">Three performances</h3>
      <div className="-mx-4 overflow-x-auto px-4 scrollbar-hide md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
        <div className="flex w-max gap-4 pb-3 md:contents">
          {videos.map((video) => {
            const active = activeVideo === video.id;
            return active ? (
              <div
                key={video.id}
                className="relative aspect-video w-[82vw] max-w-[24rem] shrink-0 overflow-hidden bg-black md:w-auto md:max-w-none"
              >
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                  title={`${video.title} by ${video.composer}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center border border-white/50 bg-black/65 text-white transition-colors hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo"
                  aria-label={`Close ${video.title} video`}
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>
            ) : (
              <button
                key={video.id}
                type="button"
                className="group relative aspect-video w-[82vw] max-w-[24rem] shrink-0 overflow-hidden bg-black text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo md:w-auto md:max-w-none"
                onClick={() => setActiveVideo(video.id)}
                aria-label={`Play ${video.title}`}
              >
                <>
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />
                  <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/60 bg-black/30 text-white">
                    <Play className="ml-0.5 h-4 w-4" aria-hidden />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <strong className="block font-medium">{video.title}</strong>
                    <span className="mt-1 block text-sm text-white/70">
                      {video.composer} · {video.venue}
                    </span>
                  </span>
                </>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
