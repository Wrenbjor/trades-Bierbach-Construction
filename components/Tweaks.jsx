const TweaksUI = () => {
  const defaults = window.__TWEAK_DEFAULTS;
  const [tweaks, setTweak] = window.useTweaks(defaults);

  React.useEffect(() => {
    document.documentElement.style.setProperty('--accent', tweaks.accent);
    // derive a darker accent
    const c = tweaks.accent;
    document.documentElement.style.setProperty('--accent-deep', c);
    document.documentElement.style.setProperty('--heading-font',
      tweaks.headingFont === 'Archivo' ? "'Archivo', system-ui, sans-serif"
      : tweaks.headingFont === 'Space Grotesk' ? "'Space Grotesk', system-ui, sans-serif"
      : tweaks.headingFont === 'Bricolage Grotesque' ? "'Bricolage Grotesque', system-ui, sans-serif"
      : "'Archivo', system-ui, sans-serif");
  }, [tweaks]);

  // Lazy-load alternate google fonts
  React.useEffect(() => {
    if (document.getElementById('alt-fonts')) return;
    const link = document.createElement('link');
    link.id = 'alt-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Bricolage+Grotesque:wght@400;500;600;700;800&display=swap';
    document.head.appendChild(link);
  }, []);

  return (
    <window.TweaksPanel title="Tweaks">
      <window.TweakSection title="Brand">
        <window.TweakColor label="Accent color" value={tweaks.accent}
          onChange={(v) => setTweak('accent', v)} />
        <window.TweakSelect label="Heading font" value={tweaks.headingFont}
          options={['Archivo', 'Space Grotesk', 'Bricolage Grotesque']}
          onChange={(v) => setTweak('headingFont', v)} />
      </window.TweakSection>
    </window.TweaksPanel>
  );
};

window.TweaksUI = TweaksUI;
