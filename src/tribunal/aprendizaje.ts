import { LUGARES, identificar, validarMatema, type Estructura, type Lugar, type Matema } from '../marco/index.js';

export interface Comparacion {
  /** Qué estructura armó quien practica; null si sus fichas no forman un matema del cuadro. */
  readonly estructuraPropuesta: Estructura | null;
  readonly acertoEstructura: boolean;
  readonly aciertos: readonly Lugar[];
  readonly errores: readonly { lugar: Lugar; propuesta: string; era: string }[];
}

/**
 * Compara la lectura de quien practica con el veredicto, lugar por lugar.
 * La lectura se pide antes de abrir el juicio: adivinar primero y corregir después es lo que enseña.
 */
export function compararLectura(
  lectura: Readonly<Record<Lugar, string>>,
  veredicto: Matema,
): Comparacion {
  const validada = validarMatema(lectura);
  const estructuraPropuesta = validada.ok ? validada.estructura : null;
  const aciertos = LUGARES.filter((l) => lectura[l] === veredicto[l]);
  const errores = LUGARES.filter((l) => lectura[l] !== veredicto[l]).map((lugar) => ({
    lugar,
    propuesta: lectura[lugar],
    era: veredicto[lugar],
  }));
  return {
    estructuraPropuesta,
    acertoEstructura: estructuraPropuesta !== null && estructuraPropuesta === identificar(veredicto),
    aciertos,
    errores,
  };
}

export interface Progreso {
  readonly practicas: number;
  readonly estructurasAcertadas: number;
  readonly porLugar: Readonly<Record<Lugar, { aciertos: number; de: number }>>;
  /** El lugar con menos aciertos; null si no hay prácticas o no hay ningún error. */
  readonly lugarMasDebil: Lugar | null;
}

export function resumirProgreso(comparaciones: readonly Comparacion[]): Progreso {
  const porLugar = Object.fromEntries(
    LUGARES.map((lugar) => [
      lugar,
      {
        aciertos: comparaciones.filter((c) => c.aciertos.includes(lugar)).length,
        de: comparaciones.length,
      },
    ]),
  ) as Record<Lugar, { aciertos: number; de: number }>;

  const conErrores = LUGARES.filter((l) => porLugar[l].aciertos < porLugar[l].de);
  const lugarMasDebil =
    conErrores.sort((x, y) => porLugar[x].aciertos - porLugar[y].aciertos)[0] ?? null;

  return {
    practicas: comparaciones.length,
    estructurasAcertadas: comparaciones.filter((c) => c.acertoEstructura).length,
    porLugar,
    lugarMasDebil,
  };
}
