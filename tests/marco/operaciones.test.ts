import { describe, expect, it } from 'vitest';
import {
  DISCURSOS,
  ESTRUCTURAS,
  MATEMAS,
  VIRUS,
  conservaElOrden,
  derivar,
  discursoAnterior,
  discursoBase,
  discursoSiguiente,
  escribirMatema,
  girar,
  girarAtras,
  identificar,
  virusDe,
} from '../../src/marco/index.js';

describe('discurso base y su virus (mismo agente)', () => {
  it.each([
    ['amo', 'cinico'],
    ['universitario', 'newAge'],
    ['histerico', 'canalla'],
    ['iniciado', 'estafatonto'],
  ] as const)('%s ↔ %s', (discurso, virus) => {
    expect(virusDe(discurso)).toBe(virus);
    expect(discursoBase(virus)).toBe(discurso);
    expect(MATEMAS[discurso].agente).toBe(MATEMAS[virus].agente);
  });

  it.each(DISCURSOS)('al pasar a virus, lo que estaba en el otro de %s cae a la verdad', (d) => {
    expect(MATEMAS[virusDe(d)].verdad).toBe(MATEMAS[d].otro);
  });
});

describe('el orden de las fichas', () => {
  it.each(DISCURSOS)('el discurso %s conserva el orden', (d) => {
    expect(conservaElOrden(MATEMAS[d])).toBe(true);
  });
  it.each(VIRUS)('el virus %s lo altera', (v) => {
    expect(conservaElOrden(MATEMAS[v])).toBe(false);
  });
});

describe('giro', () => {
  it('los discursos forman un ciclo cerrado: amo → histérico → iniciado → universitario → amo', () => {
    expect(DISCURSOS.map(discursoSiguiente)).toEqual([
      'histerico',
      'iniciado',
      'universitario',
      'amo',
    ]);
  });

  it.each(DISCURSOS)('girar atrás deshace el giro de %s', (d) => {
    expect(discursoAnterior(discursoSiguiente(d))).toBe(d);
    expect(girarAtras(girar(MATEMAS[d]))).toEqual(MATEMAS[d]);
  });

  it.each(VIRUS)('el virus %s no rota a otro matema del cuadro', (v) => {
    expect(identificar(girar(MATEMAS[v]))).toBeUndefined();
  });

  it('un cuarto de vuelta del canalla da S1/a → $/S2', () => {
    expect(escribirMatema(girar(MATEMAS.canalla))).toBe('S1/a → $/S2');
  });
});

describe('derivar', () => {
  it.each(ESTRUCTURAS)('derivar dos veces deja %s igual', (e) => {
    expect(derivar(derivar(MATEMAS[e]))).toEqual(MATEMAS[e]);
  });
});
