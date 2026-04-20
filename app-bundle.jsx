
// ===== ios-frame.jsx =====

// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports: IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({ dark = false, time = '9:41' }) {
  const c = dark ? '#fff' : '#000';
  return (
    <div style={{
      display: 'flex', gap: 154, alignItems: 'center', justifyContent: 'center',
      padding: '21px 24px 19px', boxSizing: 'border-box',
      position: 'relative', zIndex: 20, width: '100%',
    }}>
      <div style={{ flex: 1, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 1.5 }}>
        <span style={{
          fontFamily: '-apple-system, "SF Pro", system-ui', fontWeight: 590,
          fontSize: 17, lineHeight: '22px', color: c,
        }}>{time}</span>
      </div>
      <div style={{ flex: 1, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, paddingTop: 1, paddingRight: 1 }}>
        <svg width="19" height="12" viewBox="0 0 19 12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="0.7" fill={c}/>
          <rect x="4.8" y="5" width="3.2" height="7" rx="0.7" fill={c}/>
          <rect x="9.6" y="2.5" width="3.2" height="9.5" rx="0.7" fill={c}/>
          <rect x="14.4" y="0" width="3.2" height="12" rx="0.7" fill={c}/>
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12">
          <path d="M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z" fill={c}/>
          <path d="M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z" fill={c}/>
          <circle cx="8.5" cy="10.5" r="1.5" fill={c}/>
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke={c} strokeOpacity="0.35" fill="none"/>
          <rect x="2" y="2" width="20" height="9" rx="2" fill={c}/>
          <path d="M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z" fill={c} fillOpacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({ children, dark = false, style = {} }) {
  return (
    <div style={{
      height: 44, minWidth: 44, borderRadius: 9999,
      position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: dark
        ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)'
        : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style,
    }}>
      {/* blur + tint */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 9999,
        backdropFilter: 'blur(12px) saturate(180%)',
        WebkitBackdropFilter: 'blur(12px) saturate(180%)',
        background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)',
      }} />
      {/* shine */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 9999,
        boxShadow: dark
          ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)'
          : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
        border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      }} />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', padding: '0 4px' }}>
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({ title = 'Title', dark = false, trailingIcon = true }) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = (content) => (
    <IOSGlassPill dark={dark}>
      <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {content}
      </div>
    </IOSGlassPill>
  );
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 10,
      paddingTop: 62, paddingBottom: 10, position: 'relative', zIndex: 5,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 16px',
      }}>
        {/* back chevron */}
        {pillIcon(
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none" style={{ marginLeft: -1 }}>
            <path d="M10 2L2 10l8 8" stroke={muted} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
        {/* trailing ellipsis */}
        {trailingIcon && pillIcon(
          <svg width="22" height="6" viewBox="0 0 22 6">
            <circle cx="3" cy="3" r="2.5" fill={muted}/>
            <circle cx="11" cy="3" r="2.5" fill={muted}/>
            <circle cx="19" cy="3" r="2.5" fill={muted}/>
          </svg>
        )}
      </div>
      {/* large title */}
      <div style={{
        padding: '0 16px',
        fontFamily: '-apple-system, system-ui',
        fontSize: 34, fontWeight: 700, lineHeight: '41px',
        color: text, letterSpacing: 0.4,
      }}>{title}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({ title, detail, icon, chevron = true, isLast = false, dark = false }) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', minHeight: 52,
      padding: '0 16px', position: 'relative',
      fontFamily: '-apple-system, system-ui', fontSize: 17,
      letterSpacing: -0.43,
    }}>
      {icon && (
        <div style={{
          width: 30, height: 30, borderRadius: 7, background: icon,
          marginRight: 12, flexShrink: 0,
        }} />
      )}
      <div style={{ flex: 1, color: text }}>{title}</div>
      {detail && <span style={{ color: sec, marginRight: 6 }}>{detail}</span>}
      {chevron && (
        <svg width="8" height="14" viewBox="0 0 8 14" style={{ flexShrink: 0 }}>
          <path d="M1 1l6 6-6 6" stroke={ter} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
      {!isLast && (
        <div style={{
          position: 'absolute', bottom: 0, right: 0,
          left: icon ? 58 : 16, height: 0.5, background: sep,
        }} />
      )}
    </div>
  );
}

