export type Prioridad = 'baja' | 'media' | 'alta';

export interface FormData {
  nombre: string;
  email: string;
  area: string;
  canal: string;
  canalOtro: string;
  formatos: string[];
  formatoOtro: string;
  publico: string;
  publicoOtro: string;
  titulo: string;
  objetivo: string;
  mensaje: string;
  needsMeeting: boolean;
  fecha: string;
  prioridad: Prioridad;
  refs: string;
  driveLinks: string[];
  driveInput: string;
}

export interface SubmittedData {
  id: string;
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
  prioridad: Prioridad;
  refs: string;
  drive: string;
  dias: number;
  cumple: boolean;
  fecha_envio: string;
}

export type StepErrors = Record<string, boolean>;

export interface StepProps {
  data: FormData;
  errors: StepErrors;
  update: (field: keyof FormData, value: FormData[keyof FormData]) => void;
  toggleFormato: (val: string) => void;
}
