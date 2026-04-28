'use client';

import { useState } from 'react';
import type { StepProps } from '@/lib/types';

const DIAS_MIN = 8;
const MAX_REFS = 400;

interface Props extends StepProps {
  showToast: (msg: string) => void;
}

export default function Step4({ data, errors, update, showToast }: Props) {
  const [attachMode, setAttachMode] = useState<'file' | 'drive'>('file');

  const dias = data.fecha
    ? Math.ceil((new Date(data.fecha).getTime() - Date.now()) / 86400000)
    : null;

  const addDriveLink = () => {
    const url = data.driveInput.trim();
    if (!url) { showToast('Pega primero el link de Google Drive'); return; }
    if (!url.startsWith('http')) { showToast('El link debe comenzar con https://'); return; }
    const newLinks = [...(data.driveLinks as string[]), url];
    update('driveLinks', newLinks);
    update('driveInput', '');
  };

  const removeDriveLink = (i: number) => {
    const newLinks = (data.driveLinks as string[]).filter((_, idx) => idx !== i);
    update('driveLinks', newLinks);
  };

  return (
    <>
      <div className="form-card-header">
        <div>
          <div className="step-title">Fecha límite y prioridad</div>
          <div className="step-desc">Ayúdanos a planificar el trabajo del equipo.</div>
        </div>
        <div className="step-counter">4 de 4</div>
      </div>

      <div className="form-card-body">
        {/* Fecha */}
        <div className={`field${errors.fecha ? ' has-error' : ''}`}>
          <div className="field-label">
            <label>Fecha límite <span className="req">*</span></label>
            <span className="field-hint">
              Mínimo 8 días hábiles ·{' '}
              <span style={{ color: '#d97706' }}>*ver excepciones</span>
            </span>
          </div>
          <input
            type="date"
            className={errors.fecha ? 'error' : ''}
            value={data.fecha}
            min={new Date().toISOString().split('T')[0]}
            onChange={e => update('fecha', e.target.value)}
          />
          {dias !== null && dias < DIAS_MIN && (
            <div className="date-warn show">
              <svg viewBox="0 0 24 24" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
              <span>
                Esta fecha tiene menos de 8 días hábiles de anticipación. El equipo revisará si es posible cumplirla.{' '}
                <strong>Recuerda:</strong> solo aplica excepción para correos de mantenimiento o comunicados de última hora.
              </span>
            </div>
          )}
          {errors.fecha && <div className="field-error">Selecciona una fecha límite</div>}
        </div>

        {/* Prioridad */}
        <div className="field">
          <div className="field-label"><label>Nivel de urgencia</label></div>
          <div className="prio-grid">
            {(['baja', 'media', 'alta'] as const).map(p => (
              <div
                key={p}
                className={`prio-item prio-${p}${data.prioridad === p ? ` sel-${p}` : ''}`}
                onClick={() => update('prioridad', p)}
              >
                <div className="prio-dot" />
                <div className="prio-name">{p.charAt(0).toUpperCase() + p.slice(1)}</div>
                <div className="prio-range">
                  {p === 'baja' ? '+10 días' : p === 'media' ? '5–10 días' : 'Menos de 5 días'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Referencias */}
        <div className="field">
          <div className="field-label">
            <label>Referencias o contexto adicional</label>
            <span className="field-hint">Opcional pero muy útil</span>
          </div>
          <textarea
            placeholder="Links de referencia, tono deseado, restricciones, ejemplos que te gusten..."
            style={{ minHeight: 72 }}
            value={data.refs}
            onChange={e => update('refs', e.target.value.slice(0, MAX_REFS))}
          />
          <div className="charcount">{data.refs.length}/{MAX_REFS}</div>
        </div>

        {/* Adjuntos */}
        <div className="field">
          <div className="field-label"><label>Adjuntar archivos o links</label></div>
          <div className="attach-tabs">
            <button
              type="button"
              className={`attach-tab${attachMode === 'file' ? ' active' : ''}`}
              onClick={() => setAttachMode('file')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Subir archivo
            </button>
            <button
              type="button"
              className={`attach-tab${attachMode === 'drive' ? ' active' : ''}`}
              onClick={() => setAttachMode('drive')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
              Link de Drive
            </button>
          </div>

          {attachMode === 'file' && (
            <div className="file-drop" onClick={() => showToast('En producción conecta aquí tu servicio de archivos.')}>
              <svg viewBox="0 0 24 24">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <div className="file-drop-text"><strong>Haz clic para adjuntar</strong> o arrastra aquí</div>
              <div className="file-drop-note">PDF, PNG, DOCX · máx. 25 MB</div>
            </div>
          )}

          {attachMode === 'drive' && (
            <div>
              <div className="drive-input-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" style={{ width: 18, height: 18, flexShrink: 0 }}>
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                </svg>
                <input
                  type="url"
                  placeholder="https://drive.google.com/file/d/..."
                  value={data.driveInput}
                  onChange={e => update('driveInput', e.target.value)}
                  style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: 13.5, color: 'var(--text)', fontFamily: 'inherit' }}
                />
              </div>
              <div className="drive-hint">
                Asegúrate de que el link tenga acceso &quot;Cualquier persona con el enlace puede ver&quot;
              </div>
              {(data.driveLinks as string[]).length > 0 && (
                <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {(data.driveLinks as string[]).map((url, i) => (
                    <div key={i} className="drive-link-pill">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#0ea5e9" strokeWidth="2" style={{ width: 14, height: 14, flexShrink: 0 }}>
                        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                      </svg>
                      <a href={url} target="_blank" rel="noopener noreferrer">{url}</a>
                      <button className="drive-link-remove" onClick={() => removeDriveLink(i)} title="Quitar">×</button>
                    </div>
                  ))}
                </div>
              )}
              <button type="button" className="btn-add-link" onClick={addDriveLink}>
                + Agregar otro link
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
