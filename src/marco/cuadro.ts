import { leerMatema, mismoMatema, type Matema } from './fichas.js';

/** En orden de giro: cada uno es un cuarto de vuelta del anterior. */
export const DISCURSOS = ['amo', 'histerico', 'iniciado', 'universitario'] as const;
export type Discurso = (typeof DISCURSOS)[number];

export const VIRUS = ['cinico', 'canalla', 'estafatonto', 'newAge'] as const;
export type Virus = (typeof VIRUS)[number];

export type Estructura = Discurso | Virus;
export const ESTRUCTURAS: readonly Estructura[] = [...DISCURSOS, ...VIRUS];

/** El cuadro: los ocho matemas válidos. Es la única fuente de verdad. */
export const MATEMAS: Readonly<Record<Estructura, Matema>> = {
  amo: leerMatema('S1/$ → S2/a'),
  histerico: leerMatema('$/a → S1/S2'),
  iniciado: leerMatema('a/S2 → $/S1'),
  universitario: leerMatema('S2/S1 → a/$'),
  cinico: leerMatema('S1/S2 → a/$'),
  canalla: leerMatema('$/S1 → S2/a'),
  estafatonto: leerMatema('a/$ → S1/S2'),
  newAge: leerMatema('S2/a → $/S1'),
};

export function esVirus(e: Estructura): e is Virus {
  return (VIRUS as readonly string[]).includes(e);
}

export function esDiscurso(e: Estructura): e is Discurso {
  return (DISCURSOS as readonly string[]).includes(e);
}

/** Devuelve qué estructura del cuadro es ese matema, si es alguna. */
export function identificar(m: Matema): Estructura | undefined {
  return ESTRUCTURAS.find((e) => mismoMatema(MATEMAS[e], m));
}

/** Hacia dónde va el objeto de la demanda. */
export type Direccion = 'A_a_B' | 'B_a_A';
/** NO_SI: prohíbo lo que ocurre. SI_NO: exijo lo que no ocurre. */
export type Polaridad = 'NO_SI' | 'SI_NO';

export interface Demanda {
  readonly direccion: Direccion;
  readonly polaridad: Polaridad;
}

/** El 2×2 de la demanda: cada virus ocupa una celda. */
export const DEMANDAS: Readonly<Record<Virus, Demanda>> = {
  cinico: { direccion: 'A_a_B', polaridad: 'NO_SI' },
  estafatonto: { direccion: 'A_a_B', polaridad: 'SI_NO' },
  canalla: { direccion: 'B_a_A', polaridad: 'NO_SI' },
  newAge: { direccion: 'B_a_A', polaridad: 'SI_NO' },
};

/** El virus lo deriva el código desde la demanda; ningún agente lo elige a mano. */
export function virusPorDemanda({ direccion, polaridad }: Demanda): Virus {
  const virus = VIRUS.find(
    (v) => DEMANDAS[v].direccion === direccion && DEMANDAS[v].polaridad === polaridad,
  );
  if (!virus) {
    throw new Error(`Demanda fuera del 2×2: ${direccion} / ${polaridad}`);
  }
  return virus;
}
