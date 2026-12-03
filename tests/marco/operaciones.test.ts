import { describe, expect, it } from 'vitest';
import {
  DISCURSOS,
  ESTRUCTURAS,
  MATEMAS,
  VIRUS,
  discursoAnterior,
  discursoPorInversion,
  discursoSiguiente,
  discursoVecino,
  escribirMatema,
  girar,
  girarAtras,
  identificar,
  invertir,
  virusPorInversion,
  virusVecino,
} from '../../src/marco/index.js';

describe('vecino (mismo agente)', () => {
  it.each([
    ['amo', 'cinico'],
    ['universitario', 'newAge'],
    ['histerico', 'canalla'],
    ['iniciado', 'estafatonto'],
  ] as const)('%s ↔ %s', (discurso, virus) => {
    expect(virusVecino(discurso)).toBe(virus);
    expect(discursoVecino(virus)).toBe(discurso);
    expect(MATEMAS[discurso].agente).toBe(MATEMAS[virus].agente);
  });
});

describe('inversión (agente ↔ verdad)', () => {
  it.each([
    ['amo', 'canalla'],
    ['universitario', 'cinico'],
    ['iniciado', 'newAge'],
    ['histerico', 'estafatonto'],
  ] as const)('%s ↔ %s', (discurso, virus) => {
    expect(virusPorInversion(discurso)).toBe(virus);
    expect(discursoPorInversion(virus)).toBe(discurso);
  });

  it.each(ESTRUCTURAS)('invertir dos veces deja %s igual', (e) => {
    expect(invertir(invertir(MATEMAS[e]))).toEqual(MATEMAS[e]);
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