function IOSList({ header, children, dark = false }) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return (
    <div>
      {header && (
        <div style={{
          fontFamily: '-apple-system, system-ui', fontSize: 13,
          color: hc, textTransform: 'uppercase',
          padding: '8px 36px 6px', letterSpacing: -0.08,
        }}>{header}</div>
      )}
      <div style={{
        background: bg, borderRadius: 26,
        margin: '0 16px', overflow: 'hidden',
      }}>{children}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children, width = 402, height = 874, dark = false,
  title, keyboard = false,
}) {
  return (
    <div style={{
      width, height, borderRadius: 48, overflow: 'hidden',
      position: 'relative', background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
    }}>
      {/* dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 126, height: 37, borderRadius: 24, background: '#000', zIndex: 50,
      }} />
      {/* status bar (absolute) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
        <IOSStatusBar dark={dark} />
      </div>
      {/* nav + content */}
      <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        {title !== undefined && <IOSNavBar title={title} dark={dark} />}
        <div style={{ flex: 1, overflow: 'auto' }}>{children}</div>
        {keyboard && <IOSKeyboard dark={dark} />}
      </div>
      {/* home indicator — always on top */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 60,
        height: 34, display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
        paddingBottom: 8, pointerEvents: 'none',
      }}>
        <div style={{
          width: 139, height: 5, borderRadius: 100,
          background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)',
        }} />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({ dark = false }) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: <svg width="19" height="17" viewBox="0 0 19 17"><path d="M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z" fill={glyph}/></svg>,
    del: <svg width="23" height="17" viewBox="0 0 23 17"><path d="M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z" fill="none" stroke={glyph} strokeWidth="1.6" strokeLinejoin="round"/><path d="M10 5l7 7M17 5l-7 7" stroke={glyph} strokeWidth="1.6" strokeLinecap="round"/></svg>,
    ret: <svg width="20" height="14" viewBox="0 0 20 14"><path d="M18 1v6H4m0 0l4-4M4 7l4 4" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  };

  const key = (content, { w, flex, ret, fs = 25, k } = {}) => (
    <div key={k} style={{
      height: 42, borderRadius: 8.5,
      flex: flex ? 1 : undefined, width: w, minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs, fontWeight: 458, color: ret ? '#fff' : glyph,
    }}>{content}</div>
  );

  const row = (keys, pad = 0) => (
    <div style={{ display: 'flex', gap: 6.5, justifyContent: 'center', padding: `0 ${pad}px` }}>
      {keys.map(l => key(l, { flex: true, k: l }))}
    </div>
  );

  return (
    <div style={{
      position: 'relative', zIndex: 15, borderRadius: 27, overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      boxShadow: dark
        ? '0 -2px 20px rgba(0,0,0,0.09)'
        : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)',
    }}>
      {/* liquid glass bg — same recipe as nav pills */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 27,
        backdropFilter: 'blur(12px) saturate(180%)',
        WebkitBackdropFilter: 'blur(12px) saturate(180%)',
        background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 27,
        boxShadow: dark
          ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)'
          : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
        border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
        pointerEvents: 'none',
      }} />

      {/* autocorrect bar */}
      <div style={{
        display: 'flex', gap: 20, alignItems: 'center',
        padding: '8px 22px 13px', width: '100%', boxSizing: 'border-box',
        position: 'relative',
      }}>
        {['"The"', 'the', 'to'].map((w, i) => (
          <React.Fragment key={i}>
            {i > 0 && <div style={{ width: 1, height: 25, background: '#ccc', opacity: 0.3 }} />}
            <div style={{
              flex: 1, textAlign: 'center',
              fontFamily: '-apple-system, system-ui', fontSize: 17,
              color: sugg, letterSpacing: -0.43, lineHeight: '22px',
            }}>{w}</div>
          </React.Fragment>
        ))}
      </div>

      {/* key layout */}
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 13,
        padding: '0 6.5px', width: '100%', boxSizing: 'border-box',
        position: 'relative',
      }}>
        {row(['q','w','e','r','t','y','u','i','o','p'])}
        {row(['a','s','d','f','g','h','j','k','l'], 20)}
        <div style={{ display: 'flex', gap: 14.25, alignItems: 'center' }}>
          {key(icons.shift, { w: 45, k: 'shift' })}
          <div style={{ display: 'flex', gap: 6.5, flex: 1 }}>
            {['z','x','c','v','b','n','m'].map(l => key(l, { flex: true, k: l }))}
          </div>
          {key(icons.del, { w: 45, k: 'del' })}
        </div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          {key('ABC', { w: 92.25, fs: 18, k: 'abc' })}
          {key('', { flex: true, k: 'space' })}
          {key(icons.ret, { w: 92.25, ret: true, k: 'ret' })}
        </div>
      </div>

      {/* bottom spacer (emoji+mic area, icons omitted) */}
      <div style={{ height: 56, width: '100%', position: 'relative' }} />
    </div>
  );
}

