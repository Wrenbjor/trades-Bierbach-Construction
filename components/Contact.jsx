const Contact = () => {
  const [form, setForm] = React.useState({
    name: '', email: '', phone: '', project: 'Kitchen', budget: '', message: ''
  });
  const [errors, setErrors] = React.useState({});
  const [submitted, setSubmitted] = React.useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.email.trim()) e.email = 'Required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.phone.trim()) e.phone = 'Required';
    else if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Need 10 digits';
    if (!form.message.trim()) e.message = 'Tell us about the project';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const budgets = ['Under $25k', '$25–50k', '$50–100k', '$100k+', 'Not sure yet'];

  return (
    <section className="contact section-pad" id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <div className="eyebrow" style={{ color: 'rgba(247,244,238,.6)' }}>Get in touch</div>
            <h2 style={{ marginTop: 16 }}>Let's talk<br/>about your house.</h2>
            <p>
              Free in-home estimates within 48 hours. We'll bring measuring tape, a notepad,
              and an honest opinion. No high-pressure pitch.
            </p>

            <div className="contact-block">
              <div className="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <div className="contact-block-label">Call or text</div>
                <a href="tel:+18569043234" className="contact-block-value">(856) 904-3234</a>
              </div>
            </div>

            <div className="contact-block">
              <div className="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div>
                <div className="contact-block-label">Email</div>
                <a href="mailto:hello@bierbachconstruction.com" className="contact-block-value">hello@bierbachconstruction.com</a>
              </div>
            </div>

            <div className="contact-block">
              <div className="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <div className="contact-block-label">Service area</div>
                <div className="contact-block-value">South Jersey · 30-mile radius</div>
              </div>
            </div>

            <div className="contact-block">
              <div className="contact-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <div>
                <div className="contact-block-label">Hours</div>
                <div className="contact-block-value">Mon–Sat · 7am–6pm</div>
              </div>
            </div>
          </div>

          <div className="form">
            {!submitted ? (
              <form onSubmit={onSubmit} noValidate>
                <div className="form-row">
                  <div className={`field ${errors.name ? 'error' : ''}`}>
                    <label>Your name</label>
                    <input value={form.name} onChange={set('name')} placeholder="Jane Carpenter" />
                    {errors.name && <div className="field-error">{errors.name}</div>}
                  </div>
                  <div className={`field ${errors.phone ? 'error' : ''}`}>
                    <label>Phone</label>
                    <input value={form.phone} onChange={set('phone')} placeholder="(555) 123-4567" />
                    {errors.phone && <div className="field-error">{errors.phone}</div>}
                  </div>
                </div>
                <div className={`field ${errors.email ? 'error' : ''}`}>
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={set('email')} placeholder="jane@email.com" />
                  {errors.email && <div className="field-error">{errors.email}</div>}
                </div>
                <div className="field">
                  <label>Project type</label>
                  <select value={form.project} onChange={set('project')}>
                    <option>Kitchen</option>
                    <option>Bathroom</option>
                    <option>Whole-home remodel</option>
                    <option>Addition / dormer</option>
                    <option>Deck / outdoor</option>
                    <option>Carpentry / trim</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="field">
                  <label>Ballpark budget</label>
                  <div className="budget-pills">
                    {budgets.map(b => (
                      <button type="button" key={b}
                        className={`budget-pill ${form.budget === b ? 'active' : ''}`}
                        onClick={() => setForm({ ...form, budget: b })}>
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
                <div className={`field ${errors.message ? 'error' : ''}`}>
                  <label>Tell us about the project</label>
                  <textarea value={form.message} onChange={set('message')} placeholder="A few sentences on what you're hoping to do, and any timeline you have in mind." />
                  {errors.message && <div className="field-error">{errors.message}</div>}
                </div>
                <div className="form-submit">
                  <span className="form-note">We'll respond within one business day.</span>
                  <button type="submit" className="btn btn-primary">
                    Send request
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                  </button>
                </div>
              </form>
            ) : (
              <div className="form-success">
                <div className="form-success-icon">✓</div>
                <h3>Message sent.</h3>
                <p>We'll call you back at {form.phone} within one business day. Thanks, {form.name.split(' ')[0]}.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

window.Contact = Contact;
