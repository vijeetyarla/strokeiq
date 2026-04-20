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
