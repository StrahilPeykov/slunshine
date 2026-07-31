import {
  lessonCardCopy,
  lessonFeatures,
  lessonOfferings,
  lessonsSectionCopy,
} from "@/content/site-content";

export function Lessons() {
  return (
    <section id="lessons" className="scroll-mt-20 pb-12 pt-16 md:pb-16 md:pt-20">
      <div className="container mx-auto max-w-6xl px-4">
        <header className="grid gap-4 border-t border-foreground/20 pt-6 md:grid-cols-[1fr_2fr] md:gap-12">
          <p className="text-xs tracking-[0.14em] text-foreground/60">03 / LESSONS</p>
          <div>
            <h2 className="font-cormorant text-[clamp(3rem,6vw,5rem)] font-light leading-none">
              {lessonsSectionCopy.title}
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-foreground/70">
              {lessonsSectionCopy.description}
            </p>
          </div>
        </header>

        <div className="mt-14 grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:gap-20">
          <div className="border-t border-foreground/20">
            {lessonOfferings.map((offering, index) => (
              <article
                key={offering.id}
                className="grid grid-cols-[2.5rem_1fr] gap-5 border-b border-foreground/20 py-7 md:grid-cols-[3.5rem_1fr]"
              >
                <span className="text-sm text-foreground/45">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-playfair text-2xl">{offering.title}</h3>
                  <p className="mt-2 max-w-lg leading-7 text-foreground/65">
                    {offering.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <aside className="md:border-l md:border-foreground/20 md:pl-10">
            <h3 className="font-cormorant text-4xl font-light">
              {lessonCardCopy.title}
            </h3>
            <p className="mt-5 leading-7 text-foreground/70">
              {lessonCardCopy.description}
            </p>
            <ul className="mt-7 space-y-3 border-y border-foreground/20 py-5 text-sm">
              {lessonFeatures.map((feature) => (
                <li key={feature.id}>{feature.text}</li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-foreground/60">
              {lessonCardCopy.ctaPrompt}
            </p>
            <a
              href="#contact"
              className="mt-5 inline-flex min-h-12 items-center border border-foreground bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-transparent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilacHalo"
            >
              {lessonCardCopy.ctaLabel}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
