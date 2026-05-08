const Hero = () => (
  <section className="hero" id="top">
    <div className="hero-bg-text">RENOVATE</div>
    <div className="container">
      <div className="hero-grid">
        <div>
          <div className="eyebrow" style={{ color: 'rgba(247,244,238,.65)' }}>
            Family Owned · NJ Licensed &amp; Insured
          </div>
          <h1 style={{ marginTop: 24 }}>
            Built right<br/>
            the <span className="accent">first</span> time.
          </h1>
          <p className="lede">
            Three generations of carpenters working the same way our grandfather did —
            on time, on budget, and on the level. We renovate kitchens, baths, and whole
            homes across South Jersey, and we treat your house like our own.
          </p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary"
               onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>
              Get a free estimate
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
            <a href="#gallery" className="btn btn-ghost-light"
               onClick={(e) => { e.preventDefault(); document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' }); }}>
              See our work
            </a>
          </div>
          <div className="hero-meta">
            <div className="hero-meta-item"><span className="dot"></span>NJ Lic. #13VH09000000</div>
            <div className="hero-meta-item"><span className="dot"></span>Fully insured</div>
            <div className="hero-meta-item"><span className="dot"></span>Family owned since 1987</div>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <div className="hero-photo">
            <img src="generated-images/hero-craftsman.jpg" alt="Craftsman working on a kitchen renovation with warm afternoon light" className="hero-photo-img" />
          </div>
          <div className="hero-stamp">
            <div className="hero-stamp-num">38<span style={{ fontSize: 22 }}>yrs</span></div>
            <div className="hero-stamp-label">Building South Jersey</div>
          </div>
        </div>
      </div>
    </div>
    <div className="tape-rule"></div>
  </section>
);

window.Hero = Hero;
