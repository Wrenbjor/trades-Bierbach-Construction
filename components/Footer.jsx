const Footer = () => (
  <footer className="footer">
    <div className="tape-rule"></div>
    <div className="container">
      <div className="footer-grid">
        <div className="footer-brand">
          <h3>BIERBACH<span style={{ color: 'var(--accent)' }}>/</span>Construction</h3>
          <p>
            Family-owned general contractor serving South Jersey since 1987. Renovations,
            remodels, additions, and the kind of carpentry your grandfather would recognize.
          </p>
        </div>
        <div>
          <h5>Services</h5>
          <ul>
            <li><a href="#services">Kitchens</a></li>
            <li><a href="#services">Bathrooms</a></li>
            <li><a href="#services">Whole-home</a></li>
            <li><a href="#services">Additions</a></li>
            <li><a href="#services">Decks</a></li>
          </ul>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li><a href="#process">Our process</a></li>
            <li><a href="#gallery">Project gallery</a></li>
            <li><a href="#testimonials">Reviews</a></li>
            <li><a href="#faq">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h5>Contact</h5>
          <ul>
            <li><a href="tel:+18569043234">(856) 904-3234</a></li>
            <li><a href="mailto:hello@bierbachconstruction.com" style={{ textDecoration: 'none' }}>hello@bierbach<br/>construction.com</a></li>
            <li>South Jersey</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Bierbach Construction LLC · NJ HIC #13VH09000000</span>
        <span>Licensed · Bonded · Insured</span>
      </div>
    </div>
  </footer>
);

window.Footer = Footer;
