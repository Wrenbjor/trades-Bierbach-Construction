const App = () => (
  <React.Fragment>
    <window.Nav />
    <window.Hero />
    <window.Services />
    <window.Process />
    <window.Gallery />
    <window.BeforeAfter />
    <window.Testimonials />
    <window.FAQ />
    <window.Contact />
    <window.Footer />
    <window.TweaksUI />
  </React.Fragment>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
