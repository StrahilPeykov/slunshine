import {
  musicReleasesCopy,
  socialLinks,
  type ReleaseItem,
} from "@/content/site-content";

interface ReleasesProps {
  releases: ReadonlyArray<ReleaseItem>;
}

export function Releases({ releases }: ReleasesProps) {
  return (
    <div>
      <div className="mb-7 grid gap-3 md:grid-cols-[1fr_2fr_auto] md:items-end md:gap-12">
        <h3 className="font-playfair text-xl">{musicReleasesCopy.title}</h3>
        <p className="text-sm text-foreground/65">
          {musicReleasesCopy.description}
        </p>
        <a
          href={socialLinks.spotify.href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit border-b border-current py-1 text-sm transition-opacity hover:opacity-60"
        >
          Follow on Spotify ↗
        </a>
      </div>

      <div className="border-t border-foreground/20">
        {releases.map((release, index) => (
          <article
            key={release.title}
            className="grid gap-5 border-b border-foreground/20 py-7 md:grid-cols-[3rem_1.2fr_2fr_auto] md:items-start md:gap-8"
          >
            <span className="text-sm text-foreground/45">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h4 className="font-playfair text-2xl">{release.title}</h4>
              <p className="mt-1 text-sm text-foreground/60">
                {release.type} · {release.genre}
              </p>
            </div>
            <div>
              <p className="leading-7 text-foreground/70">{release.description}</p>
              <p className="mt-2 text-sm text-foreground/50">{release.releaseDate}</p>
              {release.teaserUrl && (
                <audio
                  controls
                  preload="none"
                  src={release.teaserUrl}
                  className="mt-4 w-full"
                  aria-label={`Teaser preview of ${release.title}`}
                />
              )}
            </div>
            <span className="w-fit border border-foreground/20 px-3 py-1 text-xs tracking-wide text-foreground/60">
              {release.status}
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}
