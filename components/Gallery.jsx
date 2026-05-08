const galleryItems = [
  { id: 1, cat: 'Kitchen', title: 'Cherry Hill Galley Kitchen', loc: 'Cherry Hill · 2025', size: 'tall', image: 'kitchen-walnut-soapstone.jpg' },
  { id: 2, cat: 'Bath', title: 'Marble Master Bath', loc: 'Moorestown · 2025', size: 'wide', image: 'master-bath-marble-brass.jpg' },
  { id: 3, cat: 'Addition', title: 'Two-Story Rear Addition', loc: 'Haddonfield · 2024', size: 'medium', image: 'exterior-rear-addition.jpg' },
  { id: 4, cat: 'Kitchen', title: 'Open-Concept Kitchen', loc: 'Voorhees · 2024', size: 'normal', image: 'kitchen-open-island.jpg' },
  { id: 5, cat: 'Whole Home', title: 'Mid-Century Restoration', loc: 'Marlton · 2024', size: 'normal', image: 'living-room-finished.jpg' },
  { id: 6, cat: 'Deck', title: 'Hardwood Wraparound', loc: 'Medford · 2023', size: 'wide', image: 'deck-sunset.jpg' },
  { id: 7, cat: 'Bath', title: 'Powder Room Refresh', loc: 'Mt. Laurel · 2023', size: 'medium', image: 'powder-room-pedestal.jpg' },
  { id: 8, cat: 'Whole Home', title: 'Farmhouse Renovation', loc: 'Tabernacle · 2023', size: 'normal', image: 'exterior-farmhouse-front.jpg' },
];

const Gallery = () => {
  const cats = ['All', 'Kitchen', 'Bath', 'Addition', 'Whole Home', 'Deck'];
  const [active, setActive] = React.useState('All');
  const visible = active === 'All' ? galleryItems : galleryItems.filter(i => i.cat === active);

  return (
    <section className="section-pad" id="gallery" style={{ background: 'var(--paper)' }}>
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Recent work</div>
            <h2 style={{ marginTop: 16 }}>Eight years.<br/>Two hundred homes.</h2>
          </div>
          <p>
            Browse a few we're proud of. Want to see one in person? Several of our clients are happy
            to host walk-throughs — just ask.
          </p>
        </div>

        <div className="gallery-filter">
          {cats.map(c => (
            <button key={c} className={`gallery-chip ${active === c ? 'active' : ''}`} onClick={() => setActive(c)}>
              {c}{c !== 'All' && (
                <span style={{ marginLeft: 6, opacity: .55, fontFamily: 'var(--mono-font)', fontSize: 11 }}>
                  {galleryItems.filter(i => i.cat === c).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {visible.map(item => (
            <div className={`gallery-item ${item.size}`} key={item.id}>
              <img src={`generated-images/${item.image}`} alt={item.title} className="gallery-img" />
              <div className="gallery-overlay">
                <p>{item.cat} · {item.loc}</p>
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

window.Gallery = Gallery;
