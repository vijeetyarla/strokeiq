// Home — case map / level progression + user profile strip
function ScreenHome({ onStart, go }) {
  const lv = CASE.levels;
  const currentLv = lv.find(l => l.status === 'active');

  return (
    <div style={{ paddingBottom: 40, background: 'var(--bg)' }}>
      {/* brand */}
      <div style={{ padding: '20px 18px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 9,
            background: 'var(--ink)', color: 'var(--surface)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, letterSpacing: -0.5, fontSize: 16,
          }}>S</div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <div style={{ fontWeight: 700, fontSize: 17, letterSpacing: -0.3 }}>StrokeIQ</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: 0.08, textTransform: 'uppercase' }}>Clinical Sim · MS3/MS4 · PGY-1/2</div>
          </div>
        </div>
        <div style={{
          width: 34, height: 34, borderRadius: 999, background: 'var(--surface-2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-2)',
          fontWeight: 600, fontSize: 13,
        }}>VJ</div>
      </div>

      {/* streak / xp */}
      <div style={{ padding: '6px 18px 18px' }}>
        <Card padding={0}>
          <div style={{ display: 'flex', alignItems: 'stretch' }}>
            <div style={{ flex: 1, padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>Streak</div>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.5 }}>12<span style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginLeft: 4 }}>days</span></div>
            </div>
            <Divider v />
            <div style={{ flex: 1, padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>XP</div>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.5 }}>7,820</div>
            </div>
            <Divider v />
            <div style={{ flex: 1, padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>Accuracy</div>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.5 }}>86<span style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginLeft: 2 }}>%</span></div>
            </div>
          </div>
        </Card>
      </div>

      {/* today's case */}
      <SectionLabel>Next case</SectionLabel>
      <div style={{ padding: '0 18px' }}>
        <div onClick={onStart} style={{
          position: 'relative', overflow: 'hidden',
          background: 'var(--ink)', color: 'var(--surface)',
          borderRadius: 18, padding: 18,
          cursor: 'pointer',
        }}>
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.25, pointerEvents: 'none',
            background: 'radial-gradient(circle at 90% 10%, rgba(220,38,38,0.35), transparent 40%)',
          }} />
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="mono" style={{ fontSize: 10, letterSpacing: 0.12, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>Level {currentLv.n} · {currentLv.name}</div>
              <Chip tone="accent" dot strong>Active</Chip>
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.15 }}>Right-sided weakness,<br/>unknown onset.</div>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)' }}>PATIENT</div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>68F · AFib</div>
              </div>
              <div style={{ width: 1, alignSelf: 'stretch', background: 'rgba(255,255,255,0.12)' }} />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)' }}>WINDOW</div>
                <div className="mono" style={{ fontSize: 13, fontWeight: 600 }}>4:30</div>
              </div>
              <div style={{ flex: 1 }} />
              <div style={{
                width: 42, height: 42, borderRadius: 999, background: 'var(--accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="play" size={16} color="#fff" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* level path */}
      <SectionLabel>Curriculum
        <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>6 / 9 complete</span>
      </SectionLabel>
      <div style={{ padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {lv.map(l => <LevelRow key={l.n} l={l} onClick={l.status === 'active' ? onStart : undefined} />)}
      </div>

      {/* peers */}
      <SectionLabel>Your cohort · SFGH Neurology</SectionLabel>
      <div style={{ padding: '0 18px' }}>
        <Card padding={0}>
          {CASE.peers.map((p, i) => (
            <div key={p.name} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
              borderTop: i === 0 ? 'none' : '1px solid var(--hair)',
              background: p.name === 'You' ? 'var(--surface-2)' : 'transparent',
            }}>
              <div className="mono" style={{ width: 24, fontSize: 12, color: 'var(--muted)' }}>#{p.rank}</div>
              <div style={{ flex: 1, fontSize: 14, fontWeight: p.name === 'You' ? 600 : 500 }}>{p.name}</div>
              <div className="mono" style={{ fontSize: 13, color: 'var(--ink-2)' }}>{p.score.toLocaleString()} XP</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function LevelRow({ l, onClick }) {
  const isLocked = l.status === 'locked';
  const isActive = l.status === 'active';
  const isDone = l.status === 'done';
  return (
    <div onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px',
      background: 'var(--surface)',
      border: '1px solid var(--hair)',
      borderRadius: 12,
      cursor: onClick ? 'pointer' : 'default',
      opacity: isLocked ? 0.55 : 1,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: isActive ? 'var(--ink)' : isDone ? 'var(--ok-soft)' : 'var(--surface-2)',
        color: isActive ? 'var(--surface)' : isDone ? 'var(--ok)' : 'var(--muted)',
        fontWeight: 700, fontSize: 14,
      }} className="mono">
        {isLocked ? <Icon name="lock" size={15} /> : isDone ? <Icon name="check" size={16}/> : l.n.toString().padStart(2, '0')}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.2 }}>
          <span className="mono" style={{ color: 'var(--muted)', marginRight: 6 }}>L{l.n.toString().padStart(2,'0')}</span>
          {l.name}
        </div>
        <div style={{ fontSize: 11, color: 'var(--muted)' }}>
          {isActive ? 'In progress' : isDone ? `Mastered · ${l.score}%` : 'Locked'}
        </div>
      </div>
      {isActive ? <Chip tone="accent" dot>Play</Chip>
       : isDone ? <Icon name="chevron" size={14} color="var(--muted-2)"/>
       : null}
    </div>
  );
}

Object.assign(window, { ScreenHome });
