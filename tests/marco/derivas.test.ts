import { describe, expect, it } from 'vitest';
import {
  CASILLEROS,
  MATEMAS,
  VIRUS,
  aterrizaje,
  cadenaDe,
  circuitoDe,
  discursoBase,
  esVirus,
  virusDeriva,
} from '../../src/marco/index.js';

describe('cadena de derivas, según el material', () => {
  it.each([
    ['cinico', 'amo', 'universitario', 'estafatonto'],
    ['newAge', 'universitario', 'iniciado', 'canalla'],
    ['canalla', 'histerico', 'amo', 'newAge'],
    ['estafatonto', 'iniciado', 'histerico', 'cinico'],
  ] as const)('%s: base %s, deriva %s, segundo virus %s', (virus, base, deriva, segundo) => {
    expect(cadenaDe(virus)).toEqual({
      discursoBase: base,
      virus,
      discursoDeriva: deriva,
      virusDeriva: segundo,
    });
  });

  it.each(VIRUS)('en la primera deriva de %s, otro y producción no se mueven', (v) => {
    const { discursoDeriva } = cadenaDe(v);
    expect(MATEMAS[discursoDeriva].otro).toBe(MATEMAS[v].otro);
    expect(MATEMAS[discursoDeriva].produccion).toBe(MATEMAS[v].produccion);
    expect(MATEMAS[discursoDeriva].agente).toBe(MATEMAS[v].verdad);
  });

  it.each(VIRUS)('entre el discurso base de %s y su segundo virus solo queda intacta la verdad', (v) => {
    const { discursoBase, virusDeriva: segundo } = cadenaDe(v);
    const base = MATEMAS[discursoBase];
    const fin = MATEMAS[segundo];
    expect(fin.verdad).toBe(base.verdad);
    expect(fin.agente).not.toBe(base.agente);
    expect(fin.otro).not.toBe(base.otro);
    expect(fin.produccion).not.toBe(base.produccion);
  });

  it.each(VIRUS)('las derivas van de a pares: el segundo virus de %s deriva de vuelta en él', (v) => {
    expect(virusDeriva(virusDeriva(v))).toBe(v);
  });
});

describe('aterrizaje', () => {
  it('llevar un canalla al histérico lo resuelve', () => {
    expect(aterrizaje('canalla', 'histerico')).toEqual({ tipo: 'base', resuelto: true, abre: null });
  });
  it('llevar un canalla al amo es su deriva y abre un new age', () => {
    expect(aterrizaje('canalla', 'amo')).toEqual({ tipo: 'deriva', resuelto: false, abre: 'newAge' });
  });
  it('llevar un cínico al amo lo resuelve', () => {
    expect(aterrizaje('cinico', 'amo').resuelto).toBe(true);
  });
  it('cualquier otro discurso no resuelve', () => {
    expect(aterrizaje('cinico', 'iniciado')).toEqual({ tipo: 'otro', resuelto: false, abre: null });
  });
});

describe('casilleros', () => {
  it('arriba lo manifiesto, abajo lo oculto', () => {
    expect([CASILLEROS.agente.fila, CASILLEROS.otro.fila]).toEqual(['manifiesto', 'manifiesto']);
    expect([CASILLEROS.verdad.fila, CASILLEROS.produccion.fila]).toEqual(['oculto', 'oculto']);
  });
});

describe('por qué la deriva no resuelve', () => {
  it.each(VIRUS)('al volver al base desde %s cambian otro y producción; en la deriva no', (v) => {
    const { discursoBase: base, discursoDeriva: deriva } = cadenaDe(v);
    expect(MATEMAS[base].otro).not.toBe(MATEMAS[v].otro);
    expect(MATEMAS[base].produccion).not.toBe(MATEMAS[v].produccion);
    expect(MATEMAS[deriva].otro).toBe(MATEMAS[v].otro);
    expect(MATEMAS[deriva].produccion).toBe(MATEMAS[v].produccion);
  });

  it.each([
    ['canalla', ['canalla', 'amo', 'newAge', 'iniciado']],
    ['cinico', ['cinico', 'universitario', 'estafatonto', 'histerico']],
  ] as const)('el circuito de %s se cierra en cuatro pasos', (v, esperado) => {
    expect(circuitoDe(v)).toEqual(esperado);
    expect(virusDeriva(virusDeriva(v))).toBe(v);
  });

  it.each(VIRUS)('el circuito de %s nunca pasa por el discurso base de sus virus', (v) => {
    const circuito = circuitoDe(v);
    const bases = circuito.filter(esVirus).map(discursoBase);
    for (const base of bases) expect(circuito).not.toContain(base);
  });
});
