// The decision screen — tPA eligibility checklist + 3 options
function ScreenDecision({ onDecide, onBack, timer }) {
  const [answers, setAnswers] = React.useState({}); // id -> 'met' | 'contra' | 'unclear'
  const [selected, setSelected] = React.useState(null);
  const list = CASE.tpaChecklist;
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === list.length;

  const anyContra = Object.values(answers).includes('contra');
  const anyUnclear = Object.values(answers).includes('unclear');

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <PhoneHeader
        subtitle="Decision point"
        title="Thrombolytic eligibility"
        onBack={onBack}
        right={<TimerChip remaining={timer} />}
      />

      <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Card style={{ background: anyContra ? 'var(--accent-soft)' : anyUnclear ? 'var(--warn-soft)' : 'var(--surface-2)', border: '1px solid transparent' }}>
          <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>
            Case summary
          </div>
          <div style={{ fontSize: 14, color: 'var(--ink)', marginTop: 4, lineHeight: 1.5 }}>
            68F · NIHSS 14 · AFib on apixaban · unclear onset (wake-up) · NCCT no hemorrhage, hyperdense M1.
          </div>
        </Card>

        <SectionLabel>
          Criteria
          <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{answeredCount}/{list.length} evaluated</span>
        </SectionLabel>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {list.map(c => {
            const a = answers[c.id];
            return (
              <Card key={c.id} padding={12}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{c.label}</div>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                  {[
                    { k: 'met',     label: 'Met',     tone: 'ok' },
                    { k: 'unclear', label: 'Unclear', tone: 'warn' },
                    { k: 'contra',  label: 'Contra',  tone: 'accent' },
                  ].map(opt => {
                    const on = a === opt.k;
                    return (
                      <button key={opt.k} onClick={() => setAnswers(ans => ({ ...ans, [c.id]: opt.k }))}
                        style={{
                          flex: 1, appearance: 'none', border: 0, cursor: 'pointer',
                          padding: '8px 0', borderRadius: 8,
                          fontFamily: 'inherit', fontSize: 12, fontWeight: 600,
                          background: on
                            ? (opt.tone === 'ok' ? 'var(--ok-soft)' : opt.tone === 'warn' ? 'var(--warn-soft)' : 'var(--accent-soft)')
                            : 'var(--surface-2)',
                          color: on
                            ? (opt.tone === 'ok' ? 'var(--ok)' : opt.tone === 'warn' ? 'var(--warn)' : 'var(--accent)')
                            : 'var(--muted)',
                          boxShadow: on ? `inset 0 0 0 1px currentColor` : 'none',
                        }}>
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                {a && (
                  <div className="fadein" style={{
                    fontSize: 12, color: 'var(--ink-2)',
                    marginTop: 10, paddingTop: 8, borderTop: '1px dashed var(--hair)',
                    lineHeight: 1.5,
                  }}>
                    <span className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', marginRight: 6 }}>Your read</span>
                    {a === c.correctAnswer
                      ? <Chip tone="ok" dot strong>Matches reference</Chip>
                      : <Chip tone="warn" dot strong>Differs from reference</Chip>}
                    <div style={{ marginTop: 6 }}>{c.rationale}</div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        <SectionLabel>Choose action</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {CASE.decisionOptions.map(opt => {
            const on = selected === opt.id;
            const border = on
              ? (opt.tone === 'danger' ? 'var(--accent)' : opt.tone === 'ok' ? 'var(--ok)' : 'var(--ink)')
              : 'var(--hair)';
            return (
              <button key={opt.id} onClick={() => setSelected(opt.id)}
                disabled={!allAnswered}
                style={{
                  all: 'unset', cursor: allAnswered ? 'pointer' : 'not-allowed',
                  padding: 14, borderRadius: 12, background: 'var(--surface)',
                  boxShadow: `inset 0 0 0 ${on ? 2 : 1}px ${border}`,
                  opacity: allAnswered ? 1 : 0.5,
                  display: 'flex', alignItems: 'center', gap: 12,
                  fontFamily: 'inherit',
                }}>
                <div style={{
                  width: 20, height: 20, borderRadius: 999,
                  border: `2px solid ${on ? border : 'var(--hair-strong)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {on && <div style={{ width: 8, height: 8, borderRadius: 999, background: border }}/>}
                </div>
                <div style={{ flex: 1, fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{opt.label}</div>
                {opt.tone === 'danger' && <Icon name="syringe" size={16} color="var(--accent)"/>}
                {opt.tone === 'ok' && <Icon name="brain" size={16} color="var(--ok)"/>}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ flex: 1 }} />
      <PhoneActionBar>
        <Button kind={selected === 'give-tpa' ? 'danger' : 'primary'}
          full disabled={!selected}
          onClick={() => onDecide(selected)}
          icon={<Icon name="arrow-right" size={15} color="#fff"/>}>
          Commit decision
        </Button>
      </PhoneActionBar>
    </div>
  );
}

Object.assign(window, { ScreenDecision });
