import { esVirus, type Discurso, type Estructura } from './cuadro.js';
import {
  discursoAnterior,
  discursoBase,
  discursoSiguiente,
} from './operaciones.js';

/** Toda resolución apunta al discurso analítico. */
export const DESTINO: Discurso = 'iniciado';

export type Movimiento = 'base' | 'giro' | 'giroAtras';

export interface Paso {
  readonly movimiento: Movimiento;
  readonly desde: Estructura;
  readonly hasta: Discurso;
}

export interface Ruta {
  readonly pasos: readonly Paso[];
  /** Girar hacia atrás se permite, pero exige fundamentarlo en la escena. */
  readonly usaGiroAtras: boolean;
}

export interface RutasAlAnalitico {
  /** Primer nivel de la salida: el discurso base del virus. null si el origen ya es un discurso. */
  readonly discursoBase: Discurso | null;
  /** La ruta más corta. Ante empate, gana la que no gira hacia atrás. */
  readonly corta: Ruta;
  /** Solo si la corta gira hacia atrás: la ruta sin ese giro, más larga. */
  readonly alternativaAdelante?: Ruta;
}

function movimientosDesde(e: Estructura, permitirGiroAtras: boolean): Paso[] {
  if (esVirus(e)) {
    // Regla: un virus se resuelve yendo a su discurso base, no a cualquiera.
    return [{ movimiento: 'base', desde: e, hasta: discursoBase(e) }];
  }
  const pasos: Paso[] = [{ movimiento: 'giro', desde: e, hasta: discursoSiguiente(e) }];
  if (permitirGiroAtras) {
    pasos.push({ movimiento: 'giroAtras', desde: e, hasta: discursoAnterior(e) });
  }
  return pasos;
}

/** Búsqueda en anchura: el grafo tiene ocho nodos, así que siempre termina. */
function rutaMasCorta(origen: Estructura, permitirGiroAtras: boolean): Ruta {
  const visitadas = new Set<Estructura>([origen]);
  let frontera: { en: Estructura; pasos: Paso[] }[] = [{ en: origen, pasos: [] }];

  while (frontera.length > 0) {
    const siguiente: typeof frontera = [];
    for (const { en, pasos } of frontera) {
      if (en === DESTINO) {
        return { pasos, usaGiroAtras: pasos.some((p) => p.movimiento === 'giroAtras') };
      }
      for (const paso of movimientosDesde(en, permitirGiroAtras)) {
        if (visitadas.has(paso.hasta)) continue;
        visitadas.add(paso.hasta);
        siguiente.push({ en: paso.hasta, pasos: [...pasos, paso] });
      }
    }
    frontera = siguiente;
  }
  throw new Error(`No hay ruta de ${origen} a ${DESTINO}: el cuadro es inconsistente`);
}

export function rutasAlAnalitico(origen: Estructura): RutasAlAnalitico {
  const adelante = rutaMasCorta(origen, false);
  const libre = rutaMasCorta(origen, true);

  const base = esVirus(origen) ? discursoBase(origen) : null;

  if (libre.pasos.length < adelante.pasos.length) {
    return { discursoBase: base, corta: libre, alternativaAdelante: adelante };
  }
  return { discursoBase: base, corta: adelante };
}