Object.assign(window, {
  IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard,
});


// ===== app-primitives.jsx =====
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


// ===== app-icons.jsx =====
// Minimal stroked icon set — no filler decoration
function Icon({ name, size = 18, color = 'currentColor', strokeWidth = 1.7 }) {
  const p = { fill: 'none', stroke: color, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const V = { width: size, height: size, viewBox: '0 0 24 24' };
  switch (name) {
    case 'brain':
      return <svg {...V}><path d="M12 4a3 3 0 00-3 3v1a3 3 0 00-3 3v2a3 3 0 002 2.83V17a3 3 0 106 0v-.17A3 3 0 0016 14v-2a3 3 0 00-3-3V7a3 3 0 00-1-2.83" {...p}/><path d="M12 4v16" {...p}/></svg>;
    case 'clock':
      return <svg {...V}><circle cx="12" cy="12" r="8.5" {...p}/><path d="M12 7.5V12l3 2" {...p}/></svg>;
    case 'pulse':
      return <svg {...V}><path d="M3 12h3l2-5 3 10 3-7 2 2h5" {...p}/></svg>;
    case 'stethoscope':
      return <svg {...V}><path d="M5 3v6a4 4 0 008 0V3M3 3h4M11 3h4M9 13v3a5 5 0 0010 0v-2" {...p}/><circle cx="19" cy="11" r="2" {...p}/></svg>;
    case 'syringe':
      return <svg {...V}><path d="M16 3l5 5M14 5l5 5M8 11l5 5M5 14l-2 2 3 3 2-2M8 11l6-6 5 5-6 6" {...p}/></svg>;
    case 'flask':
      return <svg {...V}><path d="M9 3h6M10 3v6L5 18a2 2 0 002 3h10a2 2 0 002-3l-5-9V3" {...p}/></svg>;
    case 'scan':
      return <svg {...V}><path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" {...p}/><circle cx="12" cy="12" r="3.5" {...p}/></svg>;
    case 'check':
      return <svg {...V}><path d="M5 12l4 4 10-10" {...p}/></svg>;
    case 'x':
      return <svg {...V}><path d="M6 6l12 12M18 6L6 18" {...p}/></svg>;
    case 'arrow-right':
      return <svg {...V}><path d="M5 12h14M13 6l6 6-6 6" {...p}/></svg>;
    case 'lock':
      return <svg {...V}><rect x="5" y="11" width="14" height="9" rx="2" {...p}/><path d="M8 11V8a4 4 0 018 0v3" {...p}/></svg>;
    case 'alert':
      return <svg {...V}><path d="M12 3l10 18H2L12 3z" {...p}/><path d="M12 10v4M12 17.5v.5" {...p}/></svg>;
    case 'chevron':
      return <svg {...V}><path d="M9 6l6 6-6 6" {...p}/></svg>;
    case 'user':
      return <svg {...V}><circle cx="12" cy="8" r="4" {...p}/><path d="M4 21a8 8 0 0116 0" {...p}/></svg>;
    case 'map':
      return <svg {...V}><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6zM9 3v15M15 6v15" {...p}/></svg>;
    case 'chart':
      return <svg {...V}><path d="M4 20V8M10 20V4M16 20v-9M22 20H2" {...p}/></svg>;
    case 'flame':
      return <svg {...V}><path d="M12 3s5 4 5 9a5 5 0 11-10 0c0-2 1-3 2-4 0 3 3 2 3-1 0-2-1-3 0-4z" {...p}/></svg>;
    case 'star':
      return <svg {...V}><path d="M12 3l2.6 5.4L20 9.3l-4 4 1 5.7L12 16.5 7 19l1-5.7-4-4 5.4-.9L12 3z" {...p}/></svg>;
    case 'plus':
      return <svg {...V}><path d="M12 5v14M5 12h14" {...p}/></svg>;
    case 'refresh':
      return <svg {...V}><path d="M20 12a8 8 0 11-2.3-5.6M20 4v4h-4" {...p}/></svg>;
    case 'play':
      return <svg {...V}><path d="M7 4l12 8-12 8V4z" fill={color} stroke="none"/></svg>;
    default: return null;
  }
}
Object.assign(window, { Icon });


// ===== app-case-data.jsx =====
// The hero case — Margaret Chen, 68F, right-side weakness
const CASE = {
  id: 'case-07',
  level: 7,
  title: 'Right-sided weakness, unknown onset',
  chief: 'Sudden weakness & slurred speech',
  patient: {
    name: 'Margaret Chen',
    age: 68, sex: 'F',
    weight: '72 kg',
    mrn: 'MRN-48291',
    lastKnownWell: '06:42',
    arrival: '08:18',
  },
  vitals: {
    hr: 92, bp: '178 / 104', rr: 18, spo2: 97, temp: 37.1, glucose: 142,
  },
  nihss: {
    categories: [
      { id: '1a', label: 'LOC', max: 3, score: 0, note: 'Alert' },
      { id: '1b', label: 'LOC questions', max: 2, score: 1, note: 'Correct 1/2' },
      { id: '1c', label: 'LOC commands', max: 2, score: 0, note: 'Both correct' },
      { id: '2',  label: 'Gaze', max: 2, score: 1, note: 'Partial palsy' },
      { id: '3',  label: 'Visual', max: 3, score: 0, note: 'No loss' },
      { id: '4',  label: 'Facial palsy', max: 3, score: 2, note: 'Partial R lower' },
      { id: '5a', label: 'Motor L arm', max: 4, score: 0, note: 'No drift' },
      { id: '5b', label: 'Motor R arm', max: 4, score: 3, note: 'No effort v gravity' },
      { id: '6a', label: 'Motor L leg', max: 4, score: 0, note: 'No drift' },
      { id: '6b', label: 'Motor R leg', max: 4, score: 2, note: 'Drifts to bed' },
      { id: '7',  label: 'Ataxia', max: 2, score: 0, note: 'Absent' },
      { id: '8',  label: 'Sensory', max: 2, score: 1, note: 'Mild loss R' },
      { id: '9',  label: 'Language', max: 3, score: 2, note: 'Expressive aphasia' },
      { id: '10', label: 'Dysarthria', max: 2, score: 1, note: 'Mild' },
      { id: '11', label: 'Neglect', max: 2, score: 1, note: 'Visual' },
    ]
  },
  history: [
    { q: 'Last known well?',
      hint: 'Critical for tPA window',
      a: 'Husband reports patient was normal at 06:42 when he left for work. Found by neighbor at 08:02.',
      highYield: true, key: 'lkw' },
    { q: 'Onset witnessed?',
      a: 'No — found after symptoms began. Wake-up stroke possible.',
      highYield: true, key: 'witness' },
    { q: 'Prior stroke or TIA?',
      a: 'No prior CVA. One TIA-like episode 4 years ago, not worked up.', key: 'prior' },
    { q: 'Anticoagulants?',
      hint: 'Eligibility-critical',
      a: 'Apixaban 5mg BID — for atrial fibrillation. Last dose yesterday 20:00.',
      highYield: true, red: true, key: 'doac' },
    { q: 'Recent surgery or trauma?',
      a: 'Knee arthroscopy 6 weeks ago. No recent trauma.', key: 'surg' },
    { q: 'Recent bleeding?',
      a: 'Denies GI or urinary bleeding.', key: 'bleed' },
    { q: 'Pregnancy?',
      a: 'Postmenopausal — not applicable.', key: 'preg' },
    { q: 'Allergies?',
      a: 'NKDA.', key: 'allergy' },
    { q: 'Past medical history?',
      a: 'AFib, HTN, hyperlipidemia, T2DM (A1c 6.8).', key: 'pmh' },
    { q: 'Seizure at onset?',
      a: 'No witnessed seizure activity.', key: 'sz' },
  ],
  labs: {
    groups: [
      { name: 'Coagulation', items: [
        { k: 'INR', v: '1.1', flag: null, ref: '0.9 – 1.1' },
        { k: 'PTT', v: '32 s', flag: null, ref: '25 – 35' },
        { k: 'Platelets', v: '188', flag: null, ref: '150 – 400' },
      ]},
      { name: 'Chemistry', items: [
        { k: 'Glucose', v: '142 mg/dL', flag: 'warn', ref: '70 – 110' },
        { k: 'Creatinine', v: '0.9', flag: null, ref: '0.6 – 1.1' },
        { k: 'BUN', v: '18', flag: null, ref: '8 – 20' },
        { k: 'Na', v: '139', flag: null, ref: '135 – 145' },
      ]},
      { name: 'Hematology', items: [
        { k: 'Hgb', v: '13.4', flag: null, ref: '12 – 16' },
        { k: 'WBC', v: '8.2', flag: null, ref: '4 – 11' },
      ]},
    ]
  },
  // tPA contraindications evaluated against this case
  tpaChecklist: [
    { id: 'onset',    label: 'Symptom onset within 4.5 h', correctAnswer: 'unclear', rationale: 'Last known well 06:42, found 08:02. Unknown onset — wake-up stroke.' },
    { id: 'hemo',     label: 'No hemorrhage on CT', correctAnswer: 'met', rationale: 'NCCT shows no acute hemorrhage.' },
    { id: 'anticoag', label: 'Not on therapeutic anticoagulation', correctAnswer: 'contra', rationale: 'On apixaban (DOAC), last dose ~12 h ago. Contraindication.' },
    { id: 'bp',       label: 'BP < 185/110 mmHg', correctAnswer: 'contra', rationale: 'Current BP 178/104 — borderline, but diastolic at threshold.' },
    { id: 'glucose',  label: 'Glucose 50 – 400 mg/dL', correctAnswer: 'met', rationale: '142 mg/dL — within range.' },
    { id: 'surgery',  label: 'No major surgery < 14 days', correctAnswer: 'met', rationale: 'Arthroscopy 6 weeks ago — outside window.' },
  ],
  // The correct decision
  correctDecision: 'hold-tpa',
  decisionOptions: [
    { id: 'give-tpa', label: 'Administer IV tPA now', tone: 'danger',
      outcome: 'harm',
      narrative: [
        '08:24 · tPA bolus administered.',
        '08:31 · Patient becomes less responsive.',
        '08:34 · Pupils asymmetric. GCS drops to 9.',
        '08:38 · Repeat CT: large intracerebral hemorrhage.',
      ],
      vitalsPath: { bp: [178, 204, 218, 196], hr: [92, 108, 122, 138], spo2: [97, 95, 91, 88] },
      verdict: 'Symptomatic ICH after tPA in a patient on therapeutic DOAC.',
    },
    { id: 'hold-tpa', label: 'Hold tPA · call neuro-IR for thrombectomy eval', tone: 'ok',
      outcome: 'correct',
      narrative: [
        '08:22 · tPA held — DOAC and unclear onset documented.',
        '08:26 · CTA: M1 occlusion. Thrombectomy team paged.',
        '08:41 · Groin puncture.',
        '09:08 · TICI 2b reperfusion achieved.',
      ],
      vitalsPath: { bp: [178, 166, 152, 144], hr: [92, 88, 82, 78], spo2: [97, 98, 98, 99] },
      verdict: 'Correct. DOAC within 48 h + unclear onset = tPA contraindicated. Thrombectomy was the right path.',
    },
    { id: 'more-hx', label: 'Gather more history first', tone: 'neutral',
      outcome: 'delay',
      narrative: [
        '08:22 · Additional history sought — family re-contacted.',
        '08:34 · Further DOAC history confirmed.',
        '08:48 · Thrombectomy team paged — 26 min delay.',
        '09:24 · TICI 2a partial reperfusion.',
      ],
      vitalsPath: { bp: [178, 172, 168, 160], hr: [92, 90, 86, 84], spo2: [97, 97, 97, 98] },
      verdict: 'Reasonable caution, but time-to-reperfusion suffered. Partial recovery.',
    },
  ],
  levels: [
    { n: 1, name: 'Classic LVO', status: 'done', score: 94 },
    { n: 2, name: 'Posterior circulation', status: 'done', score: 88 },
    { n: 3, name: 'Lacunar syndromes', status: 'done', score: 91 },
    { n: 4, name: 'Stroke mimics', status: 'done', score: 76 },
    { n: 5, name: 'BP management', status: 'done', score: 82 },
    { n: 6, name: 'Wake-up stroke', status: 'done', score: 79 },
    { n: 7, name: 'DOAC & unclear onset', status: 'active', score: null },
    { n: 8, name: 'Pediatric stroke',      status: 'locked' },
    { n: 9, name: 'Hemorrhagic conversion', status: 'locked' },
  ],
  peers: [
    { name: 'You',        score: 7820, rank: 14 },
    { name: 'A. Okafor',   score: 8140, rank: 13 },
    { name: 'M. Patel',    score: 9020, rank: 8 },
  ],
};

Object.assign(window, { CASE });


// ===== app-screen-home.jsx =====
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
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', alignItems: 'stretch' }}>
            <div style={{ padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>Streak</div>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.5 }}>12<span style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginLeft: 4 }}>days</span></div>
            </div>
            <Divider v />
            <div style={{ padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08 }}>XP</div>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.5 }}>7,820</div>
            </div>
            <Divider v />
            <div style={{ padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 2 }}>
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
                <div className="mono" style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)' }}>TIME TO DECIDE</div>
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


