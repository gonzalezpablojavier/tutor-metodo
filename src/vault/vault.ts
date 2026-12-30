import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join, relative } from 'node:path';

/** Una nota del vault: un archivo markdown con frontmatter. */
export interface Nota {
  /** Ruta relativa al vault, con extensión. */
  readonly ruta: string;
  /** Nombre del archivo sin extensión. Es único en todo el vault y es lo que usan los enlaces. */
  readonly nombre: string;
  readonly frontmatter: Readonly<Record<string, string>>;
  readonly cuerpo: string;
}

export const TIPOS = [
  'indice',
  'concepto',
  'discurso',
  'virus',
  'herramienta',
  'procedimiento',
  'ejemplo',
  'fuente',
  'registro',
  'pregunta',
  'contexto',
] as const;

/** De dónde sale lo que dice una nota. */
export const FUENTES = ['material', 'apuntes', 'pablo', 'asistente', 'externo'] as const;

/** Qué peso tiene: doctrina de la escuela, lectura agregada, hipótesis, pregunta abierta o contexto de afuera. */
export const ESTADOS = ['escuela', 'lectura', 'hipotesis', 'abierto', 'externo'] as const;

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n/;
/** `[[nota]]`, `[[nota|texto]]` y, dentro de tablas, `[[nota\|texto]]`. */
const ENLACE = /\[\[([^\]|\\]+)(?:\\?\|([^\]]+))?\]\]/g;

function archivosMd(carpeta: string): string[] {
  return readdirSync(carpeta)
    .sort()
    .flatMap((entrada) => {
      const ruta = join(carpeta, entrada);
      if (statSync(ruta).isDirectory()) return archivosMd(ruta);
      return entrada.endsWith('.md') ? [ruta] : [];
    });
}

export function leerNota(raiz: string, archivo: string): Nota {
  const texto = readFileSync(archivo, 'utf8');
  const cabecera = FRONTMATTER.exec(texto);
  const frontmatter: Record<string, string> = {};
  if (cabecera?.[1] !== undefined) {
    for (const linea of cabecera[1].split('\n')) {
      const corte = linea.indexOf(':');
      if (corte > 0) frontmatter[linea.slice(0, corte).trim()] = linea.slice(corte + 1).trim();
    }
  }
  return {
    ruta: relative(raiz, archivo),
    nombre: basename(archivo, '.md'),
    frontmatter,
    cuerpo: cabecera ? texto.slice(cabecera[0].length) : texto,
  };
}

export function leerVault(raiz = 'vault'): Nota[] {
  return archivosMd(raiz).map((archivo) => leerNota(raiz, archivo));
}

/** Aplica una función solo a lo que está fuera de `código en línea`. */
function fueraDeCodigo(linea: string, fn: (tramo: string) => string): string {
  return linea
    .split('`')
    .map((tramo, i) => (i % 2 === 0 ? fn(tramo) : tramo))
    .join('`');
}

/** Los destinos de los enlaces de un texto. Lo escrito como código no cuenta. */
export function enlacesDe(texto: string): string[] {
  const destinos: string[] = [];
  let enBloque = false;
  for (const linea of texto.split('\n')) {
    if (linea.startsWith('```')) enBloque = !enBloque;
    if (enBloque) continue;
    fueraDeCodigo(linea, (tramo) => {
      for (const m of tramo.matchAll(ENLACE)) destinos.push((m[1] ?? '').trim());
      return tramo;
    });
  }
  return destinos;
}

/** Lee una lista del frontmatter escrita como `[a, b]`. */
export function listaDe(valor: string | undefined): string[] {
  if (valor === undefined) return [];
  return valor
    .replace(/^\[|\]$/g, '')
    .split(',')
    .map((v) => v.trim())
    .filter((v) => v !== '');
}

export function tituloDe(nota: Nota): string {
  const linea = nota.cuerpo.split('\n').find((l) => l.startsWith('# '));
  return linea ? linea.slice(2).trim() : nota.nombre;
}

export interface Problema {
  readonly nota: string;
  readonly problema: string;
}

