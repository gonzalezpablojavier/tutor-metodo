import {
  DISCURSOS,
  MATEMAS,
  identificar,
  esDiscurso,
  esVirus,
  type Discurso,
  type Virus,
} from './cuadro.js';
import type { Matema } from './fichas.js';

/** Inversión: agente y verdad cambian de lugar. Lo tapado pasa a estar a la vista. */
export function invertir(m: Matema): Matema {
  return { ...m, agente: m.verdad, verdad: m.agente };
}

/** Un cuarto de vuelta: cada ficha avanza un lugar (agente → otro → producción → verdad). */
export function girar(m: Matema): Matema {
  return { agente: m.verdad, otro: m.agente, produccion: m.otro, verdad: m.produccion };
}

/** Un cuarto de vuelta en sentido contrario. */
export function girarAtras(m: Matema): Matema {
  return { agente: m.otro, otro: m.produccion, produccion: m.verdad, verdad: m.agente };
}

/**
 * De un discurso a su virus vecino: el agente queda fijo y los otros tres rotan
 * (el otro baja a verdad, la producción sube a otro, la verdad pasa a producción).
 */
export function enfermar(m: Matema): Matema {
  return { agente: m.agente, verdad: m.otro, otro: m.produccion, produccion: m.verdad };
}

function comoVirus(m: Matema, origen: string): Virus {
  const e = identificar(m);
  if (e === undefined || !esVirus(e)) {
    throw new Error(`El cuadro es inconsistente: ${origen} no da un virus`);
  }
  return e;
}

function comoDiscurso(m: Matema, origen: string): Discurso {
  const e = identificar(m);
  if (e === undefined || !esDiscurso(e)) {
    throw new Error(`El cuadro es inconsistente: ${origen} no da un discurso`);
  }
  return e;
}

export function virusVecino(d: Discurso): Virus {
  return comoVirus(enfermar(MATEMAS[d]), `el vecino de ${d}`);
}

export function virusPorInversion(d: Discurso): Virus {
  return comoVirus(invertir(MATEMAS[d]), `la inversión de ${d}`);
}

/** El discurso base de un virus: el que comparte su agente. Es el único al que el virus se resuelve. */
export function discursoBase(v: Virus): Discurso {
  const d = DISCURSOS.find((candidato) => virusVecino(candidato) === v);
  if (!d) throw new Error(`El cuadro es inconsistente: ${v} no tiene discurso base`);
  return d;
}

export function discursoPorInversion(v: Virus): Discurso {
  return comoDiscurso(invertir(MATEMAS[v]), `la inversión de ${v}`);
}

export function discursoSiguiente(d: Discurso): Discurso {
  return comoDiscurso(girar(MATEMAS[d]), `el giro de ${d}`);
}

export function discursoAnterior(d: Discurso): Discurso {
  return comoDiscurso(girarAtras(MATEMAS[d]), `el giro atrás de ${d}`);
}
