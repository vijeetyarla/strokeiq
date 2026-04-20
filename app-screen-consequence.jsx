// Consequence playback — narrative beats synced to vitals monitor changes
function ScreenConsequence({ decisionId, onDebrief }) {
  const decision = CASE.decisionOptions.find(o => o.id === decisionId);
  const [step, setStep] = React.useState(0);

  React.useEffect(() => {
    if (step >= decision.narrative.length - 1) return;
    const t = setTimeout(() => setStep(s => s + 1), 2200);
    return () => clearTimeout(t);
  }, [step, decision]);

  const bp  = decision.vitalsPath.bp[step];
  const hr  = decision.vitalsPath.hr[step];
  const spo = decision.vitalsPath.spo2[step];
  const isHarm = decision.outcome === 'harm';

  return (
    <div style={{ background: '#0B0E13', minHeight: '100%', color: '#E2E8F0', display: 'flex', flexDirection: 'column' }}>
      {/* monitor header */}
      <div style={{
        padding: '16px 18px 10px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div>
          <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.1, textTransform: 'uppercase' }}>Monitor · Bed 3</div>
          <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>Chen, Margaret · 68F</div>
        </div>
        <Chip tone={isHarm ? 'accent' : decision.outcome === 'correct' ? 'ok' : 'warn'} dot strong>
          {isHarm ? 'Deteriorating' : decision.outcome === 'correct' ? 'Stable' : 'Guarded'}
        </Chip>
      </div>

      {/* ECG trace */}
      <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <EcgTrace critical={isHarm && step >= 2} step={step} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 12 }}>
          <MonitorMetric label="BP"   value={typeof bp === 'number' ? bp : bp} unit="mmHg" trend={bp - decision.vitalsPath.bp[0]} danger={isHarm && bp >= 200}/>
          <MonitorMetric label="HR"   value={hr} unit="bpm" trend={hr - decision.vitalsPath.hr[0]} danger={isHarm && hr >= 120}/>
          <MonitorMetric label="SpO₂" value={spo} unit="%" trend={spo - decision.vitalsPath.spo2[0]} danger={isHarm && spo < 92}/>
        </div>
      </div>

      {/* narrative timeline */}
      <div style={{ flex: 1, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.1 }}>
          Consequence timeline
        </div>
        {decision.narrative.slice(0, step + 1).map((n, i) => (
          <div key={i} className="slidein" style={{
            display: 'flex', gap: 12, alignItems: 'flex-start',
          }}>
            <div style={{
              width: 8, height: 8, borderRadius: 999, marginTop: 6, flexShrink: 0,
              background: i === step
                ? (isHarm ? '#EF4444' : decision.outcome === 'correct' ? '#14B8A6' : '#F59E0B')
                : 'rgba(255,255,255,0.3)',
              boxShadow: i === step ? '0 0 0 5px rgba(239,68,68,0.18)' : 'none',
            }} />
            <div style={{
              flex: 1, fontSize: 14, lineHeight: 1.5,
              color: i === step ? '#fff' : 'rgba(255,255,255,0.62)',
              fontWeight: i === step ? 500 : 400,
            }}>
              {n}
            </div>
          </div>
        ))}

        {step === decision.narrative.length - 1 && (
          <div className="fadein" style={{
            marginTop: 8, padding: 14, borderRadius: 12,
            background: isHarm ? 'rgba(239,68,68,0.12)' : decision.outcome === 'correct' ? 'rgba(20,184,166,0.12)' : 'rgba(245,158,11,0.12)',
            border: `1px solid ${isHarm ? 'rgba(239,68,68,0.3)' : decision.outcome === 'correct' ? 'rgba(20,184,166,0.3)' : 'rgba(245,158,11,0.3)'}`,
          }}>
            <div className="mono" style={{ fontSize: 10, letterSpacing: 0.08, textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' }}>Attending read</div>
            <div style={{ fontSize: 14, marginTop: 4, color: '#fff', lineHeight: 1.5 }}>{decision.verdict}</div>
          </div>
        )}
      </div>

      {step === decision.narrative.length - 1 && (
        <div style={{ padding: 18, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <Button kind={isHarm ? 'danger' : 'ok'} full onClick={onDebrief}
            icon={<Icon name="arrow-right" size={15} color="#fff"/>}>
            Continue to debrief
          </Button>
        </div>
      )}
    </div>
  );
}

function MonitorMetric({ label, value, unit, trend, danger }) {
  const trendArrow = trend > 1 ? '↑' : trend < -1 ? '↓' : '→';
  return (
    <div style={{
      padding: 12, borderRadius: 10,
      background: danger ? 'rgba(239,68,68,0.12)' : 'rgba(255,255,255,0.04)',
      border: `1px solid ${danger ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.06)'}`,
    }}>
      <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.08 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 2 }}>
        <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: danger ? '#FCA5A5' : '#fff', letterSpacing: -0.5 }}>{value}</div>
        <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{unit}</div>
        <div className="mono" style={{ marginLeft: 'auto', fontSize: 11, color: danger ? '#FCA5A5' : 'rgba(255,255,255,0.5)' }}>{trendArrow}</div>
      </div>
    </div>
  );
}

// Simple animated ECG line
function EcgTrace({ critical, step }) {
  // pattern: standard P-QRS-T; when critical, increase amplitude + irregular
  const path = React.useMemo(() => {
    const segments = [];
    let x = 0;
    for (let i = 0; i < 10; i++) {
      const spike = critical ? 28 + Math.random() * 10 : 18;
      segments.push(`L ${x+10} 30`);
      segments.push(`L ${x+14} 30`);
      segments.push(`L ${x+16} ${30-spike}`);
      segments.push(`L ${x+18} ${30+spike*0.6}`);
      segments.push(`L ${x+22} 30`);
      segments.push(`L ${x+32} 30`);
      x += 40;
    }
    return `M 0 30 ${segments.join(' ')}`;
  }, [critical, step]);

  return (
    <div style={{ height: 62, position: 'relative', overflow: 'hidden', borderRadius: 6 }}>
      {/* grid */}
      <svg width="100%" height="62" style={{ position: 'absolute', inset: 0, opacity: 0.18 }}>
        {[...Array(12)].map((_, i) =>
          <line key={'v'+i} x1={i*32} y1={0} x2={i*32} y2={62} stroke="#14B8A6" strokeWidth="0.5"/>
        )}
        {[...Array(4)].map((_, i) =>
          <line key={'h'+i} x1={0} y1={i*16} x2={400} y2={i*16} stroke="#14B8A6" strokeWidth="0.5"/>
        )}
      </svg>
      <svg width="400" height="62" viewBox="0 0 400 62" style={{ position: 'absolute', inset: 0 }}>
        <path d={path}
          stroke={critical ? '#F87171' : '#2DD4BF'} strokeWidth="1.6" fill="none"
          strokeLinecap="round" strokeLinejoin="round"
          style={{ strokeDasharray: 600, animation: 'ecg 2s linear infinite' }}
        />
      </svg>
    </div>
  );
}

Object.assign(window, { ScreenConsequence });