/** Revisa que el vault esté sano: nombres únicos, frontmatter válido, enlaces que resuelven y nada huérfano. */
export function revisar(notas: readonly Nota[]): Problema[] {
  const problemas: Problema[] = [];
  const porNombre = new Map<string, string[]>();
  for (const n of notas) porNombre.set(n.nombre, [...(porNombre.get(n.nombre) ?? []), n.ruta]);

  for (const [nombre, rutas] of porNombre) {
    if (rutas.length > 1) problemas.push({ nota: nombre, problema: `nombre repetido: ${rutas.join(', ')}` });
  }

  const enlazadas = new Set<string>();
  for (const n of notas) {
    const { tipo, fuentes, estado } = n.frontmatter;
    if (!(TIPOS as readonly string[]).includes(tipo ?? '')) {
      problemas.push({ nota: n.ruta, problema: `tipo inválido o ausente: "${tipo ?? ''}"` });
    }
    if (!(ESTADOS as readonly string[]).includes(estado ?? '')) {
      problemas.push({ nota: n.ruta, problema: `estado inválido o ausente: "${estado ?? ''}"` });
    }
    const declaradas = listaDe(fuentes);
    if (declaradas.length === 0) problemas.push({ nota: n.ruta, problema: 'sin fuentes' });
    for (const f of declaradas) {
      if (!(FUENTES as readonly string[]).includes(f)) {
        problemas.push({ nota: n.ruta, problema: `fuente desconocida: "${f}"` });
      }
    }
    if (!n.cuerpo.trimStart().startsWith('# ')) problemas.push({ nota: n.ruta, problema: 'no empieza con un título' });
    for (const destino of enlacesDe(n.cuerpo)) {
      if (!porNombre.has(destino)) problemas.push({ nota: n.ruta, problema: `enlace roto: [[${destino}]]` });
      else if (destino !== n.nombre) enlazadas.add(destino);
    }
  }

  for (const n of notas) {
    if (n.frontmatter.tipo !== 'indice' && !enlazadas.has(n.nombre)) {
      problemas.push({ nota: n.ruta, problema: 'huérfana: ninguna otra nota la enlaza' });
    }
  }
  return problemas;
}

/**
 * Convierte una nota en markdown común, para llevarla fuera del vault: sin frontmatter,
 * sin el bloque "Relacionado" y con los enlaces vueltos texto.
 */
export function aplanar(nota: Nota, titulos: ReadonlyMap<string, string>, bajar = 0): string {
  const sinRelacionado = nota.cuerpo.split(/\n## Relacionado\n/)[0] ?? nota.cuerpo;
  let enBloque = false;
  return sinRelacionado
    .split('\n')
    .map((linea) => {
      if (linea.startsWith('```')) enBloque = !enBloque;
      if (enBloque) return linea;
      const conTexto = fueraDeCodigo(linea, (tramo) =>
        tramo.replace(ENLACE, (_, destino: string, texto?: string) => texto ?? titulos.get(destino.trim()) ?? destino),
      );
      return bajar > 0 && /^#{1,5} /.test(conTexto) ? '#'.repeat(bajar) + conTexto : conTexto;
    })
    .join('\n')
    .trim();
}

/**
 * Qué notas arman cada archivo de la skill empaquetada. El vault es la fuente; la skill
 * lleva una copia aplanada para funcionar sola.
 */
export const ARCHIVOS_DE_LA_SKILL: Readonly<Record<string, readonly string[]>> = {
  'ensenanza.md': [
    'mapa-de-la-ensenanza',
    'cuatro-polos',
    'principios-de-lo-oculto',
    'rueda-de-la-iniciacion',
    'el-otro-el-objeto-y-el-sujeto',
    'adonde-del-otro',
    'mente-palabra-emocion-accion',
    'escuchar-lo-oculto',
    'cuadrantes-de-peirce',
    'tres-registros',
    'categorias-de-la-falta',
    'dar-respuesta',
    'negociacion-y-wu-wei',
    'tiempo',
    'nombre-propio',
    'leyes-de-la-luz',
    'humano-y-divino',
    'logos',
    'mito-de-la-caverna',
    'nobles-verdades-y-rueda-del-dharma',
    'religion-y-ocultismo',
    'guerra-cognitiva',
    'fuera-del-tutor',
    'hipotesis-del-asistente',
  ],
  'once-pasos.md': ['acompanar-un-resultado', 'preparar-una-negociacion', 'escena-de-noche'],
  'en-el-lugar-del-otro.md': ['en-el-lugar-del-otro'],
  'ejemplos.md': [
    'recorridos',
    'recorrido-canalla',
    'recorrido-cinico',
    'recorrido-cinico-a-iniciado',
    'quien-enuncia-en-la-segunda-deriva',
    'ejemplos-de-demandas-cruzadas',
    'ejemplo-cinico-en-la-politica',
  ],
  'escenas.md': ['banco-de-escenas'],
  'referencia.md': [
    'fuentes',
    'lacan-cuatro-discursos',
    'dicho-por-pablo',
    'agregado-por-el-asistente',
    'correcciones-al-asistente',
    'preguntas-abiertas',
  ],
};

/** Une varias notas en un solo documento: la primera pone el título y las demás bajan un nivel. */
export function unir(nombres: readonly string[], notas: readonly Nota[]): string {
  const porNombre = new Map(notas.map((n) => [n.nombre, n]));
  const titulos = new Map(notas.map((n) => [n.nombre, tituloDe(n)]));
  return (
    nombres
      .map((nombre, i) => {
        const nota = porNombre.get(nombre);
        if (!nota) throw new Error(`La skill pide la nota "${nombre}" y no está en el vault`);
        return aplanar(nota, titulos, i === 0 ? 0 : 1);
      })
      .join('\n\n') + '\n'
  );
}
