// Shared primitives: phone shell, header, button, chip, card, divider, progress
const { useState, useEffect, useRef, useMemo, useLayoutEffect, useCallback } = React;

function cx(...xs) { return xs.filter(Boolean).join(' '); }

// A clinical-style top bar inside the phone (replaces large iOS title)
function PhoneHeader({ left, title, subtitle, right, accent, onBack, sticky }) {
  return (
    <div style={{
      position: sticky ? 'sticky' : 'relative', top: 0, zIndex: 8,
      padding: '12px 18px 12px',
      display: 'flex', alignItems: 'center', gap: 12,
      background: 'var(--surface)',
      borderBottom: '1px solid var(--hair)',
    }}>
      {onBack !== undefined ? (
        <button onClick={onBack} style={{
          width: 34, height: 34, borderRadius: 10, border: '1px solid var(--hair)',
          background: 'var(--surface)', color: 'var(--ink-2)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
        }} aria-label="Back">
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none"><path d="M8 2L2 8l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      ) : left || null}
      <div style={{ flex: 1, minWidth: 0 }}>
        {subtitle && <div className="mono" style={{ fontSize: 10, letterSpacing: 0.1, color: 'var(--muted)', textTransform: 'uppercase' }}>{subtitle}</div>}
        <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--ink)', lineHeight: 1.2, letterSpacing: -0.2 }}>{title}</div>
      </div>
      {right}
    </div>
  );
}

// A sticky bottom action bar
function PhoneActionBar({ children, elevated = true }) {
  return (
    <div style={{
      position: 'sticky', bottom: 0, zIndex: 8,
      padding: '14px 18px calc(14px + env(safe-area-inset-bottom))',
      background: 'var(--surface)',
      borderTop: '1px solid var(--hair)',
      boxShadow: elevated ? '0 -10px 24px -20px rgba(0,0,0,0.2)' : 'none',
      display: 'flex', gap: 10, alignItems: 'center',
    }}>{children}</div>
  );
}

function Button({ children, onClick, kind = 'primary', disabled, full, icon, small }) {
  const base = {
    appearance: 'none', border: 0, cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit', fontWeight: 600, letterSpacing: -0.2,
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    borderRadius: small ? 10 : 12,
    padding: small ? '8px 12px' : '14px 18px',
    fontSize: small ? 13 : 15,
    transition: 'transform .12s ease, opacity .12s ease',
    width: full ? '100%' : 'auto',
    opacity: disabled ? 0.4 : 1,
  };
  const kinds = {
    primary: { background: 'var(--ink)', color: 'var(--surface)' },
    danger:  { background: 'var(--accent)', color: '#fff' },
    ghost:   { background: 'transparent', color: 'var(--ink-2)', boxShadow: 'inset 0 0 0 1px var(--hair-strong)' },
    soft:    { background: 'var(--surface-2)', color: 'var(--ink)' },
    ok:      { background: 'var(--ok)', color: '#fff' },
  };
  return (
    <button onClick={disabled ? undefined : onClick} style={{ ...base, ...kinds[kind] }}
      onMouseDown={e => !disabled && (e.currentTarget.style.transform = 'scale(0.98)')}
      onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
    >
      {icon}
      {children}
    </button>
  );
}

function Chip({ children, tone = 'neutral', dot, icon, strong }) {
  const tones = {
    neutral: { bg: 'var(--surface-2)', fg: 'var(--ink-2)', bd: 'transparent' },
    accent:  { bg: 'var(--accent-soft)', fg: 'var(--accent)', bd: 'transparent' },
    ok:      { bg: 'var(--ok-soft)', fg: 'var(--ok)', bd: 'transparent' },
    warn:    { bg: 'var(--warn-soft)', fg: 'var(--warn)', bd: 'transparent' },
    outline: { bg: 'transparent', fg: 'var(--ink-2)', bd: 'var(--hair-strong)' },
  };
  const t = tones[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      background: t.bg, color: t.fg,
      border: `1px solid ${t.bd}`,
      padding: '4px 8px', borderRadius: 999,
      fontSize: 11, fontWeight: strong ? 600 : 500, letterSpacing: 0.02,
      whiteSpace: 'nowrap',
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 999, background: t.fg }} />}
      {icon}
      {children}
    </span>
  );
}

function Card({ children, style, padding = 14, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: 'var(--surface)',
      border: '1px solid var(--hair)',
      borderRadius: 14,
      padding,
      cursor: onClick ? 'pointer' : 'default',
      ...style,
    }}>{children}</div>
  );
}

function SectionLabel({ children, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '18px 18px 8px',
    }}>
      <div className="mono" style={{ fontSize: 10, letterSpacing: 0.12, color: 'var(--muted)', textTransform: 'uppercase' }}>{children}</div>
      {right}
    </div>
  );
}

// Timer chip — pulses red in the last third
function TimerChip({ remaining, total = 270 }) {
  const pct = Math.max(0, Math.min(1, remaining / total));
  const critical = pct < 0.34;
  const m = Math.floor(remaining / 60);
  const s = (remaining % 60).toString().padStart(2, '0');
  return (
    <div className="mono" style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '4px 10px 4px 8px', borderRadius: 999,
      background: critical ? 'var(--accent-soft)' : 'var(--surface-2)',
      color: critical ? 'var(--accent)' : 'var(--ink-2)',
      fontSize: 12, fontWeight: 600,
      animation: critical ? 'pulse-red 1.4s ease-in-out infinite' : 'none',
    }}>
      <span style={{
        width: 7, height: 7, borderRadius: 999, background: critical ? 'var(--accent)' : 'var(--muted)',
        animation: critical ? 'blink 1s infinite' : 'none',
      }} />
      {m}:{s} to window close
    </div>
  );
}

function KeyValue({ label, value, mono, tone }) {
  const c = tone === 'accent' ? 'var(--accent)' : tone === 'warn' ? 'var(--warn)' : tone === 'ok' ? 'var(--ok)' : 'var(--ink)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.06 }} className="mono">{label}</div>
      <div className={mono ? 'mono' : ''} style={{ fontSize: 15, fontWeight: 600, color: c }}>{value}</div>
    </div>
  );
}

function ProgressDots({ total, current }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: i === current ? 18 : 6, height: 6, borderRadius: 999,
          background: i <= current ? 'var(--ink)' : 'var(--hair-strong)',
          transition: 'width .3s ease, background .3s ease',
        }} />
      ))}
    </div>
  );
}

function Divider({ v }) {
  return v ? <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--hair)' }} /> : <div style={{ height: 1, background: 'var(--hair)', margin: '0' }} />;
}

Object.assign(window, { cx, PhoneHeader, PhoneActionBar, Button, Chip, Card, SectionLabel, TimerChip, KeyValue, ProgressDots, Divider });
