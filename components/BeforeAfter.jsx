const BeforeAfter = () => {
  const [pos, setPos] = React.useState(50);
  const ref = React.useRef(null);
  const dragging = React.useRef(false);

  const updateFromClientX = (clientX) => {
    const r = ref.current.getBoundingClientRect();
    const p = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
    setPos(p);
  };

  const onDown = (e) => {
    dragging.current = true;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    updateFromClientX(x);
  };
  const onMove = (e) => {
    if (!dragging.current) return;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    updateFromClientX(x);
  };
  const onUp = () => { dragging.current = false; };

  React.useEffect(() => {
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, []);

  return (
    <section className="ba-wrap section-pad">
      <div className="container">
        <div className="ba-card">
          <div className="ba-info">
            <div className="eyebrow">Featured · before &amp; after</div>
            <h3 style={{ marginTop: 16 }}>1962 ranch, brought into the present.</h3>
            <p>
              Original kitchen had a bulkhead, a soffit, and a window over the sink that
              looked into the garage. We pulled the wall to the dining room, raised the
              ceiling, and re-routed the run so the new island faces the yard. Eleven weeks,
              start to finish.
            </p>
            <div className="ba-stats">
              <div className="ba-stat">
                <div className="ba-stat-num">11<span style={{ fontSize: 18 }}>wk</span></div>
                <div className="ba-stat-label">Build time</div>
              </div>
              <div className="ba-stat">
                <div className="ba-stat-num">340<span style={{ fontSize: 18 }}>sf</span></div>
                <div className="ba-stat-label">Gut renovation</div>
              </div>
              <div className="ba-stat">
                <div className="ba-stat-num">$0</div>
                <div className="ba-stat-label">Change orders</div>
              </div>
            </div>
            <a href="#contact" className="btn btn-ghost"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>
              Start your project
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </a>
          </div>

          <div
            className="ba"
            ref={ref}
            onMouseDown={onDown}
            onTouchStart={onDown}
            style={{ '--pos': `${pos}%` }}
          >
            <span className="ba-tag before">Before</span>
            <span className="ba-tag after">After</span>
            <div className="ba-img before">
              <img src="generated-images/before-1962-dark-kitchen.jpg" alt="Before: 1962 kitchen with dark cabinets" className="ba-img-inner" />
            </div>
            <div className="ba-img after">
              <img src="generated-images/after-open-walnut-kitchen.jpg" alt="After: open kitchen with walnut island" className="ba-img-inner" />
            </div>
            <div className="ba-handle"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

window.BeforeAfter = BeforeAfter;
