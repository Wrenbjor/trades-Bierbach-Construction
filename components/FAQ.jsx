const FAQ = () => {
  const qs = [
    { q: 'How much does a typical kitchen remodel cost?', a: 'Most of our kitchen renovations run between $45,000 and $120,000 depending on size and finish level. We give you a fixed line-item quote before you sign anything — no "we\'ll figure it out as we go."' },
    { q: 'Are you licensed and insured?', a: 'Yes. Fully licensed in New Jersey (HIC #13VH09000000), and we carry $2M general liability plus full workers\' comp. Certificates available on request.' },
    { q: 'How long does a project usually take?', a: 'A bath is typically 3–5 weeks. A kitchen, 6–10 weeks. Whole-home work, 3–6 months. We\'ll give you a written calendar with milestones at quote time.' },
    { q: 'Do you handle permits and inspections?', a: 'Always. We pull every permit, schedule every inspection, and hand you a clean folder at the end with all the paperwork. You shouldn\'t have to chase the township.' },
    { q: 'What areas do you serve?', a: 'Burlington, Camden, and Gloucester counties primarily — Cherry Hill, Haddonfield, Moorestown, Medford, Mt. Laurel, Voorhees, and the surrounding towns.' },
    { q: 'Do you offer a warranty?', a: 'Two years on all workmanship, in writing. Manufacturer warranties on materials carry whatever the manufacturer offers, and we help you file claims if anything ever comes up.' },
  ];
  const [open, setOpen] = React.useState(0);

  return (
    <section className="faq-wrap section-pad" id="faq">
      <div className="container">
        <div className="faq-grid">
          <div>
            <div className="eyebrow">Common questions</div>
            <h2 style={{ marginTop: 16, fontSize: 'clamp(36px, 4vw, 56px)' }}>
              Answers, before<br/>you ask.
            </h2>
            <p style={{ color: 'var(--muted)', marginTop: 24, fontSize: 16, lineHeight: 1.6 }}>
              Don't see what you're looking for? Call us at <strong style={{ color: 'var(--ink)' }}>(856) 904-3234</strong> —
              we'd rather have a real conversation.
            </p>
          </div>

          <div className="faq-list">
            {qs.map((it, i) => (
              <div className={`faq-item ${open === i ? 'open' : ''}`} key={i}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                  <span>{it.q}</span>
                  <span className="faq-toggle">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </span>
                </button>
                <div className="faq-a">{it.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

window.FAQ = FAQ;
