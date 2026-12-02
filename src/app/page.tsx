import { Instagram, Music2, Youtube } from "lucide-react";
import { ReleaseCue } from "@/components/release-cue";
import { ArtistLink } from "@/components/artist-link";
import { HeroPortrait } from "@/components/hero-portrait";
import { OptionalAnalytics } from "@/components/optional-analytics";
import { artistLinks, release } from "@/content/site-content";

export default function Home() {
  return (
    <>
      <header className="masthead">
        <a className="signature" href="#single" aria-label="Ally home">
          <img className="wordmark" src="/release/ally-wordmark.png" width="854" height="600" alt="" />
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#artist">Artist</a>
          <a href="#contact">Contact</a>
        </nav>
        <ArtistLink className="channel-link" to="youtube" aria-label="Ally on YouTube">
          <Youtube aria-hidden="true" size={22} /><span>YouTube</span>
        </ArtistLink>
      </header>
      <main id="main-content">
        <section className="poster" id="single" aria-labelledby="song-title">
          <HeroPortrait />
          <div className="poster-content">
            <h1 id="song-title" lang="bg">
              <img src="/release/lettering.webp" alt={release.title} width="1280" height="725" fetchPriority="high" />
            </h1>
            <p className="latin-title">{release.transliteration}</p>
            <ReleaseCue />
          </div>
        </section>
        <section className="artist" id="artist" aria-labelledby="artist-title">
          <div className="artist-inner">
            <img className="artist-photo" src="/release/ally-in-blue.webp" width="1600" height="897" loading="lazy" alt="Ally in a white dress, one hand raised to her face, framed by translucent blue drapes" />
            <div className="artist-copy">
              <h2 id="artist-title">
                <img className="wordmark" src="/release/ally-wordmark.png" width="854" height="600" alt="Ally" />
              </h2>
              <p>Ally is an up-and-coming R&amp;B and pop artist developing a new style for the Bulgarian music scene.</p>
              <div className="artist-links">
                <ArtistLink to="youtube"><Youtube aria-hidden="true" size={20} />YouTube</ArtistLink>
                <ArtistLink to="instagram"><Instagram aria-hidden="true" size={17} />Instagram</ArtistLink>
                <ArtistLink to="tiktok"><Music2 aria-hidden="true" size={17} />TikTok</ArtistLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" aria-labelledby="booking-title">
        <div className="footer-inner">
          <div className="booking-info">
            <h2 className="eyebrow" id="booking-title">Booking</h2>
            <ArtistLink className="email" to="email">{artistLinks.email.slice(7)}</ArtistLink>
          </div>
          <div className="footer-meta">
            <p className="copyright">© {new Date().getFullYear()} Alexandrina Kushinchanova</p>
            <p className="site-credit">
              {/* Use a new document so the preference page has no active analytics listeners. */}
              <a href="/privacy">Privacy &amp; analytics</a><span aria-hidden="true"> · </span>Site by <a href="https://strahil.dev/">Strahil Peykov</a>
            </p>
          </div>
        </div>
      </footer>
      <OptionalAnalytics />
    </>
  );
}