// ===== app-screen-intake.jsx =====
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


// ===== app-screen-history.jsx =====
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


// ===== app-screen-exam.jsx =====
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


// ===== app-screen-imaging.jsx =====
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


// ===== app-screen-labs.jsx =====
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


// ===== app-screen-decision.jsx =====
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


// ===== app-screen-consequence.jsx =====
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


// ===== app-screen-debrief.jsx =====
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


// ===== app-tweaks.jsx =====
// Tweaks panel — theme + accent color
const ACCENTS = [
  { name: 'Clinical red',   hex: '#DC2626' },
  { name: 'Deep rose',      hex: '#BE123C' },
  { name: 'Indigo',         hex: '#4F46E5' },
  { name: 'Teal',           hex: '#0D9488' },
  { name: 'Amber',          hex: '#B45309' },
];

function TweaksPanel({ open, tweaks, setTweaks }) {
  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', right: 20, bottom: 20, zIndex: 999,
      width: 280, padding: 14,
      background: 'var(--surface)', color: 'var(--ink)',
      border: '1px solid var(--hair-strong)',
      borderRadius: 14,
      boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
      fontFamily: '-apple-system, system-ui, sans-serif',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontWeight: 700, letterSpacing: -0.2 }}>Tweaks</div>
        <div className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase' }}>Live</div>
      </div>

      <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08, margin: '8px 0 6px' }}>Theme</div>
      <div style={{ display: 'flex', gap: 6 }}>
        {['light', 'dark'].map(k => (
          <button key={k} onClick={() => setTweaks({ theme: k })}
            style={{
              flex: 1, padding: '8px 10px', borderRadius: 10, cursor: 'pointer',
              background: tweaks.theme === k ? 'var(--ink)' : 'var(--surface-2)',
              color: tweaks.theme === k ? 'var(--surface)' : 'var(--ink-2)',
              border: 0, fontFamily: 'inherit', fontWeight: 600, fontSize: 12, textTransform: 'capitalize',
            }}>{k}</button>
        ))}
      </div>

      <div className="mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.08, margin: '12px 0 6px' }}>Accent</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {ACCENTS.map(a => (
          <button key={a.hex} onClick={() => setTweaks({ accent: a.hex })}
            title={a.name}
            style={{
              width: 32, height: 32, borderRadius: 999, cursor: 'pointer',
              background: a.hex, border: tweaks.accent === a.hex ? '3px solid var(--ink)' : '1px solid var(--hair)',
              boxShadow: tweaks.accent === a.hex ? '0 0 0 2px var(--surface) inset' : 'none',
              padding: 0,
            }}/>
        ))}
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 10, lineHeight: 1.4 }}>
        Use the toolbar toggle to hide this panel.
      </div>
    </div>
  );
}

