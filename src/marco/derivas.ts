import type { Discurso, Estructura, Virus } from './cuadro.js';
import type { Lugar } from './fichas.js';
import { discursoBase, discursoDeriva, virusDeriva } from './operaciones.js';

/**
 * Qué es cada casillero, según el material de referencia.
 * Ojo con `registro`: es el del primer documento. Los apuntes de categorías de la falta
 * muestran que cambia según la falta: ver REGISTROS_POR_FALTA en ensenanza/polos.ts.
 */
export const CASILLEROS: Readonly<
  Record<Lugar, { coordenada: string; registro: string | null; fila: 'manifiesto' | 'oculto' }>
> = {
  agente: { coordenada: 'Adonde', registro: 'real', fila: 'manifiesto' },
  otro: { coordenada: 'Por donde', registro: 'imaginario', fila: 'manifiesto' },
  verdad: { coordenada: 'Desde donde', registro: 'simbólico', fila: 'oculto' },
  produccion: { coordenada: 'Resultado', registro: null, fila: 'oculto' },
};

/**
 * Las cuatro posiciones por las que pasa una situación que no se resuelve.
 * Resolver es volver de la segunda a la primera.
 */
export interface Cadena {
  /** Fdd, lo imposible: el discurso base establece la falta. Es la solución. */
  readonly discursoBase: Discurso;
  /** adO, lo contingente: el virus. */
  readonly virus: Virus;
  /** pdO, lo necesario: deriva intrapersonal. Agente y verdad intercambiados. */
  readonly discursoDeriva: Discurso;
  /** Ro, lo posible: deriva interpersonal. Comparte la verdad con el discurso base. */
  readonly virusDeriva: Virus;
}

export function cadenaDe(virus: Virus): Cadena {
  return {
    discursoBase: discursoBase(virus),
    virus,
    discursoDeriva: discursoDeriva(virus),
    virusDeriva: virusDeriva(virus),
  };
}

/**
 * El circuito que se recorre siguiendo derivas sin resolver: virus, discurso deriva,
 * segundo virus, su discurso deriva, y de vuelta al primero. Nunca pasa por el discurso
 * base de ninguno de los dos virus.
 */
export function circuitoDe(virus: Virus): readonly Estructura[] {
  const segundo = virusDeriva(virus);
  return [virus, discursoDeriva(virus), segundo, discursoDeriva(segundo)];
}

export interface Aterrizaje {
  readonly tipo: 'base' | 'deriva' | 'otro';
  readonly resuelto: boolean;
  /** Si se cayó en la deriva, el virus que eso abre. */
  readonly abre: Virus | null;
}

/** Dado un virus y el discurso al que se llevó la situación, dice si se resolvió o derivó. */
export function aterrizaje(virus: Virus, discurso: Discurso): Aterrizaje {
  const cadena = cadenaDe(virus);
  if (discurso === cadena.discursoBase) return { tipo: 'base', resuelto: true, abre: null };
  if (discurso === cadena.discursoDeriva) {
    return { tipo: 'deriva', resuelto: false, abre: cadena.virusDeriva };
  }
  return { tipo: 'otro', resuelto: false, abre: null };
}
