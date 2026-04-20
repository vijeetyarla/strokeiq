// Tweaks panel — theme + accent color
const ACCENTS = [
  { name: 'Clinical red',   hex: '#DC2626' },
  { name: 'Deep rose',      hex: '#BE123C' },
  { name: 'Indigo',         hex: '#4F46E5' },
  { name: 'Teal',           hex: '#0D9488' },
  { name: 'Amber',          hex: '#B45309' },
];

function TweaksPanel({ open, tweaks, setTweaks }) {
  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', right: 20, bottom: 20, zIndex: 999,
      width: 280, padding: 14,
      background: 'var(--surface)', color: 'var(--ink)',
      border: '1px solid var(--hair-strong)',
      borderRadius: 14,
      boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
      fontFamily: '-apple-system, system-ui, sans-serif',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontWeight: 700, letterSpacing: -0.2 }}>Tweaks</div>
        <div className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase' }}>Live</div>
      </div>

      <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08, margin: '8px 0 6px' }}>Theme</div>
      <div style={{ display: 'flex', gap: 6 }}>
        {['light', 'dark'].map(k => (
          <button key={k} onClick={() => setTweaks({ theme: k })}
            style={{
              flex: 1, padding: '8px 10px', borderRadius: 10, cursor: 'pointer',
              background: tweaks.theme === k ? 'var(--ink)' : 'var(--surface-2)',
              color: tweaks.theme === k ? 'var(--surface)' : 'var(--ink-2)',
              border: 0, fontFamily: 'inherit', fontWeight: 600, fontSize: 12, textTransform: 'capitalize',
            }}>{k}</button>
        ))}
      </div>

      <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08, margin: '12px 0 6px' }}>Accent</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {ACCENTS.map(a => (
          <button key={a.hex} onClick={() => setTweaks({ accent: a.hex })}
            title={a.name}
            style={{
              width: 32, height: 32, borderRadius: 999, cursor: 'pointer',
              background: a.hex, border: tweaks.accent === a.hex ? '3px solid var(--ink)' : '1px solid var(--hair)',
              boxShadow: tweaks.accent === a.hex ? '0 0 0 2px var(--surface) inset' : 'none',
              padding: 0,
            }}/>
        ))}
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 10, lineHeight: 1.4 }}>
        Use the toolbar toggle to hide this panel.
      </div>
    </div>
  );
}

Object.assign(window, { TweaksPanel, ACCENTS });
