"use client";

import { useEffect, useRef, useState } from "react";

function PortraitMotion({ poster }: { poster: string }) {
  const motion = useRef<HTMLVideoElement>(null);
  const still = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const video = motion.current;
    const canvas = still.current;
    if (!video || !canvas) return;

    // Keep an ordinary bitmap in the page when Chrome releases the video surface.
    const holdFrame = () => {
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext("2d", { alpha: false, willReadFrequently: true });
        if (context) {
          context.drawImage(video, 0, 0);
          canvas.hidden = false;
        }
      }
      video.hidden = true;
    };

    const onLinkClick = (event: MouseEvent) => {
      if (video.hidden || event.defaultPrevented || event.button !== 0
        || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link && /^https?:$/.test(link.protocol) && link.origin !== location.origin
        && (!link.target || link.target === "_self")) holdFrame();
    };

    const restore = () => {
      if (!video.ended) {
        video.hidden = false;
        canvas.hidden = true;
      }
    };

    if (video.ended) holdFrame();
    video.addEventListener("ended", holdFrame);
    document.addEventListener("click", onLinkClick);
    window.addEventListener("pageshow", restore);
    return () => {
      video.removeEventListener("ended", holdFrame);
      document.removeEventListener("click", onLinkClick);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  return (
    <>
      <video ref={motion} className="portrait-motion" src="/release/portrait-glance.mp4" poster={poster} muted autoPlay playsInline />
      <canvas ref={still} className="portrait-motion" hidden />
    </>
  );
}

export function HeroPortrait() {
  const still = useRef<HTMLImageElement>(null);
  const [poster, setPoster] = useState("");

  useEffect(() => {
    const image = still.current;
    if (!image) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let active = true;
    let painted = false;
    const updateMotion = () => setPoster(painted && motion.matches ? image.currentSrc : "");
    const onPaint = () => {
      painted = true;
      updateMotion();
    };

    let observer: PerformanceObserver | undefined;
    if (window.PerformanceObserver?.supportedEntryTypes.includes("element")) {
      observer = new PerformanceObserver(list => {
        if (list.getEntries().some(entry => "element" in entry && entry.element === image)) {
          observer?.disconnect();
          onPaint();
        }
      });
      observer.observe({ type: "element", buffered: true });
    } else {
      // Browsers without Element Timing get a paint opportunity after decoding.
      void image.decode().catch(() => {}).then(() => {
        if (active) frame = requestAnimationFrame(() => { frame = requestAnimationFrame(onPaint); });
      });
    }
    motion.addEventListener("change", updateMotion);
    return () => {
      active = false;
      observer?.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <div className="portrait" aria-hidden="true">
      <picture>
        <source media="(max-width: 650px) and (prefers-reduced-motion: no-preference)" srcSet="/release/portrait-opening-1280.webp" />
        <source media="(prefers-reduced-motion: no-preference)" srcSet="/release/portrait-opening.webp" />
        <source media="(max-width: 650px) and (orientation: portrait)" srcSet="/release/portrait-mobile.webp" />
        <img ref={still} {...{ elementtiming: "hero-portrait" }} src="/release/ally.webp" alt="" fetchPriority="high" width="1920" height="1080" />
      </picture>
      {poster && <PortraitMotion poster={poster} />}
    </div>
  );
}
