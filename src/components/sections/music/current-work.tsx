"use client";

import Image from "next/image";
import { SocialLinks } from "@/components/common/social-links";
import { musicCurrentWorkCopy } from "@/content/site-content";

export function CurrentWork() {
  return (
    <div className="mb-20 grid border-y border-foreground/20 md:grid-cols-2">
      <div className="flex flex-col justify-center py-10 md:pr-14">
        <p className="mb-3 text-xs tracking-[0.14em] text-foreground/60">
          RIGHT NOW
        </p>
        <h3 className="font-cormorant text-4xl font-light leading-tight md:text-5xl">
          {musicCurrentWorkCopy.title}
        </h3>
        <p className="mt-5 max-w-lg leading-7 text-foreground/70">
          {musicCurrentWorkCopy.description}
        </p>
        <p className="mb-3 mt-7 text-sm text-foreground/60">
          {musicCurrentWorkCopy.ctaLabel}
        </p>
        <SocialLinks platforms={["spotify", "youtube", "instagram"]} />
      </div>
      <div className="relative min-h-[22rem] border-t border-foreground/20 md:min-h-[30rem] md:border-l md:border-t-0">
        <Image
          src="/images/piano-on-stage.jpeg"
          alt={musicCurrentWorkCopy.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-[center_42%]"
        />
      </div>
    </div>
  );
}
