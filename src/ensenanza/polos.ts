import type { Lugar } from '../marco/fichas.js';

/**
 * Los cuatro polos del universo, según los apuntes del usuario de la enseñanza de
 * José Luis Parise. Cada polo coincide con un casillero del discurso: lo dice la tabla
 * de categorías de la falta de los apuntes, no es lectura agregada.
 */
export interface Polo {
  readonly nombre: 'Resultado' | 'Adonde' | 'Por donde' | 'Desde donde';
  readonly pregunta: string;
  /** Términos del mercader: plan, estrategia, táctica. */
  readonly mercader: string;
  readonly poloPsiquico: 'Ley' | 'Objeto' | 'Ser' | 'Sujeto';
  readonly categoria: 'Deseo' | 'Demanda' | 'Necesidad' | 'Sujeto';
  /** Nombre del polo en la tabla de categorías de la falta. */
  readonly enLaFalta: 'Operación' | 'Acción' | 'Objeto' | 'Apariencia';
  /** Interdeterminación de los planos. Los apuntes no le asignan plano al Resultado. */
  readonly plano: 'psíquico' | 'energético' | 'físico' | null;
}

export const POLOS: Readonly<Record<Lugar, Polo>> = {
  produccion: {
    nombre: 'Resultado',
    pregunta: '¿Qué resultado quiero?',
    mercader: 'Plan, el Método',
    poloPsiquico: 'Ley',
    categoria: 'Deseo',
    enLaFalta: 'Operación',
    plano: null,
  },
  agente: {
    nombre: 'Adonde',
    pregunta: '¿Qué? ¿Adónde me estoy dirigiendo en realidad?',
    mercader: 'Estrategia',
    poloPsiquico: 'Objeto',
    categoria: 'Demanda',
    enLaFalta: 'Objeto',
    plano: 'físico',
  },
  otro: {
    nombre: 'Por donde',
    pregunta: '¿Cómo? ¿Por dónde avanzo?',
    mercader: 'Táctica',
    poloPsiquico: 'Ser',
    categoria: 'Necesidad',
    enLaFalta: 'Apariencia',
    plano: 'energético',
  },
  verdad: {
    nombre: 'Desde donde',
    pregunta: '¿Desde dónde arranco: desde lo propio o indiferenciado en lo del Otro?',
    mercader: 'Desde donde',
    poloPsiquico: 'Sujeto',
    categoria: 'Sujeto',
    enLaFalta: 'Acción',
    plano: 'psíquico',
  },
};

export const FALTAS = ['privacion', 'frustracion', 'castracion'] as const;
export type Falta = (typeof FALTAS)[number];
export type Registro = 'real' | 'simbólico' | 'imaginario';

/**
 * El registro de cada polo cambia según la categoría de la falta. El Resultado es la
 * operación misma, por eso no lleva registro.
 */
export const REGISTROS_POR_FALTA: Readonly<Record<Falta, Readonly<Record<Exclude<Lugar, 'produccion'>, Registro>>>> = {
  privacion: { verdad: 'real', agente: 'simbólico', otro: 'imaginario' },
  frustracion: { verdad: 'imaginario', agente: 'real', otro: 'simbólico' },
  castracion: { verdad: 'simbólico', agente: 'imaginario', otro: 'real' },
};
