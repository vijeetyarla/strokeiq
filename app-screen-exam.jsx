// NIHSS exam — tap through categories, running total
function ScreenExam({ onContinue, onBack, timer }) {
  const [revealed, setRevealed] = React.useState({});
  const cats = CASE.nihss.categories;
  const total = cats.reduce((a, c) => a + (revealed[c.id] ? c.score : 0), 0);
  const maxIfAll = cats.reduce((a, c) => a + c.max, 0);
  const examinedCount = Object.keys(revealed).length;

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <PhoneHeader
        subtitle="Workup · Step 2 of 4"
        title="NIHSS exam"
        onBack={onBack}
        right={<TimerChip remaining={timer} />}
      />
      <div style={{ padding: '14px 18px 2px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <ProgressDots total={4} current={1} />
        <div style={{ flex: 1 }} />
        <div className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>{examinedCount}/{cats.length} examined</div>
      </div>

      {/* running score */}
      <div style={{ padding: '12px 18px 8px' }}>
        <Card padding={0}>
          <div style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>Running total</div>
              <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -1, lineHeight: 1 }}>
                {total}
                <span style={{ fontSize: 14, color: 'var(--muted)', fontWeight: 500, marginLeft: 4 }}>/ 42</span>
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 12, color: 'var(--ink-2)', fontWeight: 500 }}>
                {total >= 16 ? 'Severe stroke' : total >= 6 ? 'Moderate stroke' : total >= 1 ? 'Mild stroke' : 'Pending'}
              </div>
              <div style={{ height: 4, background: 'var(--surface-2)', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ width: `${Math.min(100, (total / 25) * 100)}%`, height: '100%', background: 'var(--accent)', transition: 'width .3s ease' }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      <div style={{ padding: '4px 18px 18px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        {cats.map(c => {
          const on = revealed[c.id];
          const pct = c.score / c.max;
          const tone = c.score === 0 ? 'var(--ok)' : c.score >= c.max * 0.5 ? 'var(--accent)' : 'var(--warn)';
          return (
            <button key={c.id} onClick={() => setRevealed(r => ({ ...r, [c.id]: true }))}
              style={{
                all: 'unset',
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px',
                background: 'var(--surface)', border: '1px solid var(--hair)',
                borderRadius: 12, cursor: on ? 'default' : 'pointer',
                fontFamily: 'inherit',
              }}>
              <div className="mono" style={{ width: 32, fontSize: 11, color: 'var(--muted)' }}>{c.id}</div>
              <div style={{ flex: 1, fontSize: 13, color: 'var(--ink)', fontWeight: 500 }}>{c.label}</div>
              {on ? (
                <>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{c.note}</div>
                  <div style={{
                    minWidth: 38, textAlign: 'center',
                    padding: '4px 8px', borderRadius: 8,
                    background: c.score === 0 ? 'var(--ok-soft)' : c.score >= c.max * 0.5 ? 'var(--accent-soft)' : 'var(--warn-soft)',
                    color: tone,
                    fontWeight: 700, fontSize: 13,
                  }} className="mono">{c.score}/{c.max}</div>
                </>
              ) : (
                <Chip tone="outline">Examine</Chip>
              )}
            </button>
          );
        })}
      </div>

      <div style={{ flex: 1 }} />
      <PhoneActionBar>
        <div style={{ flex: 1, fontSize: 12, color: 'var(--muted)' }}>
          {examinedCount < cats.length ? `${cats.length - examinedCount} items remaining` : 'Exam complete'}
        </div>
        <Button kind="primary" onClick={onContinue} disabled={examinedCount < cats.length}
          icon={<Icon name="arrow-right" size={15} color="#fff"/>}>Next</Button>
      </PhoneActionBar>
    </div>
  );
}

Object.assign(window, { ScreenExam });
