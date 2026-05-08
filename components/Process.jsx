const Process = () => {
  const steps = [
    { n: '1', t: 'Walk-through', d: "We meet at your house, listen to what you're trying to fix, and measure twice. No pressure, no canned pitch." },
    { n: '2', t: 'Fixed quote', d: "You get a line-item estimate within a week — materials, labor, timeline. The number on top is the number you pay." },
    { n: '3', t: 'Build', d: "Daily updates from your lead carpenter. Same crew, start to finish. Site swept clean every night." },
    { n: '4', t: 'Walk-back', d: "We do the punch list with you, not for you. Two-year workmanship warranty, all in writing." },
  ];

  return (
    <section className="process section-pad" id="process">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{ color: 'rgba(247,244,238,.6)' }}>How we work</div>
            <h2 style={{ marginTop: 16 }}>Four steps.<br/>No surprises.</h2>
          </div>
          <p>
            Most homeowners we meet have been burned before — by a contractor who ghosted, a quote
            that doubled, or a job that dragged into next year. We built our process to fix that.
          </p>
        </div>
        <div className="process-steps">
          {steps.map(s => (
            <div className="step" key={s.n}>
              <div className="step-num">{s.n}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Process = Process;
