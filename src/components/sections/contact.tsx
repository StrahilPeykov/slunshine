import { ArrowUpRight } from "lucide-react";
import {
  contactCopy,
  contactSectionCopy,
  socialLinks,
} from "@/content/site-content";

export function Contact() {
  const options = [
    {
      label: "Email",
      value: socialLinks.email.handle,
      note: contactCopy.emailCta,
      href: socialLinks.email.href,
      external: false,
    },
    {
      label: "Instagram",
      value: socialLinks.instagram.handle,
      note: contactCopy.instagramCta,
      href: socialLinks.instagram.href,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-20">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="grid gap-12 border-t border-foreground/20 pt-7 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:gap-24">
          <header>
            <p className="text-xs tracking-[0.14em] text-foreground/60">
              04 / CONTACT
            </p>
            <h2 className="mt-7 max-w-md font-cormorant text-[clamp(3.5rem,5vw,4.75rem)] font-light leading-[0.92] md:whitespace-nowrap">
              {contactSectionCopy.title}
            </h2>
            <p className="mt-6 max-w-md leading-7 text-foreground/70">
              {contactSectionCopy.description}
            </p>
            <p className="mt-9 max-w-sm border-l border-foreground/30 pl-4 text-sm leading-6 text-foreground/60">
              {contactCopy.responseNote}
            </p>
          </header>

          <div className="border-t border-foreground/20">
            {options.map((option) => (
              <a
                key={option.label}
                href={option.href}
                target={option.external ? "_blank" : undefined}
                rel={option.external ? "noopener noreferrer" : undefined}
                className="group grid gap-5 border-b border-foreground/20 py-7 transition-colors hover:bg-foreground/[0.035] sm:grid-cols-[1fr_auto] sm:items-end sm:px-4 sm:py-9"
              >
                <span>
                  <span className="block text-xs tracking-[0.12em] text-foreground/55">
                    {option.label.toUpperCase()}
                  </span>
                  <span className="mt-3 block break-words font-cormorant text-[clamp(2.35rem,4vw,4rem)] font-light leading-none">
                    {option.value}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 whitespace-nowrap pb-1 text-sm">
                  {option.note}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
