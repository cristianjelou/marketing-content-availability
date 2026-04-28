'use client';

interface Props { show: boolean }

export default function SendingOverlay({ show }: Props) {
  return (
    <div className={`sending-overlay${show ? ' show' : ''}`}>
      <div className="sending-box">
        <div className="sending-spinner" />
        <div className="sending-text">Enviando solicitud...</div>
        <div className="sending-sub">Esto toma unos segundos</div>
      </div>
    </div>
  );
}
