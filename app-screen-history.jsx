// History taking — selectable questions, reveal answers, badge key info
function ScreenHistory({ onContinue, onBack, timer }) {
  const [asked, setAsked] = React.useState({});
  const askedCount = Object.keys(asked).length;
  const total = CASE.history.length;
  const minRequired = 5;

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <PhoneHeader
        subtitle="Workup · Step 1 of 4"
        title="History"
        onBack={onBack}
        right={<TimerChip remaining={timer} />}
      />
      <div style={{ padding: '14px 18px 2px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <ProgressDots total={4} current={0} />
        <div style={{ flex: 1 }} />
        <div className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>
          {askedCount}/{total} asked
        </div>
      </div>

      <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.5, marginBottom: 6 }}>
          Select the questions to ask the patient and family. High-yield questions are marked.
          <span style={{ color: 'var(--ink-2)', fontWeight: 500 }}> Minimum {minRequired}.</span>
        </div>

        {CASE.history.map(h => {
          const on = !!asked[h.key];
          return (
            <Card key={h.key} padding={0} style={{ overflow: 'hidden' }}>
              <button onClick={() => setAsked(a => ({ ...a, [h.key]: !a[h.key] }))}
                style={{
                  width: '100%', textAlign: 'left', background: 'transparent',
                  border: 0, padding: 14, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 10,
                  fontFamily: 'inherit',
                }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 7, flexShrink: 0,
                  background: on ? 'var(--ink)' : 'var(--surface-2)',
                  color: on ? 'var(--surface)' : 'var(--muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: on ? 'none' : '1px solid var(--hair-strong)',
                }}>
                  {on && <Icon name="check" size={13} color="currentColor" />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>{h.q}</div>
                  {h.hint && !on && (
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{h.hint}</div>
                  )}
                </div>
                {h.highYield && !on && <Chip tone={h.red ? 'accent' : 'warn'} strong>High yield</Chip>}
              </button>

              {on && (
                <div className="fadein" style={{
                  padding: '0 14px 14px 46px', color: 'var(--ink-2)',
                  fontSize: 13, lineHeight: 1.5,
                  borderTop: '1px dashed var(--hair)', paddingTop: 10,
                }}>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08, marginBottom: 4 }}>Answer</div>
                  {h.a}
                  {h.red && (
                    <div style={{ marginTop: 8 }}>
                      <Chip tone="accent" dot strong>Eligibility critical</Chip>
                    </div>
                  )}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <div style={{ flex: 1 }} />
      <PhoneActionBar>
        <div style={{ flex: 1, fontSize: 12, color: 'var(--muted)' }}>
          {askedCount < minRequired ? `Ask ${minRequired - askedCount} more to continue` : 'Ready to continue'}
        </div>
        <Button kind="primary" onClick={onContinue} disabled={askedCount < minRequired}
          icon={<Icon name="arrow-right" size={15} color="#fff"/>}>Next</Button>
      </PhoneActionBar>
    </div>
  );
}

Object.assign(window, { ScreenHistory });
