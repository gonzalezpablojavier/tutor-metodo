import type { Virus } from '../marco/cuadro.js';

export const PARADIGMAS = ['ciencia', 'politica', 'economia', 'religion'] as const;
export type Paradigma = (typeof PARADIGMAS)[number];

/** Los cuatro verbos que hacen de muro entre uno y la luz, según las 11 Leyes de la Luz. */
export const VERBO_DEL_PARADIGMA: Readonly<Record<Paradigma, string>> = {
  ciencia: 'no sé',
  politica: 'no puedo',
  economia: 'no tengo',
  religion: 'no debo',
};

/** Paradigma de cada virus, según la tabla del primer documento del usuario. */
export const PARADIGMA_DEL_VIRUS: Readonly<Record<Virus, Paradigma>> = {
  cinico: 'religion',
  estafatonto: 'politica',
  canalla: 'economia',
  newAge: 'ciencia',
};

/**
 * HIPÓTESIS, a validar por el usuario: el verbo que marcaría a cada virus. Sale de cruzar
 * las dos tablas de arriba; ningún apunte lo afirma.
 */
export function hipotesisVerboDelVirus(virus: Virus): string {
  return VERBO_DEL_PARADIGMA[PARADIGMA_DEL_VIRUS[virus]];
}
