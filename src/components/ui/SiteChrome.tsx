export function SiteChrome() {
  return (
    <div className="ui-layer">
      <header className="site-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden />
          <span>YourBrand</span>
        </div>
        <nav className="nav" aria-label="Primary">
          <a className="active" href="#top">
            Home
          </a>
          <a href="#about">About Us</a>
          <a href="#journey">Journey</a>
          <a href="#milestones">Milestones</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>
        <button type="button" className="btn-gold-outline">
          Join Celebration +
        </button>
      </header>

      <main className="hero-grid" id="top">
        <section className="hero-copy">
          <h1>
            Celebrating
            <br />
            15 Years
          </h1>
          <p>
            A cinematic tribute to trust, excellence, and growth — forged in light, carried forward
            together.
          </p>
          <button type="button" className="hero-cta">
            Explore Our Journey →
          </button>
        </section>

        <div className="hero-center-tag">
          <div className="anniv">ANNIVERSARY</div>
          <div className="tagline">15 Years of Trust, Excellence &amp; Growth</div>
        </div>

        <aside className="side-rail" aria-label="Social">
          <div className="social">
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              FB
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer">
              X
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              in
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              IG
            </a>
          </div>
          <div className="scroll-hint">
            <span>Scroll Down</span>
            <span className="mouse" aria-hidden />
          </div>
        </aside>
      </main>
    </div>
  )
}
