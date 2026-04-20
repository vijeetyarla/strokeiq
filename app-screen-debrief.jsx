// Debrief — score, rationale, XP delta, replay
function ScreenDebrief({ decisionId, onHome, onReplay }) {
  const decision = CASE.decisionOptions.find(o => o.id === decisionId);
  const correct = decision.outcome === 'correct';
  const delay = decision.outcome === 'delay';
  const score = correct ? 94 : delay ? 68 : 22;
  const xp = correct ? 620 : delay ? 210 : -80;

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <PhoneHeader
        subtitle="Case L07 · Debrief"
        title="Your performance"
        right={<Chip tone={correct ? 'ok' : delay ? 'warn' : 'accent'} dot strong>
          {correct ? 'Case mastered' : delay ? 'Suboptimal' : 'Critical error'}
        </Chip>}
      />

      <div style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* score */}
        <Card padding={0}>
          <div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 68, height: 68, borderRadius: 999, flexShrink: 0,
              background: correct ? 'var(--ok-soft)' : delay ? 'var(--warn-soft)' : 'var(--accent-soft)',
              color: correct ? 'var(--ok)' : delay ? 'var(--warn)' : 'var(--accent)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, fontWeight: 700, letterSpacing: -0.5,
            }}>{score}</div>
            <div style={{ flex: 1 }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>Case score</div>
              <div style={{ fontSize: 16, fontWeight: 600, marginTop: 2, letterSpacing: -0.2 }}>
                {correct ? 'Excellent work.' : delay ? 'Close — the concept is there.' : 'A patient was harmed.'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                Time-to-decision: 3:44 · Cohort avg: 4:12
              </div>
            </div>
          </div>
          <Divider />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
            <Stat k="XP"        v={`${xp >= 0 ? '+' : ''}${xp}`} tone={xp >= 0 ? 'ok' : 'accent'}/>
            <Divider v />
            <Stat k="Accuracy"  v={correct ? '100%' : delay ? '50%' : '0%'}/>
            <Divider v />
            <Stat k="Streak"    v={correct ? '13 d' : '0 d'} tone={correct ? 'ok' : 'accent'}/>
          </div>
        </Card>

        {/* rationale */}
        <SectionLabel>Clinical rationale</SectionLabel>
        <Card>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6 }}>
            The combination of <span style={{ fontWeight: 600, color: 'var(--ink)' }}>DOAC use within 48 h</span>, <span style={{ fontWeight: 600, color: 'var(--ink)' }}>unclear onset</span>, and a
            demonstrated large-vessel occlusion makes IV thrombolysis contraindicated.
            The correct path is to <span style={{ fontWeight: 600, color: 'var(--ink)' }}>hold tPA and proceed directly to endovascular therapy</span>,
            which is both safer and time-preserving.
          </div>
        </Card>

        <SectionLabel>What the data told you</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <Evidence t="History" text="Apixaban 5 mg last dose ~12 h ago — disqualifying."/>
          <Evidence t="History" text="Unclear onset (wake-up) — tPA window ambiguous."/>
          <Evidence t="Imaging" text="Hyperdense M1 sign — LVO eligible for thrombectomy."/>
          <Evidence t="Vitals"  text="BP 178/104 — borderline threshold, needed control pre-intervention."/>
        </div>

        <SectionLabel>Skill progression</SectionLabel>
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <SkillBar label="tPA contraindications" value={correct ? 86 : 64} delta={correct ? '+8' : '-4'} tone={correct ? 'ok' : 'accent'}/>
            <SkillBar label="Imaging interpretation" value={78} delta="+3" tone="ok"/>
            <SkillBar label="Time management"       value={correct ? 72 : 55} delta={correct ? '+6' : '-2'} tone={correct ? 'ok' : 'warn'}/>
          </div>
        </Card>

        <SectionLabel>Continue</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Button kind="primary" full onClick={onHome}
            icon={<Icon name="arrow-right" size={15} color="#fff"/>}>
            Unlock Level 8 · Pediatric stroke
          </Button>
          <Button kind="ghost" full onClick={onReplay}
            icon={<Icon name="refresh" size={15}/>}>
            Replay this case with different variables
          </Button>
        </div>
      </div>
    </div>
  );
}

function Stat({ k, v, tone }) {
  const c = tone === 'ok' ? 'var(--ok)' : tone === 'accent' ? 'var(--accent)' : 'var(--ink)';
  return (
    <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
      <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>{k}</div>
      <div className="mono" style={{ fontSize: 18, fontWeight: 700, color: c, letterSpacing: -0.3 }}>{v}</div>
    </div>
  );
}

function Evidence({ t, text }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 10,
      background: 'var(--surface)', border: '1px solid var(--hair)',
      padding: 12, borderRadius: 10,
    }}>
      <Chip tone="outline">{t}</Chip>
      <div style={{ flex: 1, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5 }}>{text}</div>
    </div>
  );
}

function SkillBar({ label, value, delta, tone }) {
  const c = tone === 'ok' ? 'var(--ok)' : tone === 'accent' ? 'var(--accent)' : 'var(--warn)';
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
        <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{label}</div>
        <div className="mono" style={{ fontSize: 11, color: c, marginRight: 8 }}>{delta}</div>
        <div className="mono" style={{ fontSize: 13, fontWeight: 600 }}>{value}</div>
      </div>
      <div style={{ height: 5, background: 'var(--surface-2)', borderRadius: 999, overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', background: c, transition: 'width .6s ease' }}/>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenDebrief });
