export default function NoticeBar() {
  return (
    <div className="notice-bar">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#1a1200" strokeWidth="2.5" width="18" height="18" style={{ flexShrink: 0 }}>
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
          Las solicitudes deben enviarse con{' '}
          <strong style={{ fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: 2 }}>
            mínimo 8 días hábiles de anticipación
          </strong>{' '}
          a la fecha límite. Solicitudes con menos tiempo quedarán en revisión.
        </div>
        <div style={{
          fontSize: 12, fontWeight: 400, color: '#5c3d00',
          background: 'rgba(0,0,0,0.08)', padding: '4px 14px',
          borderRadius: 99, display: 'inline-flex', alignItems: 'center', gap: 5,
        }}>
          <span style={{ fontWeight: 700, fontSize: 13 }}>*</span>{' '}
          Excepción: correos de mantenimiento o comunicados de última hora no requieren los 8 días.
        </div>
      </div>
    </div>
  );
}
