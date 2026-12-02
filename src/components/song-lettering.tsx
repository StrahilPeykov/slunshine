"use client";

import { useState } from "react";

export function SongLettering({ title }: { title: string }) {
  const [ready, setReady] = useState(false);

  return (
    <span className="song-lettering" data-ready={ready || undefined}>
      <picture>
        <source media="(max-width: 650px)" srcSet="/release/lettering-768.webp" />
        <img src="/release/lettering.webp" alt={title} width="1280" height="725"
          ref={image => { if (image?.complete && image.naturalWidth) setReady(true); }}
          onLoad={() => setReady(true)} />
      </picture>
    </span>
  );
}
