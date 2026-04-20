// App root — stitches screens, manages flow state, wires tweaks
// (useState/useEffect/useRef already destructured in app-primitives.jsx)

const FLOW = ['home', 'intake', 'history', 'exam', 'imaging', 'labs', 'decision', 'consequence', 'debrief'];

function applyTweaks(t) {
  document.documentElement.dataset.theme = t.theme;
  document.documentElement.style.setProperty('--accent', t.accent);
  // derive soft version
  const hex = t.accent.replace('#','');
  const r = parseInt(hex.slice(0,2),16), g = parseInt(hex.slice(2,4),16), b = parseInt(hex.slice(4,6),16);
  document.documentElement.style.setProperty('--accent-soft', `rgba(${r},${g},${b},${t.theme==='dark'?0.16:0.10})`);
}

function App() {
  const [tweaks, setTweaksState] = useState(window.TWEAKS || { theme: 'light', accent: '#DC2626' });
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [screen, setScreen] = useState('home');
  const [decision, setDecision] = useState(null);
  const [timer, setTimer] = useState(270);

  useEffect(() => { applyTweaks(tweaks); }, [tweaks]);

  // Tweaks protocol
  useEffect(() => {
    const onMsg = (e) => {
      const d = e.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === '__activate_edit_mode') setTweaksOpen(true);
      if (d.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // Timer — counts down when in workup/decision screens
  useEffect(() => {
    const runs = ['intake','history','exam','imaging','labs','decision'];
    if (!runs.includes(screen)) return;
    const id = setInterval(() => setTimer(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [screen]);

  const go = (next) => {
    if (next === 'home') setTimer(270);
    setScreen(next);
    // scroll the phone viewport to top
    setTimeout(() => {
      const scroller = document.querySelector('[data-phone-scroll]');
      if (scroller) scroller.scrollTop = 0;
    }, 30);
  };

  const setTweaks = (patch) => {
    const next = { ...tweaks, ...patch };
    setTweaksState(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
  };

  return (
    <div className="device-wrap">
      <PhoneShell>
        {screen === 'home' &&
          <ScreenHome onStart={() => go('intake')} />}
        {screen === 'intake' &&
          <ScreenIntake onBack={() => go('home')} onContinue={() => go('history')} />}
        {screen === 'history' &&
          <ScreenHistory timer={timer} onBack={() => go('intake')} onContinue={() => go('exam')} />}
        {screen === 'exam' &&
          <ScreenExam timer={timer} onBack={() => go('history')} onContinue={() => go('imaging')} />}
        {screen === 'imaging' &&
          <ScreenImaging timer={timer} onBack={() => go('exam')} onContinue={() => go('labs')} />}
        {screen === 'labs' &&
          <ScreenLabs timer={timer} onBack={() => go('imaging')} onContinue={() => go('decision')} />}
        {screen === 'decision' &&
          <ScreenDecision timer={timer} onBack={() => go('labs')} onDecide={(id) => { setDecision(id); go('consequence'); }} />}
        {screen === 'consequence' && decision &&
          <ScreenConsequence decisionId={decision} onDebrief={() => go('debrief')} />}
        {screen === 'debrief' && decision &&
          <ScreenDebrief decisionId={decision}
            onHome={() => { setDecision(null); go('home'); }}
            onReplay={() => { setDecision(null); go('intake'); }} />}
      </PhoneShell>

      <FlowMap screen={screen} />

      <TweaksPanel open={tweaksOpen} tweaks={tweaks} setTweaks={setTweaks} />
    </div>
  );
}

// Thin wrapper around IOSDevice that forces scroll container to a specific node and respects dark
function PhoneShell({ children }) {
  const theme = document.documentElement.dataset.theme;
  const dark = theme === 'dark';
  return (
    <div style={{
      width: 402, height: 874, borderRadius: 48, overflow: 'hidden',
      position: 'relative', background: 'var(--bg)',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12), 0 0 0 8px #1a1a1d',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
    }}>
      {/* dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 126, height: 37, borderRadius: 24, background: '#000', zIndex: 50,
      }} />
      {/* status bar absolute */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
        <IOSStatusBar dark={dark} />
      </div>
      {/* scrollable content, starts below status bar */}
      <div data-phone-scroll style={{
        position: 'absolute', inset: 0, paddingTop: 54,
        overflowY: 'auto', overflowX: 'hidden',
      }}>
        {children}
        <div style={{ height: 34 }} />
      </div>
      {/* home indicator */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 60,
        height: 34, display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
        paddingBottom: 8, pointerEvents: 'none',
      }}>
        <div style={{
          width: 139, height: 5, borderRadius: 100,
          background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)',
        }} />
      </div>
    </div>
  );
}

// Small flow indicator under the phone so reviewers can see + jump to screens
function FlowMap({ screen }) {
  return (
    <div style={{
      display: 'flex', gap: 4, alignItems: 'center',
      padding: '8px 12px', borderRadius: 999,
      background: 'rgba(255,255,255,0.65)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(15,23,42,0.08)',
      fontFamily: '-apple-system, system-ui, sans-serif',
    }}>
      {FLOW.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div className="mono" style={{
            fontSize: 10, letterSpacing: 0.04,
            padding: '4px 8px', borderRadius: 999,
            background: screen === s ? '#0F172A' : 'transparent',
            color: screen === s ? '#fff' : '#64748B',
            fontWeight: 600, textTransform: 'uppercase',
          }}>{s}</div>
          {i < FLOW.length - 1 && <span style={{ color: '#CBD5E1', fontSize: 10 }}>·</span>}
        </div>
      ))}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
