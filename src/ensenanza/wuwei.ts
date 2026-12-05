import type { Cadena } from '../marco/derivas.js';

export const FUERZAS = ['orientada', 'opuesta', 'pasiva', 'activa'] as const;
export type Fuerza = (typeof FUERZAS)[number];
export type Cuadrante = 'contingente' | 'necesario' | 'imposible' | 'posible';

export interface Respuesta {
  readonly tecnica: 'estímulo' | 'inversión' | 'semblanteo' | 'derivación';
  readonly cuadrante: Cuadrante;
  /** Cómo está la materia frente a la luz, en la novena ley. */
  readonly materia: string;
  readonly consigna: string;
}

/** Wu Wei: qué respuesta va frente a cada fuerza. Tal como figura en los apuntes. */
export const WU_WEI: Readonly<Record<Fuerza, Respuesta>> = {
  orientada: {
    tecnica: 'estímulo',
    cuadrante: 'contingente',
    materia: 'receptiva',
    consigna:
      'Esté orientada a mi resultado o a otro, estimulo. Si va a otro lado, muestro las ventajas de adonde quiero llegar. Ni me opongo ni me resigno.',
  },
  opuesta: {
    tecnica: 'inversión',
    cuadrante: 'necesario',
    materia: 'impermeable',
    consigna: 'Si sé que se va a oponer, propongo lo invertido a lo que quiero, pero más forzado.',
  },
  pasiva: {
    tecnica: 'semblanteo',
    cuadrante: 'imposible',
    materia: 'permeable',
    consigna: 'Ante la indiferencia, muestro más desinterés.',
  },
  activa: {
    tecnica: 'derivación',
    cuadrante: 'posible',
    materia: 'transparente',
    consigna: 'Hay interés, pero sin orientar. Derivo para orientarlo a favor de mi resultado.',
  },
};

/** Modalidad de cada posición de la cadena, según el primer documento del usuario. */
const CUADRANTE_DE_POSICION: Readonly<Record<keyof Cadena, Cuadrante>> = {
  discursoBase: 'imposible',
  virus: 'contingente',
  discursoDeriva: 'necesario',
  virusDeriva: 'posible',
};

/**
 * HIPÓTESIS, a validar por el usuario: cruza la modalidad de cada posición de la cadena
 * con el cuadrante de cada técnica de Wu Wei. Ninguno de los apuntes hace este cruce.
 */
export function hipotesisTecnicaPorPosicion(posicion: keyof Cadena): Respuesta {
  const cuadrante = CUADRANTE_DE_POSICION[posicion];
  const fuerza = FUERZAS.find((f) => WU_WEI[f].cuadrante === cuadrante);
  if (!fuerza) throw new Error(`Sin técnica para el cuadrante ${cuadrante}`);
  return WU_WEI[fuerza];
}
