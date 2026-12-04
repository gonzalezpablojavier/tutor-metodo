import {
  DISCURSOS,
  MATEMAS,
  identificar,
  esDiscurso,
  esVirus,
  type Discurso,
  type Virus,
} from './cuadro.js';
import { FICHAS, LUGARES, type Matema } from './fichas.js';

/** Un cuarto de vuelta: cada ficha avanza un casillero (agente → otro → producción → verdad). */
export function girar(m: Matema): Matema {
  return { agente: m.verdad, otro: m.agente, produccion: m.otro, verdad: m.produccion };
}

/** Un cuarto de vuelta en sentido contrario. */
export function girarAtras(m: Matema): Matema {
  return { agente: m.otro, otro: m.produccion, produccion: m.verdad, verdad: m.agente };
}

/**
 * Pasaje de discurso a virus: el agente queda fijo, porque se mantiene el Adonde del Otro,
 * y las otras tres fichas giran (lo que estaba en el otro cae a la verdad).
 */
export function enfermar(m: Matema): Matema {
  return { agente: m.agente, verdad: m.otro, otro: m.produccion, produccion: m.verdad };
}

/**
 * Primera deriva (intrapersonal): agente y verdad se intercambian; otro y producción quedan.
 * Es adonde cae un virus que no se resolvió. No es una versión sana.
 */
export function derivar(m: Matema): Matema {
  return { ...m, agente: m.verdad, verdad: m.agente };
}

/** Segunda deriva (interpersonal): del discurso deriva al segundo virus. */
export function derivarDeNuevo(m: Matema): Matema {
  return { agente: m.otro, verdad: m.produccion, otro: m.verdad, produccion: m.agente };
}

/**
 * En un discurso el orden de las fichas es siempre el mismo (a, $, S1, S2, en ronda).
 * En un virus ese orden está alterado.
 */
export function conservaElOrden(m: Matema): boolean {
  const ronda = [m.agente, m.otro, m.produccion, m.verdad];
  const orden = ['S1', 'S2', 'a', '$'] satisfies (typeof FICHAS)[number][];
  const inicio = orden.indexOf(ronda[0] as (typeof orden)[number]);
  return LUGARES.every((_, i) => ronda[i] === orden[(inicio + i) % orden.length]);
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

/** El virus en que se transforma un discurso. */
export function virusDe(d: Discurso): Virus {
  return comoVirus(enfermar(MATEMAS[d]), `el virus de ${d}`);
}

/** El discurso base de un virus: el que comparte su agente. Es el único al que el virus se resuelve. */
export function discursoBase(v: Virus): Discurso {
  const d = DISCURSOS.find((candidato) => virusDe(candidato) === v);
  if (!d) throw new Error(`El cuadro es inconsistente: ${v} no tiene discurso base`);
  return d;
}

/** Adonde va un virus que no se resolvió. */
export function discursoDeriva(v: Virus): Discurso {
  return comoDiscurso(derivar(MATEMAS[v]), `la deriva de ${v}`);
}

/** El segundo virus que abre un virus no resuelto. */
export function virusDeriva(v: Virus): Virus {
  return comoVirus(derivarDeNuevo(MATEMAS[discursoDeriva(v)]), `la segunda deriva de ${v}`);
}

export function discursoSiguiente(d: Discurso): Discurso {
  return comoDiscurso(girar(MATEMAS[d]), `el giro de ${d}`);
}

export function discursoAnterior(d: Discurso): Discurso {
  return comoDiscurso(girarAtras(MATEMAS[d]), `el giro atrás de ${d}`);
}
