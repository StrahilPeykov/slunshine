export function HeroPortrait() {
  return (
    <div className="portrait" aria-hidden="true">
      <picture>
        <source media="(max-width: 650px) and (orientation: portrait)" srcSet="/release/portrait-mobile.webp" />
        <img src="/release/ally.webp" alt="" fetchPriority="high" width="1920" height="1080" />
      </picture>
      <video className="portrait-motion" muted autoPlay playsInline preload="none" poster="/release/portrait-opening.webp">
        <source src="/release/portrait-glance.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
      </video>
    </div>
  );
}
