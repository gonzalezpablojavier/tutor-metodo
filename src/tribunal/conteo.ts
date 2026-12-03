import {
  FICHAS,
  LUGARES,
  esFicha,
  type Estructura,
  type Ficha,
  type Lugar,
  type Matema,
} from '../marco/index.js';

export interface Voto {
  readonly jurado: string;
  readonly estructura: Estructura;
  readonly matema: Matema;
}

export interface Conteo {
  readonly votosValidos: number;
  readonly porEstructura: Readonly<Partial<Record<Estructura, number>>>;
  /** La estructura con al menos dos votos, si la hay. */
  readonly mayoria: Estructura | null;
  /** Por lugar: la ficha más votada y cuántos jurados coinciden en ella. */
  readonly porLugar: Readonly<Record<Lugar, { ficha: Ficha | null; coinciden: number }>>;
}

const MINIMO_PARA_MAYORIA = 2;

export function contarVotos(votos: readonly Voto[]): Conteo {
  const porEstructura: Partial<Record<Estructura, number>> = {};
  for (const { estructura } of votos) {
    porEstructura[estructura] = (porEstructura[estructura] ?? 0) + 1;
  }
  const mayoria =
    (Object.keys(porEstructura) as Estructura[]).find(
      (e) => (porEstructura[e] ?? 0) >= MINIMO_PARA_MAYORIA,
    ) ?? null;

  const porLugar = Object.fromEntries(
    LUGARES.map((lugar) => {
      let mejor: { ficha: Ficha | null; coinciden: number } = { ficha: null, coinciden: 0 };
      for (const ficha of FICHAS) {
        const coinciden = votos.filter((v) => v.matema[lugar] === ficha).length;
        if (coinciden > mejor.coinciden) mejor = { ficha, coinciden };
      }
      // Un solo voto por ficha, habiendo varios votos, no es coincidencia.
      if (votos.length > 1 && mejor.coinciden < MINIMO_PARA_MAYORIA) {
        mejor = { ficha: null, coinciden: 0 };
      }
      return [lugar, mejor];
    }),
  ) as Conteo['porLugar'];

  return { votosValidos: votos.length, porEstructura, mayoria, porLugar };
}

/** La respuesta de un jurado al fallo del juez cuando va contra la mayoría. */
export interface Revision {
  readonly jurado: string;
  readonly acepta: boolean;
  readonly lugar?: string;
  readonly fichaPropuesta?: string;
  readonly razon?: string;
}

/** Refutar es señalar un lugar, proponer otra ficha y dar una razón. Lo demás se descarta. */
export function esRefutacionValida(r: Revision, fallo: Matema): boolean {
  if (r.acepta) return false;
  if (r.lugar === undefined || !(LUGARES as readonly string[]).includes(r.lugar)) return false;
  if (r.fichaPropuesta === undefined || !esFicha(r.fichaPropuesta)) return false;
  if (r.fichaPropuesta === fallo[r.lugar as Lugar]) return false;
  return (r.razon ?? '').trim().length > 0;
}

export type Final =
  | 'coincidencia'
  | 'define_juez'
  | 'requiere_revision'
  | 'fallo_sostenido'
  | 'fallo_revocado';

export interface Resolucion {
  readonly final: Final;
  /** null mientras falte la revisión. */
  readonly estructura: Estructura | null;
  readonly refutacionesValidas: number;
}

const REFUTACIONES_PARA_REVOCAR = 2;

export function resolver(
  conteo: Conteo,
  fallo: { estructura: Estructura; matema: Matema },
  revisiones?: readonly Revision[],
): Resolucion {
  if (conteo.mayoria === null) {
    return { final: 'define_juez', estructura: fallo.estructura, refutacionesValidas: 0 };
  }
  if (conteo.mayoria === fallo.estructura) {
    return { final: 'coincidencia', estructura: fallo.estructura, refutacionesValidas: 0 };
  }
  if (revisiones === undefined) {
    return { final: 'requiere_revision', estructura: null, refutacionesValidas: 0 };
  }
  const refutacionesValidas = revisiones.filter((r) => esRefutacionValida(r, fallo.matema)).length;
  return refutacionesValidas >= REFUTACIONES_PARA_REVOCAR
    ? { final: 'fallo_revocado', estructura: conteo.mayoria, refutacionesValidas }
    : { final: 'fallo_sostenido', estructura: fallo.estructura, refutacionesValidas };
}
