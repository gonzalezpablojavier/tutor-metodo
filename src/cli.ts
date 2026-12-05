import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import {
  DISCURSOS,
  ESTRUCTURAS,
  MATEMAS,
  VIRUS,
  aterrizaje,
  cadenaDe,
  circuitoDe,
  esVirus,
  rutasAlAnalitico,
  type Discurso,
  type Estructura,
  type Lugar,
  type Virus,
} from './marco/index.js';
import {
  compararLectura,
  contarVotos,
  resolver,
  resumirProgreso,
  validarAnalisis,
  type Analisis,
  type Comparacion,
  type Revision,
  type Voto,
} from './tribunal/index.js';
import {
  DAR_RESPUESTA,
  FUERZAS,
  PASOS,
  POLOS,
  PREMISAS_ETICAS,
  REGISTROS_POR_FALTA,
  WU_WEI,
  hipotesisTecnicaPorPosicion,
  hipotesisVerboDelVirus,
  paso,
  type Fuerza,
} from './ensenanza/index.js';

interface EntradaResolver {
  votos: { jurado: string; analisis: Analisis }[];
  fallo: Analisis;
  revisiones?: Revision[];
  /** Fichas que propuso quien practica, antes de ver el juicio. */
  lecturaPropia?: Record<Lugar, string>;
}

const USO = `Uso:
  marco.mjs validar   < analisis.json   Valida un voto o un fallo y deriva su estructura y su ruta
  marco.mjs resolver  < juicio.json     Cuenta votos, compara con el fallo y resuelve
  marco.mjs ruta <estructura>           Discurso base, cadena de derivas y ruta al analítico
  marco.mjs aterrizaje <virus> <discurso>   Dice si llevar ese virus a ese discurso lo resuelve o lo deriva
  marco.mjs comparar  < lecturas.json   Compara la lectura propia con la segunda lectura, lugar por lugar
  marco.mjs registrar [archivo] < practica.json   Guarda una práctica en el registro
  marco.mjs progreso  [archivo]         Aciertos por lugar a lo largo de las prácticas
  marco.mjs polos                       Los cuatro polos, casillero por casillero, y los registros según la falta
  marco.mjs wuwei [fuerza]              Qué respuesta va frente a cada fuerza
  marco.mjs paso [n]                    Los 11 pasos, o uno, con su herramienta
  marco.mjs etica                       Premisas éticas de la negociación y orden para dar respuesta`;

const REGISTRO = 'practicas/registro.jsonl';

interface EntradaComparar {
  propia: Analisis;
  referencia: Analisis;
}

interface Practica {
  fecha: string;
  escena: string;
  nivel: number;
  comparacion: Comparacion;
}

function fichasDe(a: Analisis): Record<Lugar, string> {
  return {
    agente: a.lugares.agente.ficha,
    verdad: a.lugares.verdad.ficha,
    otro: a.lugares.otro.ficha,
    produccion: a.lugares.produccion.ficha,
  };
}

function comparar({ propia, referencia }: EntradaComparar) {
  const ref = validarAnalisis(referencia);
  if (!ref.ok) throw new Error(`La segunda lectura no es válida: ${JSON.stringify(ref.rechazos)}`);
  return {
    propia: validarAnalisis(propia),
    referencia: ref.estructura,
    comparacion: compararLectura(fichasDe(propia), ref.matema),
  };
}

function leerRegistro(archivo: string): Practica[] {
  if (!existsSync(archivo)) return [];
  return readFileSync(archivo, 'utf8')
    .split('\n')
    .filter((linea) => linea.trim() !== '')
    .map((linea) => JSON.parse(linea) as Practica);
}

function leerEntrada<T>(): T {
  return JSON.parse(readFileSync(0, 'utf8')) as T;
}

