import Image from "next/image";
import {
  aboutCurrentItems,
  aboutSectionCopy,
  aboutStoryParagraphs,
} from "@/content/site-content";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 pb-0 pt-16 md:pt-20">
      <div className="container mx-auto max-w-6xl px-4">
        <header className="mb-12 grid gap-4 border-t border-foreground/20 pt-6 md:grid-cols-[1fr_2fr] md:gap-12">
          <p className="text-xs tracking-[0.14em] text-foreground/60">02 / ABOUT</p>
          <h2 className="font-cormorant text-[clamp(3rem,6vw,5rem)] font-light leading-none">
            {aboutSectionCopy.title}
          </h2>
        </header>

        <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[46rem]">
            <Image
              src="/images/gallery/portrait-3.webp"
              alt="Portrait of Alexandrina"
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            {aboutStoryParagraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === 0
                    ? "font-cormorant text-3xl font-light leading-[1.25] md:text-4xl"
                    : "mt-7 leading-7 text-foreground/70"
                }
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-10 border-t border-foreground/20 pt-5">
              <h3 className="text-sm font-medium">Right now</h3>
              <ul className="mt-4 list-disc space-y-3 pl-5 text-foreground/70">
                {aboutCurrentItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/gallery/portrait-1.webp"
                  alt="Alexandrina in rehearsal"
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/gallery/portrait-2.webp"
                  alt="Alexandrina outdoors"
                  fill
                  sizes="(max-width: 768px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
