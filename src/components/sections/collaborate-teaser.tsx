import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { collaborateTeaserCopy } from "@/content/site-content";

export function CollaborateTeaser() {
  return (
    <section
      id={collaborateTeaserCopy.id}
      className="scroll-mt-20 pt-10 md:pt-12"
    >
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid gap-8 border-t border-foreground/20 py-10 md:grid-cols-[1fr_2fr] md:gap-12 md:py-12">
          <p className="text-xs tracking-[0.14em] text-foreground/60">
            {collaborateTeaserCopy.subtitle}
          </p>
          <div>
            <h2 className="max-w-xl font-cormorant text-4xl font-light leading-tight md:text-5xl">
              {collaborateTeaserCopy.title}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-foreground/70">
              {collaborateTeaserCopy.description}
            </p>
            <Link
              href="/collaborate"
              className="mt-7 inline-flex items-center gap-2 border-b border-current py-1 text-sm transition-opacity hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo"
            >
              {collaborateTeaserCopy.ctaLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
