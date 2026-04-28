'use client';

import type { StepProps } from '@/lib/types';

const AREAS = ['Marketing', 'Ventas', 'Producto', 'Customer Success', 'RRHH', 'Operaciones', 'Dirección', 'Otro'];

export default function Step1({ data, errors, update }: StepProps) {
  return (
    <>
      <div className="form-card-header">
        <div>
          <div className="step-title">¿Quién hace la solicitud?</div>
          <div className="step-desc">Necesitamos saber de qué área viene para asignarla correctamente.</div>
        </div>
        <div className="step-counter">1 de 4</div>
      </div>

      <div className="form-card-body">
        <div className={`field${errors.nombre ? ' has-error' : ''}`}>
          <div className="field-label">
            <label>Nombre completo <span className="req">*</span></label>
          </div>
          <input
            type="text"
            className={errors.nombre ? 'error' : ''}
            placeholder="Ej: Laura Gómez"
            value={data.nombre}
            onChange={e => update('nombre', e.target.value)}
          />
          {errors.nombre && <div className="field-error">Este campo es obligatorio</div>}
        </div>

        <div className="field-grid">
          <div className={`field${errors.email ? ' has-error' : ''}`}>
            <div className="field-label">
              <label>Correo corporativo <span className="req">*</span></label>
            </div>
            <div className="email-input-wrap">
              <input
                type="text"
                className={errors.email ? 'error' : ''}
                placeholder="tunombre"
                value={data.email}
                onChange={e => update('email', e.target.value)}
                autoComplete="username"
              />
              <span className="email-suffix">@jelou.ai</span>
            </div>
            {errors.email && <div className="field-error">Ingresa tu usuario de correo</div>}
          </div>

          <div className={`field${errors.area ? ' has-error' : ''}`}>
            <div className="field-label">
              <label>Área / Equipo <span className="req">*</span></label>
            </div>
            <select
              className={errors.area ? 'error' : ''}
              value={data.area}
              onChange={e => update('area', e.target.value)}
            >
              <option value="">Selecciona...</option>
              {AREAS.map(a => <option key={a}>{a}</option>)}
            </select>
            {errors.area && <div className="field-error">Selecciona tu área</div>}
          </div>
        </div>
      </div>
    </>
  );
}