function ejecutar(comando: string | undefined, argumento: string | undefined): unknown {
  switch (comando) {
    case 'validar':
      return validarAnalisis(leerEntrada<Analisis>());

    case 'ruta': {
      if (!ESTRUCTURAS.includes(argumento as Estructura)) {
        throw new Error(`Estructura desconocida. Opciones: ${ESTRUCTURAS.join(', ')}`);
      }
      const estructura = argumento as Estructura;
      return {
        ...rutasAlAnalitico(estructura),
        cadena: esVirus(estructura) ? cadenaDe(estructura) : null,
        circuito: esVirus(estructura) ? circuitoDe(estructura) : null,
        hipotesisAValidar: esVirus(estructura)
          ? {
              verbo: hipotesisVerboDelVirus(estructura),
              wuWeiFrenteAlVirus: hipotesisTecnicaPorPosicion('virus').tecnica,
              wuWeiFrenteALaDeriva: hipotesisTecnicaPorPosicion('discursoDeriva').tecnica,
            }
          : null,
      };
    }

    case 'aterrizaje': {
      const discurso = process.argv[4];
      if (!VIRUS.includes(argumento as Virus) || !DISCURSOS.includes(discurso as Discurso)) {
        throw new Error(`Uso: aterrizaje <${VIRUS.join('|')}> <${DISCURSOS.join('|')}>`);
      }
      return aterrizaje(argumento as Virus, discurso as Discurso);
    }

    case 'resolver': {
      const { votos, fallo, revisiones, lecturaPropia } = leerEntrada<EntradaResolver>();
      const validos: Voto[] = [];
      const abstenciones: { jurado: string; rechazos: unknown }[] = [];
      for (const { jurado, analisis } of votos) {
        const v = validarAnalisis(analisis);
        if (v.ok) validos.push({ jurado, estructura: v.estructura, matema: v.matema });
        else abstenciones.push({ jurado, rechazos: v.rechazos });
      }
      const conteo = contarVotos(validos);
      const falloValidado = validarAnalisis(fallo);
      if (!falloValidado.ok) {
        return { final: 'fallo_invalido', rechazos: falloValidado.rechazos, conteo, abstenciones };
      }
      const resolucion = resolver(conteo, falloValidado, revisiones);
      return {
        ...resolucion,
        fallo: falloValidado.estructura,
        conteo,
        votos: validos.map(({ jurado, estructura }) => ({ jurado, estructura })),
        abstenciones,
        rutas: resolucion.estructura ? rutasAlAnalitico(resolucion.estructura) : null,
        aprendizaje:
          resolucion.estructura && lecturaPropia
            ? compararLectura(lecturaPropia, MATEMAS[resolucion.estructura])
            : null,
      };
    }

    case 'comparar':
      return comparar(leerEntrada<EntradaComparar>());

    case 'registrar': {
      const archivo = argumento ?? REGISTRO;
      const entrada = leerEntrada<EntradaComparar & { escena: string; nivel?: number }>();
      const practica: Practica = {
        fecha: new Date().toISOString(),
        escena: entrada.escena,
        nivel: entrada.nivel ?? 1,
        comparacion: comparar(entrada).comparacion,
      };
      mkdirSync(dirname(archivo), { recursive: true });
      appendFileSync(archivo, `${JSON.stringify(practica)}\n`);
      return { guardada: practica, progreso: resumirProgreso(leerRegistro(archivo).map((p) => p.comparacion)) };
    }

    case 'progreso':
      return resumirProgreso(leerRegistro(argumento ?? REGISTRO).map((p) => p.comparacion));

    case 'polos':
      return { polos: POLOS, registrosPorFalta: REGISTROS_POR_FALTA };

    case 'wuwei': {
      if (argumento === undefined) return WU_WEI;
      if (!FUERZAS.includes(argumento as Fuerza)) {
        throw new Error(`Fuerza desconocida. Opciones: ${FUERZAS.join(', ')}`);
      }
      return WU_WEI[argumento as Fuerza];
    }

    case 'paso':
      return argumento === undefined ? PASOS : paso(Number(argumento));

    case 'etica':
      return { premisas: PREMISAS_ETICAS, darRespuesta: DAR_RESPUESTA };

    default:
      throw new Error(USO);
  }
}

try {
  console.log(JSON.stringify(ejecutar(process.argv[2], process.argv[3]), null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
