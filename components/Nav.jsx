const Nav = ({ onNavigate }) => {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    ['Services', 'services'],
    ['Process', 'process'],
    ['Work', 'gallery'],
    ['Reviews', 'testimonials'],
    ['FAQ', 'faq'],
  ];

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav className="nav" style={{ boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,.04)' : 'none' }}>
      <div className="container nav-inner">
        <a href="#" className="nav-logo" onClick={go('top')}>
          <span className="nav-logo-mark"></span>
          <span>BIERBACH<span style={{ color: 'var(--muted)', fontWeight: 500, marginLeft: 6 }}>/Construction</span></span>
        </a>
        <div className="nav-links">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={go(id)}>{label}</a>
          ))}
        </div>
        <div className="nav-cta">
          <div className="nav-phone">
            <span className="nav-phone-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </span>
            <a href="tel:+18569043234">(856) 904-3234</a>
          </div>
          <a href="#contact" onClick={go('contact')} className="btn btn-primary">Free Estimate</a>
          <button className="nav-burger" onClick={() => setOpen(o => !o)} aria-label="menu">
            <span></span><span></span><span></span>
          </button>
        </div>
        <div className={`nav-mobile ${open ? 'open' : ''}`}>
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={go(id)}>{label}</a>
          ))}
          <a href="#contact" onClick={go('contact')} style={{ color: 'var(--accent-deep)' }}>Free Estimate →</a>
        </div>
      </div>
    </nav>
  );
};

window.Nav = Nav;
