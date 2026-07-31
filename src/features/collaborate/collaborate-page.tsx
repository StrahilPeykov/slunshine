"use client";

import { ArrowUpRight, Play } from "lucide-react";
import { SocialLinks } from "@/components/common/social-links";
import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import {
  collaborateCopy,
  musicVideos,
  socialLinks,
} from "@/content/site-content";

export function CollaboratePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main
        id="main-content"
        className="container mx-auto max-w-6xl px-4 pb-24 pt-32 md:pt-40"
      >
        <header className="grid gap-7 border-t border-foreground/20 pt-6 md:grid-cols-[1fr_2fr] md:gap-12">
          <p className="text-xs tracking-[0.14em] text-foreground/60">
            {collaborateCopy.eyebrow}
          </p>
          <div>
            <h1 className="font-cormorant text-[clamp(3.5rem,8vw,7rem)] font-light leading-[0.9] tracking-[-0.035em]">
              {collaborateCopy.title}
            </h1>
            <p className="mt-7 max-w-[46rem] font-cormorant text-2xl font-light leading-[1.35] text-foreground/80 md:text-3xl">
              {collaborateCopy.intro}
            </p>
          </div>
        </header>

        <div className="mt-20 grid gap-14 border-t border-foreground/20 py-12 md:grid-cols-2 md:gap-20">
          <InfoList title={collaborateCopy.bringTitle} items={collaborateCopy.bring} />
          <InfoList
            title={collaborateCopy.lookingForTitle}
            items={collaborateCopy.lookingFor}
          />
        </div>

        <section className="pb-20 pt-12">
          <div className="mb-8 grid gap-3 md:grid-cols-[1fr_2fr] md:gap-12">
            <h2 className="font-cormorant text-4xl font-light md:text-5xl">
              {collaborateCopy.watchTitle}
            </h2>
            <p className="max-w-xl leading-7 text-foreground/65">
              {collaborateCopy.watchNote}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {musicVideos.map((video) => (
              <a
                key={video.id}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-video overflow-hidden bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo"
                aria-label={`Watch ${video.title} on YouTube`}
              >
                <img
                  src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/10" />
                <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center border border-white/55 bg-black/25 text-white">
                  <Play className="ml-0.5 h-4 w-4" aria-hidden />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <strong className="block font-medium">{video.title}</strong>
                  <span className="mt-1 block text-sm text-white/70">
                    {video.composer} · {video.venue}
                  </span>
                </span>
              </a>
            ))}
          </div>

          <div className="mt-7">
            <SocialLinks
              platforms={["spotify", "youtube", "instagram", "tiktok"]}
            />
          </div>
        </section>

        <section className="grid gap-7 border-t border-foreground/20 pt-10 md:grid-cols-[1fr_2fr] md:gap-12">
          <p className="text-xs tracking-[0.14em] text-foreground/60">CONTACT</p>
          <div>
            <h2 className="max-w-2xl font-cormorant text-4xl font-light leading-tight md:text-5xl">
              {collaborateCopy.ctaTitle}
            </h2>
            <a
              href={socialLinks.email.href}
              className="mt-7 inline-flex items-center gap-2 border-b border-current py-1 text-sm transition-opacity hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo"
            >
              {collaborateCopy.ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <p className="mt-3 text-sm text-foreground/55">
              {socialLinks.email.handle}
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function InfoList({
  title,
  items,
}: {
  title: string;
  items: ReadonlyArray<string>;
}) {
  return (
    <section>
      <h2 className="font-playfair text-2xl">{title}</h2>
      <ol className="mt-6 border-t border-foreground/20">
        {items.map((item, index) => (
          <li
            key={item}
            className="grid grid-cols-[2rem_1fr] gap-4 border-b border-foreground/20 py-4 leading-7 text-foreground/75"
          >
            <span className="text-xs text-foreground/40">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
