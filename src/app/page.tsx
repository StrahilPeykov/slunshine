import { Instagram, Music2, Play, Youtube } from "lucide-react";
import { TeaserPlayer } from "@/components/teaser-player";
import { HeroPortrait } from "@/components/hero-portrait";
import { artistLinks, release } from "@/content/site-content";

export default function Home() {
  const discLabel = (
    <>
      <span className="mini-disc" aria-hidden="true" />
      <Play size={12} fill="currentColor" strokeWidth={1} aria-hidden="true" />
      <span>{release.listenUrl ? <>Listen to <span lang="bg">{release.title}</span></> : "Watch teaser"}</span>
    </>
  );

  return (
    <>
      <header className="masthead">
        <a className="signature" href="#single" aria-label="Ally home">Ally</a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#artist">Artist</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="channel-link" href={artistLinks.youtube} aria-label="Ally on YouTube">
          <Youtube aria-hidden="true" size={22} /><span>YouTube</span>
        </a>
      </header>
      <main id="main-content">
        <section className="poster" id="single" aria-labelledby="song-title">
          <HeroPortrait />
          <div className="poster-content">
            <h1 id="song-title" lang="bg">
              <img src="/release/lettering.webp" alt={release.title} width="1280" height="725" fetchPriority="high" />
            </h1>
            <p className="latin-title">{release.transliteration}</p>
            <div className="release-cue">
              <p className="timing">{release.timing}</p>
              {release.listenUrl ? (
                <a className="teaser-link" href={release.listenUrl}>{discLabel}</a>
              ) : (
                <TeaserPlayer>{discLabel}</TeaserPlayer>
              )}
            </div>
          </div>
        </section>
        <section className="artist" id="artist" aria-labelledby="artist-title">
          <div className="artist-inner">
            <img className="artist-photo" src="/release/ally-in-blue.webp" width="1600" height="897" loading="lazy" alt="Ally in a white dress, one hand raised to her face, framed by translucent blue drapes" />
            <div className="artist-copy">
              <h2 id="artist-title">Ally</h2>
              <p>Ally is an up-and-coming R&amp;B and pop artist developing a new style for the Bulgarian music scene.</p>
              <div className="artist-links">
                <a href={artistLinks.youtube}><Youtube aria-hidden="true" size={20} />YouTube</a>
                <a href={artistLinks.instagram}><Instagram aria-hidden="true" size={17} />Instagram</a>
                <a href={artistLinks.tiktok}><Music2 aria-hidden="true" size={17} />TikTok</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" aria-labelledby="booking-title">
        <div className="footer-inner">
          <div className="booking-info">
            <h2 className="eyebrow" id="booking-title">Booking</h2>
            <a className="email" href={artistLinks.email}>{artistLinks.email.slice(7)}</a>
          </div>
          <div className="footer-meta">
            <p className="copyright">© {new Date().getFullYear()} Alexandrina Kushinchanova</p>
            <p className="site-credit">Site by <a href="https://strahil.dev/">Strahil Peykov</a></p>
          </div>
        </div>
      </footer>
    </>
  );
}
