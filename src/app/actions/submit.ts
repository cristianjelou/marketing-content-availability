'use server';

const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL ?? '';
const APPS_SCRIPT_SECRET = process.env.APPS_SCRIPT_SECRET ?? '';

export interface SubmitPayload {
  nombre: string;
  email: string;
  area: string;
  titulo: string;
  canal: string;
  formato: string;
  objetivo: string;
  mensaje: string;
  publico: string;
  fecha: string;
  prioridad: string;
  refs: string;
  drive: string;
}

export async function submitSolicitud(payload: SubmitPayload): Promise<{ ok: boolean }> {
  try {
    await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, secret: APPS_SCRIPT_SECRET }),
    });
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
