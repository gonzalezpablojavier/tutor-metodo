/** Las cuatro fichas que circulan por los lugares de un matema. */
export const FICHAS = ['S1', 'S2', 'a', '$'] as const;
export type Ficha = (typeof FICHAS)[number];

/**
 * Los cuatro lugares, en el orden en que gira un discurso
 * (agente → otro → producción → verdad → agente).
 *
 *   AGENTE      OTRO
 *   ------  →  --------
 *   VERDAD     PRODUCCIÓN
 */
export const LUGARES = ['agente', 'otro', 'produccion', 'verdad'] as const;
export type Lugar = (typeof LUGARES)[number];

export type Matema = Readonly<Record<Lugar, Ficha>>;

const NOTACION = /^\s*([^\s/]+)\s*\/\s*([^\s/]+)\s*(?:→|->)\s*([^\s/]+)\s*\/\s*([^\s/]+)\s*$/;

export function esFicha(valor: string): valor is Ficha {
  return (FICHAS as readonly string[]).includes(valor);
}

/** Lee la notación `agente/verdad → otro/producción`, p. ej. `S1/$ → S2/a`. */
export function leerMatema(notacion: string): Matema {
  const partes = NOTACION.exec(notacion);
  if (!partes) {
    throw new Error(`Notación de matema inválida: "${notacion}"`);
  }
  const [agente, verdad, otro, produccion] = partes.slice(1, 5);
  for (const ficha of [agente, verdad, otro, produccion]) {
    if (ficha === undefined || !esFicha(ficha)) {
      throw new Error(`Ficha desconocida "${ficha}" en "${notacion}"`);
    }
  }
  return { agente, verdad, otro, produccion } as Matema;
}

export function escribirMatema(m: Matema): string {
  return `${m.agente}/${m.verdad} → ${m.otro}/${m.produccion}`;
}

export function mismoMatema(a: Matema, b: Matema): boolean {
  return LUGARES.every((lugar) => a[lugar] === b[lugar]);
}
