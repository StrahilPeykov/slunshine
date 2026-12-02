"use client";

import { useEffect, useRef, useState } from "react";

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
      {poster && (
        <video className="portrait-motion" src="/release/portrait-glance.mp4" poster={poster} muted autoPlay playsInline />
      )}
    </div>
  );
}
