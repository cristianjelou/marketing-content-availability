'use client';

import type { SubmittedData } from '@/lib/types';

const NOTION_URL = process.env.NEXT_PUBLIC_NOTION_URL ?? 'https://www.notion.so/Parrilla-Marketing-Jelou';

const PRIO_LABEL: Record<string, string> = { alta: 'Alta 🔴', media: 'Media 🟡', baja: 'Baja 🟢' };

interface Props {
  data: SubmittedData;
  onReset: () => void;
}

export default function SuccessScreen({ data, onReset }: Props) {
  const rows: [string, string][] = [
    ['Solicitud',     data.titulo],
    ['Área',          data.area],
    ['Canal',         data.canal],
    ['Formato(s)',    data.formato],
    ['Público',       data.publico],
    ['Fecha límite',  data.fecha],
    ['Días restantes', `${data.dias} días${!data.cumple ? ' ⚠️' : ''}`],
    ['Prioridad',     PRIO_LABEL[data.prioridad] ?? data.prioridad],
  ];

  return (
    <div className="success-wrap">
      <div className="success-card">
        <div className="success-hero">
          <div className="success-check">
            <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div className="success-title">Solicitud enviada</div>
          <div className="success-sub">El equipo de marketing ya la recibió en su correo.</div>
          <div className="req-id-display">{data.id}</div>
        </div>

        <div className="success-body">
          <div className="summary-label">Resumen de tu solicitud</div>
          <div className="summary-table">
            {rows.map(([k, v]) => (
              <div key={k} className="summary-row">
                <span className="sum-key">{k}</span>
                <span className="sum-val">{v}</span>
              </div>
            ))}
          </div>

          <div className="success-notice">
            <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            <span>
              Tu solicitud fue enviada al equipo de marketing. Para ver el estado de tus solicitudes, visita la{' '}
              <strong>
                <a href={NOTION_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#1a5c3a' }}>
                  Parrilla Marketing Jelou en Notion →
                </a>
              </strong>
            </span>
          </div>

          <button className="btn-nueva" onClick={onReset}>
            Enviar otra solicitud
          </button>
        </div>
      </div>
    </div>
  );
}
