"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { SocialLinks } from "@/components/common/social-links";
import { heroCopy } from "@/content/site-content";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const scrollToNextSection = () => {
    const next = sectionRef.current?.nextElementSibling;
    if (next instanceof HTMLElement) {
      next.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-midnightNavy text-white"
    >
      <Image
        src="/images/hero-church.webp"
        alt="Alexandrina playing harp in a church"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-[58%_center] md:object-[center_34%]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,8,18,0.91)_0%,rgba(2,8,18,0.68)_42%,rgba(2,8,18,0.18)_75%,rgba(2,8,18,0.34)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(2,8,18,0.2)_40%,rgba(2,8,18,0.8)_100%)]" />

      <div className="container mx-auto flex min-h-[100svh] max-w-6xl items-end px-4 pb-20 pt-28 md:items-center md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65 }}
          className="max-w-[42rem]"
        >
          <p className="mb-5 font-inter text-xs tracking-[0.16em] text-white/75">
            {heroCopy.role}
          </p>
          <h1 className="font-cormorant text-[clamp(3.45rem,14.5vw,5.8rem)] font-light leading-[0.8] tracking-[-0.04em] md:text-[clamp(5rem,9vw,7.8rem)] md:leading-[0.78] md:tracking-[-0.045em]">
            <span className="block">{heroCopy.firstName}</span>
            <span className="block">{heroCopy.lastName}</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-[1rem] leading-7 text-white/86 md:text-[1.1rem]">
            {heroCopy.tagline}
          </p>
          <p className="mt-5 border-l border-white/45 pl-4 text-sm text-white/76">
            {heroCopy.announcement}
          </p>

          <div className="mt-8 grid w-full max-w-md grid-cols-2 gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-4">
            <a
              href="#music"
              className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 border border-white bg-white px-5 py-3 text-sm font-medium text-midnightNavy transition-colors hover:bg-white/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo sm:col-span-1"
            >
              <Play className="h-4 w-4" aria-hidden />
              {heroCopy.primaryCta}
            </a>
            <a
              href="#lessons"
              className="inline-flex min-h-11 items-center justify-center border border-white/35 px-3 py-2 text-center text-sm transition-colors hover:border-white sm:min-h-0 sm:border-x-0 sm:border-t-0 sm:border-b-white/70 sm:px-0"
            >
              {heroCopy.studyCta}
            </a>
            <a
              href="#collaborate"
              className="inline-flex min-h-11 items-center justify-center border border-white/35 px-3 py-2 text-center text-sm transition-colors hover:border-white sm:min-h-0 sm:border-x-0 sm:border-t-0 sm:border-b-white/70 sm:px-0"
            >
              {heroCopy.workCta}
            </a>
          </div>

          <SocialLinks
            size="sm"
            tone="light"
            className="mt-8 gap-2"
            itemClassName="border border-white/25 bg-black/20 hover:bg-white/10"
          />
        </motion.div>
      </div>

      <button
        type="button"
        onClick={scrollToNextSection}
        className="absolute bottom-5 right-5 inline-flex h-11 w-11 items-center justify-center border border-white/35 bg-black/20 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo md:bottom-8 md:right-8"
        aria-label="Scroll to music"
      >
        <ArrowDown className="h-4 w-4" aria-hidden />
      </button>
    </section>
  );
}
