// Labs panel — grouped values with reference ranges and flags
function ScreenLabs({ onContinue, onBack, timer }) {
  return (
    <div style={{ background: 'var(--bg)', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <PhoneHeader
        subtitle="Workup · Step 4 of 4"
        title="Labs"
        onBack={onBack}
        right={<TimerChip remaining={timer} />}
      />
      <div style={{ padding: '14px 18px 2px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <ProgressDots total={4} current={3} />
        <div style={{ flex: 1 }} />
        <div className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>Collected 08:09 · Resulted 08:21</div>
      </div>

      <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {CASE.labs.groups.map(g => (
          <Card key={g.name} padding={0}>
            <div style={{ padding: '12px 14px 8px' }} className="mono">
              <span style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>{g.name}</span>
            </div>
            <Divider />
            <div>
              {g.items.map((it, i) => (
                <div key={it.k} style={{
                  display: 'grid', gridTemplateColumns: '1fr auto auto',
                  padding: '10px 14px', alignItems: 'center', gap: 10,
                  borderTop: i === 0 ? 'none' : '1px solid var(--hair)',
                }}>
                  <div style={{ fontSize: 14, fontWeight: 500 }}>{it.k}</div>
                  <div className="mono" style={{
                    fontSize: 14, fontWeight: 600,
                    color: it.flag === 'warn' ? 'var(--warn)' : it.flag === 'crit' ? 'var(--accent)' : 'var(--ink)',
                  }}>{it.v}</div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', minWidth: 72, textAlign: 'right' }}>
                    {it.ref}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}

        <Card style={{ background: 'var(--accent-soft)', border: '1px solid transparent' }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <div style={{ color: 'var(--accent)', marginTop: 2 }}><Icon name="alert" size={16}/></div>
            <div style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--ink)' }}>
              <span style={{ fontWeight: 600 }}>Note:</span> Coagulation panel is normal, but pharmacy confirms
              the patient took <span className="mono" style={{ fontWeight: 600 }}>apixaban 5 mg</span> at 20:00 last night.
              INR/PTT do not reliably reflect DOAC activity.
            </div>
          </div>
        </Card>
      </div>

      <div style={{ flex: 1 }} />
      <PhoneActionBar>
        <Button kind="primary" full onClick={onContinue}
          icon={<Icon name="arrow-right" size={15} color="#fff"/>}>Make decision</Button>
      </PhoneActionBar>
    </div>
  );
}

Object.assign(window, { ScreenLabs });
