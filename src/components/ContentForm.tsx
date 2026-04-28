'use client';

import { useState, useCallback, useRef } from 'react';
import Step1 from './steps/Step1';
import Step2 from './steps/Step2';
import Step3 from './steps/Step3';
import Step4 from './steps/Step4';
import SuccessScreen from './SuccessScreen';
import SendingOverlay from './SendingOverlay';
import Toast from './Toast';
import type { FormData, StepErrors, SubmittedData } from '@/lib/types';
import { submitSolicitud } from '@/app/actions/submit';

const TOTAL = 4;
const DIAS_MIN = 8;

const STEP_LABELS = ['Quién solicita', 'Tipo de contenido', 'El brief', 'Fecha y entrega'];

const INITIAL: FormData = {
  nombre: '', email: '', area: '',
  canal: '', canalOtro: '',
  formatos: [], formatoOtro: '',
  publico: '', publicoOtro: '',
  titulo: '', objetivo: '', mensaje: '',
  needsMeeting: false,
  fecha: '', prioridad: 'baja',
  refs: '', driveLinks: [], driveInput: '',
};

function StepTabs({ current, total }: { current: number; total: number }) {
  return (
    <div className="step-tabs">
      {STEP_LABELS.map((label, i) => {
        const state = i < current ? 'done' : i === current ? 'active' : '';
        return (
          <div key={i} className={`step-tab${state ? ` ${state}` : ''}`}>
            <div className="tab-num">{state === 'done' ? '✓' : i + 1}</div>
            <div className="tab-label">{label}</div>
          </div>
        );
      })}
    </div>
  );
}

export default function ContentForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<StepErrors>({});
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState<SubmittedData | null>(null);
  const [toast, setToast] = useState({ msg: '', show: false });
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const update = useCallback((field: keyof FormData, value: FormData[keyof FormData]) => {
    setData(d => ({ ...d, [field]: value }));
    setErrors(e => ({ ...e, [field]: false }));
  }, []);

  const toggleFormato = useCallback((val: string) => {
    setData(d => ({
      ...d,
      formatos: d.formatos.includes(val)
        ? d.formatos.filter(f => f !== val)
        : [...d.formatos, val],
    }));
    setErrors(e => ({ ...e, formatos: false }));
  }, []);

  const showToast = useCallback((msg: string) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, show: true });
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 3000);
  }, []);

  const validate = (): boolean => {
    const errs: StepErrors = {};
    if (step === 0) {
      if (!data.nombre.trim()) errs.nombre = true;
      if (!data.email.trim()) errs.email = true;
      if (!data.area) errs.area = true;
    }
    if (step === 1) {
      if (!data.canal) errs.canal = true;
      if (!data.formatos.length) errs.formatos = true;
      if (!data.publico) errs.publico = true;
    }
    if (step === 2) {
      if (!data.titulo.trim()) errs.titulo = true;
      if (!data.objetivo.trim()) errs.objetivo = true;
      if (!data.mensaje.trim()) errs.mensaje = true;
    }
    if (step === 3) {
      if (!data.fecha) errs.fecha = true;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;
    if (step === TOTAL - 1) { submitForm(); return; }
    setStep(s => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => setStep(s => Math.max(0, s - 1));

  const submitForm = async () => {
    const allDriveLinks = [...(data.driveLinks as string[])];
    if (data.driveInput.trim().startsWith('http')) allDriveLinks.push(data.driveInput.trim());

    const canal = data.canal === 'Otro'
      ? (data.canalOtro ? `Otro: ${data.canalOtro}` : 'Otro')
      : data.canal;

    const fmtList = (data.formatos as string[]).map(f =>
      f === 'Otro' ? (data.formatoOtro ? `Otro: ${data.formatoOtro}` : 'Otro') : f
    );

    const publico = data.publico === 'Otro'
      ? (data.publicoOtro ? `Otro: ${data.publicoOtro}` : 'Otro')
      : data.publico;

    const dias = Math.ceil((new Date(data.fecha).getTime() - Date.now()) / 86400000);
    const cumple = dias >= DIAS_MIN;
    const id = `REQ-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 900 + 100)}`;

    const payload = {
      nombre:    data.nombre,
      email:     `${data.email}@jelou.ai`,
      area:      data.area,
      titulo:    data.titulo,
      canal,
      formato:   fmtList.join(', ') || 'Sin especificar',
      objetivo:  data.objetivo,
      mensaje:   data.mensaje,
      publico,
      fecha:     data.fecha,
      prioridad: data.prioridad,
      refs:      data.refs || 'Ninguna',
      drive:     allDriveLinks.length ? allDriveLinks.join('\n') : 'Ninguno',
    };

    setSending(true);
    const result = await submitSolicitud(payload);
    if (!result.ok) {
      showToast('Error al enviar. Intenta de nuevo o contacta a soporte.');
    }
    setSending(false);

    const submitted: SubmittedData = {
      ...payload,
      id,
      dias,
      cumple,
      fecha_envio: new Date().toISOString(),
    };

    try {
      const list = JSON.parse(localStorage.getItem('contenthub_solicitudes') ?? '[]');
      list.unshift(submitted);
      localStorage.setItem('contenthub_solicitudes', JSON.stringify(list.slice(0, 50)));
    } catch {}

    setSuccess(submitted);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setData(INITIAL);
    setErrors({});
    setStep(0);
    setSuccess(null);
  };

  const stepProps = { data, errors, update, toggleFormato };

  if (success) {
    return (
      <>
        <div className="form-hero" style={{ paddingBottom: 0 }}>
          <div style={{ height: 48 }} />
          <StepTabs current={TOTAL} total={TOTAL} />
        </div>
        <SuccessScreen data={success} onReset={resetForm} />
        <Toast msg={toast.msg} show={toast.show} />
      </>
    );
  }

  return (
    <>
      <div className="form-hero">
        <div className="hero-eyebrow">Jelou Marketing</div>
        <h1 className="hero-title">Solicita tu <strong>contenido</strong></h1>
        <p className="hero-sub">Completa el formulario y el equipo de marketing gestiona tu solicitud.</p>
        <StepTabs current={step} total={TOTAL} />
      </div>

      <div className="form-wrap">
        <div className="form-card">
          {step === 0 && <Step1 {...stepProps} />}
          {step === 1 && <Step2 {...stepProps} />}
          {step === 2 && <Step3 {...stepProps} />}
          {step === 3 && <Step4 {...stepProps} showToast={showToast} />}

          <div className="form-footer">
            {step > 0 ? (
              <button className="btn-back" onClick={handleBack}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
                Atrás
              </button>
            ) : (
              <span />
            )}
            <span className="step-info">Paso {step + 1} de {TOTAL}</span>
            <button className="btn-next" onClick={handleNext}>
              {step === TOTAL - 1 ? 'Enviar solicitud' : 'Continuar'}
              {step === TOTAL - 1 ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      <SendingOverlay show={sending} />
      <Toast msg={toast.msg} show={toast.show} />
    </>
  );
}
