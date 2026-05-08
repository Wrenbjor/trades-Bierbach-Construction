const Services = () => {
  const items = [
    {
      n: '01',
      title: 'Kitchen Renovations',
      desc: 'From cabinet refinishes to full gut-and-builds. We handle layout, plumbing, electric, tile, and finish work in-house.',
      tags: ['Cabinetry', 'Countertops', 'Tile', 'Lighting']
    },
    {
      n: '02',
      title: 'Bathroom Remodels',
      desc: 'Spa-quality master baths and quick powder-room refreshes. Waterproofing done by hand, the way it lasts.',
      tags: ['Tile', 'Vanities', 'Showers', 'Plumbing']
    },
    {
      n: '03',
      title: 'Whole-Home Remodels',
      desc: 'Open up the floor plan, raise the ceilings, finish the basement. We coordinate every trade so you have one number to call.',
      tags: ['Framing', 'Drywall', 'Flooring', 'Trim']
    },
    {
      n: '04',
      title: 'Additions & Dormers',
      desc: 'Bump-outs, second stories, and primary suite additions designed to look like they were always there.',
      tags: ['Foundation', 'Framing', 'Roofing']
    },
    {
      n: '05',
      title: 'Decks & Outdoor',
      desc: 'Composite and hardwood decks, pergolas, three-season rooms. Built to handle Jersey winters.',
      tags: ['Composite', 'Hardwood', 'Railings']
    },
    {
      n: '06',
      title: 'Carpentry & Trim',
      desc: 'Built-ins, wainscoting, custom mantels, crown molding. Old-school joinery, not glue and caulk.',
      tags: ['Built-ins', 'Trim', 'Doors']
    },
  ];

  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">What we build</div>
            <h2 style={{ marginTop: 16 }}>Renovations,<br/>done by hand.</h2>
          </div>
          <p>
            We're a small crew, which means the same lead carpenter who shows up for your estimate
            is the one finishing your trim six weeks later. No subbing out, no surprise faces.
          </p>
        </div>
        <div className="services-grid">
          {items.map(s => (
            <div className="service" key={s.n}>
              <div className="service-num">— {s.n}</div>
              <div className="service-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                </svg>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="service-tags">
                {s.tags.map(t => <span className="service-tag" key={t}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Services = Services;
