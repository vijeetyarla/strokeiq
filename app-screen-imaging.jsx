// Imaging — NCCT head review with windowing + findings
function ScreenImaging({ onContinue, onBack, timer }) {
  const [slice, setSlice] = React.useState(4); // 0..8
  const [flags, setFlags] = React.useState({ hemorrhage: null, dense: null });

  const sliceTotal = 9;

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <PhoneHeader
        subtitle="Workup · Step 3 of 4"
        title="NCCT head"
        onBack={onBack}
        right={<TimerChip remaining={timer} />}
      />
      <div style={{ padding: '14px 18px 2px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <ProgressDots total={4} current={2} />
        <div style={{ flex: 1 }} />
        <div className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>08:14 acq · stroke protocol</div>
      </div>

      {/* CT viewer */}
      <div style={{ padding: '12px 18px' }}>
        <div style={{
          background: '#000', borderRadius: 16, overflow: 'hidden',
          position: 'relative', aspectRatio: '1 / 1',
        }}>
          {/* HUD */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, padding: 10,
            display: 'flex', justifyContent: 'space-between',
            color: 'rgba(255,255,255,0.7)', zIndex: 2,
            fontSize: 10, letterSpacing: 0.08,
          }} className="mono">
            <div>CHEN, MARGARET · 68F · {CASE.patient.mrn}</div>
            <div>AX · W:80 L:40</div>
          </div>
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, padding: 10,
            display: 'flex', justifyContent: 'space-between',
            color: 'rgba(255,255,255,0.7)', zIndex: 2,
            fontSize: 10, letterSpacing: 0.08,
          }} className="mono">
            <div>SLICE {slice + 1}/{sliceTotal}</div>
            <div>L ▸ R · A ▸ P</div>
          </div>

          {/* The "CT image" — stylized brain SVG */}
          <CTImage slice={slice} />

          {/* sweep scanline */}
          <div style={{
            position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 0, bottom: 0, width: '40%',
              background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)',
              animation: 'sweep 6s linear infinite',
            }} />
          </div>
        </div>
        {/* slice scrubber */}
        <div style={{ padding: '14px 4px 4px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>BASE</div>
          <input type="range" min={0} max={sliceTotal - 1} value={slice}
            onChange={e => setSlice(+e.target.value)}
            style={{ flex: 1, accentColor: 'var(--ink)' }} />
          <div className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>VERTEX</div>
        </div>
      </div>

      {/* findings */}
      <div style={{ padding: '4px 18px 18px' }}>
        <SectionLabel>Findings · your read</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <FindingRow label="Hemorrhage present?" value={flags.hemorrhage} onChange={v => setFlags(f => ({ ...f, hemorrhage: v }))} correct="no" answer="No acute hemorrhage" />
          <FindingRow label="Hyperdense MCA sign?" value={flags.dense} onChange={v => setFlags(f => ({ ...f, dense: v }))} correct="yes" answer="Yes — left M1 hyperdensity" />
        </div>
        <div style={{ marginTop: 12 }}>
          <Card>
            <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08, marginBottom: 6 }}>Radiology prelim</div>
            <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              No acute hemorrhage. Loss of gray-white differentiation in the left insular ribbon.
              Hyperdense left M1 segment. <span style={{ color: 'var(--ink)', fontWeight: 600 }}>ASPECTS 7.</span>
            </div>
          </Card>
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <PhoneActionBar>
        <Button kind="primary" full onClick={onContinue}
          icon={<Icon name="arrow-right" size={15} color="#fff"/>}>Review labs</Button>
      </PhoneActionBar>
    </div>
  );
}

function FindingRow({ label, value, onChange, correct, answer }) {
  const answered = value !== null;
  const right = answered && value === correct;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 12px',
      background: 'var(--surface)', border: '1px solid var(--hair)', borderRadius: 12,
    }}>
      <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{label}</div>
      {!answered ? (
        <>
          <button onClick={() => onChange('no')} style={btnToggle}>No</button>
          <button onClick={() => onChange('yes')} style={btnToggle}>Yes</button>
        </>
      ) : (
        <Chip tone={right ? 'ok' : 'accent'} dot strong>
          {right ? answer : `Missed — ${answer}`}
        </Chip>
      )}
    </div>
  );
}
const btnToggle = {
  appearance: 'none', border: '1px solid var(--hair-strong)',
  background: 'var(--surface)', padding: '5px 10px',
  borderRadius: 8, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
  color: 'var(--ink-2)', fontWeight: 600,
};

// Stylized brain CT — placeholder that reads as medical, not decorative
function CTImage({ slice }) {
  // As slice advances, outline shifts slightly. Hyperdense MCA visible in middle slices.
  const showMCA = slice >= 3 && slice <= 6;
  const squeezeY = 1 - Math.abs(slice - 4) * 0.06;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 200 200" width="88%" height="88%" style={{ display: 'block' }}>
        {/* skull */}
        <ellipse cx="100" cy="100" rx="78" ry={76 * squeezeY} fill="#1c1c1e" stroke="#f5f5f7" strokeWidth="2" />
        {/* inner skull */}
        <ellipse cx="100" cy="100" rx="72" ry={70 * squeezeY} fill="#2a2a2d" />
        {/* brain */}
        <ellipse cx="100" cy="100" rx="62" ry={60 * squeezeY} fill="#6b6b70" opacity="0.75" />
        {/* midline */}
        <line x1="100" y1="42" x2="100" y2="158" stroke="#3a3a3d" strokeWidth="1" />
        {/* sulci - simple dashes */}
        {[...Array(14)].map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const rx = 52, ry = 50 * squeezeY;
          const x1 = 100 + Math.cos(a) * rx;
          const y1 = 100 + Math.sin(a) * ry;
          const x2 = 100 + Math.cos(a) * (rx - 8);
          const y2 = 100 + Math.sin(a) * (ry - 8);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4a4a4e" strokeWidth="1" />;
        })}
        {/* ventricles - butterfly shape */}
        {slice >= 2 && slice <= 6 && (
          <g opacity="0.7">
            <ellipse cx="86" cy="100" rx="10" ry={14 * squeezeY} fill="#1a1a1c" transform="rotate(-12 86 100)" />
            <ellipse cx="114" cy="100" rx="10" ry={14 * squeezeY} fill="#1a1a1c" transform="rotate(12 114 100)" />
          </g>
        )}
        {/* insular ribbon loss (subtle darker region, left side = image right) */}
        {slice >= 3 && slice <= 6 && (
          <ellipse cx="130" cy="98" rx="16" ry="11" fill="#565659" opacity="0.85" />
        )}
        {/* hyperdense MCA — bright line */}
        {showMCA && (
          <>
            <path d="M 122 96 Q 134 90 146 94" stroke="#e8e6db" strokeWidth="2.6" fill="none" opacity="0.9" />
            <circle cx="142" cy="72" r="3" fill="none" stroke="#ffb454" strokeWidth="1" opacity="0.75"/>
            <text x="148" y="68" fill="#ffb454" fontSize="7" fontFamily="JetBrains Mono" opacity="0.85">hyperdense M1</text>
          </>
        )}
      </svg>
    </div>
  );
}

Object.assign(window, { ScreenImaging });
