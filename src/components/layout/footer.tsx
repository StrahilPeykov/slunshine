"use client";

import { BrandWordmark } from "@/components/common/brand-wordmark";
import { SocialLinks } from "@/components/common/social-links";
import { useTheme } from "@/components/providers/theme-provider";
import { footerCopy } from "@/content/site-content";
import { cn } from "@/lib/utils";

export function Footer() {
  const { theme } = useTheme();

  return (
    <footer
      className={cn(
        "relative border-t border-foreground/15 py-10",
        theme === "night" ? "bg-midnightNavy" : "bg-white/50",
      )}
    >
      <div className="container mx-auto flex max-w-6xl flex-col gap-7 px-4 md:flex-row md:items-end md:justify-between">
        <div>
          <BrandWordmark />
          <p className="mt-3 text-sm text-foreground/70">
            © {new Date().getFullYear()} {footerCopy.copyrightName}
          </p>
          <p className="mt-1 text-xs text-foreground/60">
            {footerCopy.creditPrefix}{" "}
            <a
              href={footerCopy.creditHref}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-current/40 text-foreground/80 transition-colors hover:border-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo"
            >
              {footerCopy.creditName}
            </a>
          </p>
        </div>
        <SocialLinks
          size="md"
          platforms={["instagram", "tiktok", "youtube", "spotify"]}
        />
      </div>
    </footer>
  );
}