Object.assign(window, { TweaksPanel, ACCENTS });


// ===== app-app.jsx =====
// App root — stitches screens, manages flow state, wires tweaks
const { useState, useEffect, useRef } = React;

const FLOW = ['home', 'intake', 'history', 'exam', 'imaging', 'labs', 'decision', 'consequence', 'debrief'];

function applyTweaks(t) {
  document.documentElement.dataset.theme = t.theme;
  document.documentElement.style.setProperty('--accent', t.accent);
  // derive soft version
  const hex = t.accent.replace('#','');
  const r = parseInt(hex.slice(0,2),16), g = parseInt(hex.slice(2,4),16), b = parseInt(hex.slice(4,6),16);
  document.documentElement.style.setProperty('--accent-soft', `rgba(${r},${g},${b},${t.theme==='dark'?0.16:0.10})`);
}

function App() {
  const [tweaks, setTweaksState] = useState(window.TWEAKS || { theme: 'light', accent: '#DC2626' });
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [screen, setScreen] = useState('home');
  const [decision, setDecision] = useState(null);
  const [timer, setTimer] = useState(270);

  useEffect(() => { applyTweaks(tweaks); }, [tweaks]);

  // Tweaks protocol
  useEffect(() => {
    const onMsg = (e) => {
      const d = e.data;
      if (!d || typeof d !== 'object') return;
      if (d.type === '__activate_edit_mode') setTweaksOpen(true);
      if (d.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  // Timer — counts down when in workup/decision screens
  useEffect(() => {
    const runs = ['intake','history','exam','imaging','labs','decision'];
    if (!runs.includes(screen)) return;
    const id = setInterval(() => setTimer(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [screen]);

  const go = (next) => {
    if (next === 'home') setTimer(270);
    setScreen(next);
    // scroll the phone viewport to top
    setTimeout(() => {
      const scroller = document.querySelector('[data-phone-scroll]');
      if (scroller) scroller.scrollTop = 0;
    }, 30);
  };

  const setTweaks = (patch) => {
    const next = { ...tweaks, ...patch };
    setTweaksState(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
  };

  return (
    <div className="device-wrap">
      <PhoneShell>
        {screen === 'home' &&
          <ScreenHome onStart={() => go('intake')} />}
        {screen === 'intake' &&
          <ScreenIntake onBack={() => go('home')} onContinue={() => go('history')} />}
        {screen === 'history' &&
          <ScreenHistory timer={timer} onBack={() => go('intake')} onContinue={() => go('exam')} />}
        {screen === 'exam' &&
          <ScreenExam timer={timer} onBack={() => go('history')} onContinue={() => go('imaging')} />}
        {screen === 'imaging' &&
          <ScreenImaging timer={timer} onBack={() => go('exam')} onContinue={() => go('labs')} />}
        {screen === 'labs' &&
          <ScreenLabs timer={timer} onBack={() => go('imaging')} onContinue={() => go('decision')} />}
        {screen === 'decision' &&
          <ScreenDecision timer={timer} onBack={() => go('labs')} onDecide={(id) => { setDecision(id); go('consequence'); }} />}
        {screen === 'consequence' && decision &&
          <ScreenConsequence decisionId={decision} onDebrief={() => go('debrief')} />}
        {screen === 'debrief' && decision &&
          <ScreenDebrief decisionId={decision}
            onHome={() => { setDecision(null); go('home'); }}
            onReplay={() => { setDecision(null); go('intake'); }} />}
      </PhoneShell>

      <FlowMap screen={screen} />

      <TweaksPanel open={tweaksOpen} tweaks={tweaks} setTweaks={setTweaks} />
    </div>
  );
}

// Thin wrapper around IOSDevice that forces scroll container to a specific node and respects dark
function PhoneShell({ children }) {
  const theme = document.documentElement.dataset.theme;
  const dark = theme === 'dark';
  return (
    <div style={{
      width: 402, height: 874, borderRadius: 48, overflow: 'hidden',
      position: 'relative', background: 'var(--bg)',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12), 0 0 0 8px #1a1a1d',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased',
    }}>
      {/* dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 126, height: 37, borderRadius: 24, background: '#000', zIndex: 50,
      }} />
      {/* status bar absolute */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
        <IOSStatusBar dark={dark} />
      </div>
      {/* scrollable content, starts below status bar */}
      <div data-phone-scroll style={{
        position: 'absolute', inset: 0, paddingTop: 54,
        overflowY: 'auto', overflowX: 'hidden',
      }}>
        {children}
        <div style={{ height: 34 }} />
      </div>
      {/* home indicator */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 60,
        height: 34, display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
        paddingBottom: 8, pointerEvents: 'none',
      }}>
        <div style={{
          width: 139, height: 5, borderRadius: 100,
          background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)',
        }} />
      </div>
    </div>
  );
}

// Small flow indicator under the phone so reviewers can see + jump to screens
function FlowMap({ screen }) {
  return (
    <div style={{
      display: 'flex', gap: 4, alignItems: 'center',
      padding: '8px 12px', borderRadius: 999,
      background: 'rgba(255,255,255,0.65)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(15,23,42,0.08)',
      fontFamily: '-apple-system, system-ui, sans-serif',
    }}>
      {FLOW.map((s, i) => (
        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div className="mono" style={{
            fontSize: 10, letterSpacing: 0.04,
            padding: '4px 8px', borderRadius: 999,
            background: screen === s ? '#0F172A' : 'transparent',
            color: screen === s ? '#fff' : '#64748B',
            fontWeight: 600, textTransform: 'uppercase',
          }}>{s}</div>
          {i < FLOW.length - 1 && <span style={{ color: '#CBD5E1', fontSize: 10 }}>·</span>}
        </div>
      ))}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

