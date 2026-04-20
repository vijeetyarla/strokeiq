// EMS handoff / patient arrival screen — presents the case
function ScreenIntake({ onContinue, onBack }) {
  const p = CASE.patient;
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <PhoneHeader
        subtitle={`Case L07 · Bed 3`}
        title="ED arrival"
        onBack={onBack}
        right={<TimerChip remaining={270} />}
      />

      <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* patient hero */}
        <Card padding={0} style={{ overflow: 'hidden' }}>
          <div style={{ padding: 16, display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: 'var(--surface-2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--muted)',
            }}>
              <Icon name="user" size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.3 }}>{p.name}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)' }}>{p.age}F · {p.weight} · <span className="mono">{p.mrn}</span></div>
            </div>
            <Chip tone="accent" dot strong>Code Stroke</Chip>
          </div>
          <Divider />
          <div style={{
            padding: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 12, columnGap: 12,
          }}>
            <KeyValue label="Last known well" value={p.lastKnownWell} mono />
            <KeyValue label="Arrival" value={p.arrival} mono />
            <KeyValue label="Chief complaint" value={CASE.chief} />
            <KeyValue label="From" value="Scene → ED" />
          </div>
        </Card>

        {/* EMS narrative */}
        <Card>
          <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08, marginBottom: 8 }}>EMS handoff</div>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--ink-2)' }}>
            68-year-old woman, found by neighbor at 08:02 with right-sided weakness and slurred speech.
            Husband last saw her normal at 06:42. No witnessed onset. Glucose at scene 138. BP 182/106.
            History of atrial fibrillation, on anticoagulation per family.
          </p>
        </Card>

        {/* vitals snapshot */}
        <Card padding={0}>
          <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>Vitals on arrival</div>
            <Chip tone="warn" dot>BP elevated</Chip>
          </div>
          <Divider />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', padding: 14, rowGap: 12 }}>
            <VitalBlock label="BP" value={CASE.vitals.bp} unit="mmHg" tone="warn" />
            <VitalBlock label="HR" value={CASE.vitals.hr} unit="bpm" />
            <VitalBlock label="SpO₂" value={CASE.vitals.spo2} unit="%" />
            <VitalBlock label="RR" value={CASE.vitals.rr} unit="/min" />
            <VitalBlock label="Temp" value={CASE.vitals.temp} unit="°C" />
            <VitalBlock label="Glucose" value={CASE.vitals.glucose} unit="mg/dL" tone="warn" />
          </div>
        </Card>

        <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.5, padding: '2px 2px' }}>
          → Gather history, exam, imaging, and labs. Decide within the window.
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <PhoneActionBar>
        <Button kind="ghost" onClick={onBack} small>Cancel</Button>
        <div style={{ flex: 1 }} />
        <Button kind="primary" onClick={onContinue} icon={<Icon name="arrow-right" size={15} color="#fff"/>}>
          Begin workup
        </Button>
      </PhoneActionBar>
    </div>
  );
}

function VitalBlock({ label, value, unit, tone }) {
  const c = tone === 'warn' ? 'var(--warn)' : tone === 'accent' ? 'var(--accent)' : 'var(--ink)';
  return (
    <div>
      <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <div className="mono" style={{ fontSize: 18, fontWeight: 600, color: c, letterSpacing: -0.2 }}>{value}</div>
        <div className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{unit}</div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenIntake, VitalBlock });
