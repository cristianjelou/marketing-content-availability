'use client';

import type { StepProps } from '@/lib/types';

const CANALES = [
  { val: 'LinkedIn',    sub: 'Post / artículo',    icon: <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg> },
  { val: 'Email',       sub: 'Newsletter',          icon: <svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> },
  { val: 'Blog',        sub: 'Artículo',            icon: <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg> },
  { val: 'Instagram',   sub: 'Post / story',        icon: <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg> },
  { val: 'YouTube',     sub: 'Video',               icon: <svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg> },
  { val: 'Campaña 360', sub: 'Multicanal',          icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg> },
  { val: 'PR',          sub: 'Prensa / medios',     icon: <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
  { val: 'Evento',      sub: 'Presencial / virtual', icon: <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
  { val: 'Otro',        sub: 'Especificar',          icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg> },
];

const FORMATOS = [
  'Post / Copy', 'Newsletter', 'Artículo de blog', 'Video script',
  'Infografía', 'Case study', 'Whitepaper', 'Presentación',
  'Paid media', 'Diagramación de presentaciones', 'Otro',
];

const PUBLICOS = ['Builder', 'Business', 'Enterprise', 'Uso interno', 'Otro'];

export default function Step2({ data, errors, update, toggleFormato }: StepProps) {
  return (
    <>
      <div className="form-card-header">
        <div>
          <div className="step-title">¿Qué tipo de contenido necesitas?</div>
          <div className="step-desc">Selecciona el canal, formatos y público del material.</div>
        </div>
        <div className="step-counter">2 de 4</div>
      </div>

      <div className="form-card-body">
        {/* Canal */}
        <div className="field">
          <div className="field-label"><label>Canal <span className="req">*</span></label></div>
          <div className="opt-grid">
            {CANALES.map(c => (
              <div
                key={c.val}
                className={`opt-item${data.canal === c.val ? ' sel' : ''}`}
                onClick={() => { update('canal', c.val); update('canalOtro', data.canal === c.val ? data.canalOtro : ''); }}
              >
                <div className="opt-icon">{c.icon}</div>
                <div className="opt-label">{c.val}</div>
                <div className="opt-sub">{c.sub}</div>
              </div>
            ))}
          </div>
          {data.canal === 'Otro' && (
            <div style={{ marginTop: 10 }}>
              <input
                type="text"
                placeholder="¿Cuál canal?"
                value={data.canalOtro}
                onChange={e => update('canalOtro', e.target.value)}
                style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '10px 14px', fontSize: 13, color: 'var(--text)', background: 'var(--off)', outline: 'none', fontFamily: 'inherit' }}
              />
            </div>
          )}
          {errors.canal && <div className="field-error" style={{ display: 'block' }}>Selecciona un canal</div>}
        </div>

        {/* Formato */}
        <div className={`field${errors.formatos ? ' has-error' : ''}`}>
          <div className="field-label">
            <label>Formato <span className="req">*</span></label>
            <span className="field-hint">Puedes elegir varios</span>
          </div>
          <div className="formato-checks">
            {FORMATOS.map(f => (
              <label
                key={f}
                className={`fcheck${data.formatos.includes(f) ? ' checked' : ''}`}
                onClick={() => toggleFormato(f)}
              >
                {f}
              </label>
            ))}
          </div>
          {data.formatos.includes('Otro') && (
            <div style={{ marginTop: 10 }}>
              <input
                type="text"
                placeholder="¿Cuál formato?"
                value={data.formatoOtro}
                onChange={e => update('formatoOtro', e.target.value)}
                style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '10px 14px', fontSize: 13, color: 'var(--text)', background: 'var(--off)', outline: 'none', fontFamily: 'inherit' }}
              />
            </div>
          )}
          {errors.formatos && <div className="field-error" style={{ display: 'block' }}>Selecciona al menos un formato</div>}
        </div>

        {/* Público */}
        <div className={`field${errors.publico ? ' has-error' : ''}`}>
          <div className="field-label"><label>Público objetivo <span className="req">*</span></label></div>
          <div className="pcheck-grid">
            {PUBLICOS.map(p => (
              <label
                key={p}
                className={`pcheck-item${data.publico === p ? ' checked' : ''}`}
                onClick={() => update('publico', p)}
              >
                <span>{p}</span>
              </label>
            ))}
          </div>
          {data.publico === 'Otro' && (
            <div style={{ marginTop: 10 }}>
              <input
                type="text"
                placeholder="¿A quién va dirigido?"
                value={data.publicoOtro}
                onChange={e => update('publicoOtro', e.target.value)}
                style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '10px 14px', fontSize: 13, color: 'var(--text)', background: 'var(--off)', outline: 'none', fontFamily: 'inherit' }}
              />
            </div>
          )}
          {errors.publico && <div className="field-error" style={{ display: 'block' }}>Selecciona el público objetivo</div>}
        </div>
      </div>
    </>
  );
}
