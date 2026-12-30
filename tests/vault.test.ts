import { describe, expect, it } from 'vitest';
import {
  DEMANDAS,
  DISCURSOS,
  MATEMAS,
  VIRUS,
  cadenaDe,
  discursoSiguiente,
  escribirMatema,
  virusDe,
} from '../src/marco/index.js';
import {
  ARCHIVOS_DE_LA_SKILL,
  ESTADOS,
  FUENTES,
  TIPOS,
  aplanar,
  enlacesDe,
  leerVault,
  listaDe,
  revisar,
  tituloDe,
  unir,
} from '../src/vault/vault.js';

const notas = leerVault('vault');
const porClave = new Map(notas.filter((n) => n.frontmatter.clave).map((n) => [n.frontmatter.clave, n]));
const sinComillas = (v: string | undefined) => (v ?? '').replace(/^"|"$/g, '');

describe('el vault está sano', () => {
  it('tiene notas', () => {
    expect(notas.length).toBeGreaterThan(50);
  });

  it('sin nombres repetidos, enlaces rotos, frontmatter inválido ni notas huérfanas', () => {
    expect(revisar(notas)).toEqual([]);
  });

  it('la guía para alimentar el vault existe, está enlazada desde el inicio y nombra las claves válidas', () => {
    const guia = notas.find((n) => n.nombre === '00-COMO-ALIMENTAR');
    const inicio = notas.find((n) => n.nombre === '00-INICIO');
    expect(guia).toBeDefined();
    expect(enlacesDe(inicio!.cuerpo)).toContain('00-COMO-ALIMENTAR');
    for (const clave of [...TIPOS, ...FUENTES, ...ESTADOS]) {
      expect(guia!.cuerpo, `la guía no nombra "${clave}"`).toContain(`\`${clave}\``);
    }
  });

  it('el inicio enlaza todas las carpetas', () => {
    const inicio = notas.find((n) => n.nombre === '00-INICIO');
    expect(inicio).toBeDefined();
    const destinos = new Set(enlacesDe(inicio!.cuerpo));
    const carpetas = new Set(notas.filter((n) => n.ruta.includes('/')).map((n) => n.ruta.split('/')[0]));
    for (const carpeta of carpetas) {
      const alguna = notas.some((n) => n.ruta.startsWith(`${carpeta}/`) && destinos.has(n.nombre));
      expect(alguna, `00-INICIO no enlaza ninguna nota de ${carpeta}`).toBe(true);
    }
  });
});

describe('las notas de discursos y virus dicen lo mismo que el código', () => {
  it.each([...DISCURSOS, ...VIRUS])('%s tiene su nota, con el matema del código', (clave) => {
    const nota = porClave.get(clave);
    expect(nota, `falta la nota de ${clave}`).toBeDefined();
    expect(sinComillas(nota!.frontmatter.matema)).toBe(escribirMatema(MATEMAS[clave]));
    expect(nota!.cuerpo).toContain(`\`${escribirMatema(MATEMAS[clave])}\``);
  });

  it.each(DISCURSOS)('el discurso %s declara su virus y el discurso que le sigue', (clave) => {
    const fm = porClave.get(clave)!.frontmatter;
    expect(fm.virus).toBe(virusDe(clave));
    expect(fm.siguiente).toBe(discursoSiguiente(clave));
  });

  it.each(VIRUS)('el virus %s declara su base, su deriva, su segundo virus y su demanda', (clave) => {
    const fm = porClave.get(clave)!.frontmatter;
    const cadena = cadenaDe(clave);
    expect(fm.base).toBe(cadena.discursoBase);
    expect(fm.deriva).toBe(cadena.discursoDeriva);
    expect(fm.segundoVirus).toBe(cadena.virusDeriva);
    expect({ direccion: fm.direccion, polaridad: fm.polaridad }).toEqual(DEMANDAS[clave]);
  });
});

describe('la skill se arma desde el vault', () => {
  const titulos = new Map(notas.map((n) => [n.nombre, tituloDe(n)]));

  it.each(Object.entries(ARCHIVOS_DE_LA_SKILL))('%s sale sin enlaces de vault ni frontmatter', (_archivo, nombres) => {
    const texto = unir(nombres, notas);
    expect(texto).not.toContain('[[');
    expect(texto.startsWith('---')).toBe(false);
    expect(texto).not.toMatch(/^(tipo|fuentes|estado): /m);
    expect(texto).not.toContain('## Relacionado');
    expect(texto.match(/^# /gm)).toHaveLength(1);
  });

  it('una nota pedida que no existe corta el armado', () => {
    expect(() => unir(['no-existe'], notas)).toThrow(/no está en el vault/);
  });

  it('aplanar deja el texto del enlace, también dentro de tablas, y no toca los bloques de código', () => {
    const nota = {
      ruta: 'x.md',
      nombre: 'x',
      frontmatter: {},
      cuerpo: '# X\n\nVer [[cuatro-polos|los polos]] y [[tiempo]].\n\n| a |\n| --- |\n| [[tiempo\\|el tiempo]] |\n\n```\n# no es título [[tiempo]]\n```\n\n## Relacionado\n\n- [[tiempo]]\n',
    };
    const texto = aplanar(nota, titulos, 1);
    expect(texto).toContain('## X');
    expect(texto).toContain('Ver los polos y El tiempo en Iniciación.');
    expect(texto).toContain('| el tiempo |');
    expect(texto).toContain('# no es título [[tiempo]]');
    expect(texto).not.toContain('Relacionado');
  });

  it('listaDe lee las listas del frontmatter', () => {
    expect(listaDe('[material, apuntes]')).toEqual(['material', 'apuntes']);
    expect(listaDe(undefined)).toEqual([]);
  });
});
