'use client';

import type { StepProps } from '@/lib/types';

const CALENDAR_URL = 'https://calendar.google.com/calendar/u/0/r';
const MAX_OBJETIVO = 350;

export default function Step3({ data, errors, update }: StepProps) {
  return (
    <>
      <div className="form-card-header">
        <div>
          <div className="step-title">El brief</div>
          <div className="step-desc">Mientras más contexto, mejor el resultado final.</div>
        </div>
        <div className="step-counter">3 de 4</div>
      </div>

      <div className="form-card-body">
        <div className={`field${errors.titulo ? ' has-error' : ''}`}>
          <div className="field-label"><label>Nombre de la solicitud <span className="req">*</span></label></div>
          <input
            type="text"
            className={errors.titulo ? 'error' : ''}
            placeholder="Ej: Campaña lanzamiento producto X – mayo 2025"
            value={data.titulo}
            onChange={e => update('titulo', e.target.value)}
          />
          {errors.titulo && <div className="field-error">Dale un nombre a tu solicitud</div>}
        </div>

        <div className={`field${errors.objetivo ? ' has-error' : ''}`}>
          <div className="field-label">
            <label>Objetivo <span className="req">*</span></label>
            <span className="field-hint">¿Qué quieres lograr?</span>
          </div>
          <textarea
            className={errors.objetivo ? 'error' : ''}
            placeholder="¿Qué quieres lograr con este contenido? ¿Qué acción esperas que tome el lector?"
            value={data.objetivo}
            onChange={e => update('objetivo', e.target.value.slice(0, MAX_OBJETIVO))}
          />
          <div className="charcount">{data.objetivo.length}/{MAX_OBJETIVO}</div>
          {errors.objetivo && <div className="field-error">Cuéntanos el objetivo</div>}
        </div>

        <div className={`field${errors.mensaje ? ' has-error' : ''}`}>
          <div className="field-label"><label>Mensaje clave <span className="req">*</span></label></div>
          <input
            type="text"
            className={errors.mensaje ? 'error' : ''}
            placeholder="La idea principal que debe quedar en el lector"
            value={data.mensaje}
            onChange={e => update('mensaje', e.target.value)}
          />
          {errors.mensaje && <div className="field-error">Escribe el mensaje clave</div>}
        </div>

        {/* Meeting */}
        <div className="field">
          <div className="field-label"><label>¿Necesitas agendar una reunión con el equipo de marketing?</label></div>
          <div className="pcheck-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <label
              className={`pcheck-item${!data.needsMeeting ? ' checked' : ''}`}
              onClick={() => update('needsMeeting', false)}
            >
              <span>No, no es necesario</span>
            </label>
            <label
              className={`pcheck-item${data.needsMeeting ? ' checked' : ''}`}
              onClick={() => update('needsMeeting', true)}
            >
              <span>Sí, quiero agendar</span>
            </label>
          </div>

          {data.needsMeeting && (
            <div style={{ marginTop: 12, background: 'var(--aqua-ghost)', border: '1px solid #c5e8ed', borderRadius: 'var(--r)', padding: '16px 18px', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--aqua)" strokeWidth="2" style={{ width: 20, height: 20, flexShrink: 0, marginTop: 1 }}>
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', marginBottom: 4 }}>Agenda tu reunión aquí</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-light)', marginBottom: 10 }}>Selecciona un espacio disponible en el calendario del equipo de marketing.</div>
                <a
                  href={CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'var(--aqua)', color: 'white', textDecoration: 'none', padding: '9px 18px', borderRadius: 'var(--r)', fontSize: 13, fontWeight: 500 }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ width: 14, height: 14 }}>
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  Abrir calendario →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
