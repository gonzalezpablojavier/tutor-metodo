import {
  LUGARES,
  esVirus,
  rutasAlAnalitico,
  validarMatema,
  virusPorDemanda,
  type Demanda,
  type Estructura,
  type Lugar,
  type Matema,
  type RutasAlAnalitico,
} from '../marco/index.js';

/** Lo que un jurado o el juez dicen de un lugar del matema. */
export interface LugarAnalizado {
  readonly ficha: string;
  readonly enEscena: string;
  readonly porQue: string;
}

/** La forma común del voto de un jurado y del fallo del juez. */
export interface Analisis {
  readonly lugares: Readonly<Record<Lugar, LugarAnalizado>>;
  /** Dirección y polaridad si se sostiene un virus; null si se sostiene un discurso. */
  readonly demanda: Demanda | null;
}

export type CodigoRechazo =
  | 'matema_invalido'
  | 'falta_demanda'
  | 'demanda_no_coincide'
  | 'demanda_en_discurso'
  | 'apela_a_intencion';

export interface Rechazo {
  readonly codigo: CodigoRechazo;
  readonly detalle: string;
}

export type AnalisisValidado =
  | {
      readonly ok: true;
      readonly estructura: Estructura;
      readonly tipo: 'virus' | 'discurso';
      readonly matema: Matema;
      readonly rutas: RutasAlAnalitico;
    }
  | { readonly ok: false; readonly rechazos: readonly Rechazo[] };

/**
 * Heurística: frases que fundan el análisis en lo que alguien sabía, quería o planeaba.
 * Se juzga la estructura, no la intención. Puede dar falsos positivos: el costo es un reintento.
 */
const INTENCION =
  /(?<!\p{L})(a prop[oó]sito|adrede|deliberad\p{L}*|intencional\p{L}*|(?:con|de) mala fe|manipul\p{L}*|sab(?:e|[ií]a) que|qu(?:iere|er[ií]a) que|lo hace para|excusa\p{L}*)(?!\p{L})/iu;

export function apelaAIntencion(texto: string): string | undefined {
  return INTENCION.exec(texto)?.[0];
}

export function validarAnalisis(a: Analisis): AnalisisValidado {
  const rechazos: Rechazo[] = [];

  for (const lugar of LUGARES) {
    const frase = apelaAIntencion(`${a.lugares[lugar].enEscena} ${a.lugares[lugar].porQue}`);
    if (frase) {
      rechazos.push({
        codigo: 'apela_a_intencion',
        detalle: `En ${lugar}: "${frase}". Se juzga la estructura, no la intención`,
      });
    }
  }

  const fichas = Object.fromEntries(LUGARES.map((l) => [l, a.lugares[l].ficha])) as Record<
    Lugar,
    string
  >;
  const matema = validarMatema(fichas);
  if (!matema.ok) {
    rechazos.push({ codigo: 'matema_invalido', detalle: matema.detalle });
    return { ok: false, rechazos };
  }

  const { estructura } = matema;
  if (esVirus(estructura)) {
    if (a.demanda === null) {
      rechazos.push({
        codigo: 'falta_demanda',
        detalle: `${estructura} es un virus: hay que declarar dirección y polaridad`,
      });
    } else if (virusPorDemanda(a.demanda) !== estructura) {
      rechazos.push({
        codigo: 'demanda_no_coincide',
        detalle: `Las fichas dan ${estructura}, pero la demanda declarada da ${virusPorDemanda(a.demanda)}`,
      });
    }
  } else if (a.demanda !== null) {
    rechazos.push({
      codigo: 'demanda_en_discurso',
      detalle: `${estructura} es un discurso: no lleva dirección ni polaridad`,
    });
  }

  if (rechazos.length > 0) return { ok: false, rechazos };
  return {
    ok: true,
    estructura,
    tipo: esVirus(estructura) ? 'virus' : 'discurso',
    matema: matema.matema,
    rutas: rutasAlAnalitico(estructura),
  };
}
