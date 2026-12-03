import { identificar, type Estructura } from './cuadro.js';
import { FICHAS, LUGARES, esFicha, type Ficha, type Lugar, type Matema } from './fichas.js';

export type MotivoRechazo = 'ficha_desconocida' | 'ficha_repetida' | 'fuera_del_cuadro';

export type ResultadoValidacion =
  | { readonly ok: true; readonly estructura: Estructura; readonly matema: Matema }
  | { readonly ok: false; readonly motivo: MotivoRechazo; readonly detalle: string };

/**
 * Valida lo que devuelve un agente antes de aceptarlo como voto o veredicto:
 * las cuatro fichas una vez cada una, y la combinación tiene que estar en el cuadro.
 */
export function validarMatema(lugares: Readonly<Record<Lugar, string>>): ResultadoValidacion {
  for (const lugar of LUGARES) {
    const ficha = lugares[lugar];
    if (!esFicha(ficha)) {
      return {
        ok: false,
        motivo: 'ficha_desconocida',
        detalle: `"${ficha}" en ${lugar} no es una ficha (${FICHAS.join(', ')})`,
      };
    }
  }
  const matema = lugares as Matema;

  const usadas = new Set<Ficha>(LUGARES.map((lugar) => matema[lugar]));
  if (usadas.size !== FICHAS.length) {
    return {
      ok: false,
      motivo: 'ficha_repetida',
      detalle: 'Cada ficha tiene que aparecer una sola vez',
    };
  }

  const estructura = identificar(matema);
  if (estructura === undefined) {
    return {
      ok: false,
      motivo: 'fuera_del_cuadro',
      detalle: 'La combinación no es ninguno de los ocho matemas del cuadro',
    };
  }
  return { ok: true, estructura, matema };
}
