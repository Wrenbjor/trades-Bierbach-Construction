const Testimonials = () => {
  const items = [
    {
      stars: 5,
      quote: "They showed up exactly when they said they would. Every day. For three months. I didn't realize that was a thing contractors did.",
      name: 'Maria & Tom Hennessy',
      loc: 'Cherry Hill, NJ',
      initials: 'MH'
    },
    {
      stars: 5,
      quote: "Bid was the highest we got. Worth every penny. The trim work alone is better than the original 1920s carpentry it replaced.",
      name: 'Daniel Park',
      loc: 'Haddonfield, NJ',
      initials: 'DP'
    },
    {
      stars: 5,
      quote: "Joe found two structural issues my last contractor missed and just... fixed them. No drama, no upcharge. Hire this family.",
      name: 'Rachel Bowen',
      loc: 'Moorestown, NJ',
      initials: 'RB'
    },
  ];

  return (
    <section className="testimonials section-pad" id="testimonials">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">In their words</div>
            <h2 style={{ marginTop: 16 }}>What clients<br/>say after.</h2>
          </div>
          <p>
            We don't have a marketing department. Most of our work comes from neighbors talking
            to neighbors. Here's a small sample of recent reviews.
          </p>
        </div>
        <div className="test-grid">
          {items.map((t, i) => (
            <div className="test" key={i}>
              <div className="test-stars">{'★'.repeat(t.stars)}</div>
              <blockquote>"{t.quote}"</blockquote>
              <div className="test-foot">
                <div className="test-avatar">{t.initials}</div>
                <div>
                  <div className="test-name">{t.name}</div>
                  <div className="test-loc">{t.loc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Testimonials = Testimonials;
