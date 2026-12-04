import { describe, expect, it } from 'vitest';
import {
  DEMANDAS,
  ESTRUCTURAS,
  MATEMAS,
  VIRUS,
  escribirMatema,
  identificar,
  leerMatema,
  virusPorDemanda,
} from '../../src/marco/index.js';

describe('notación de matemas', () => {
  it('lee agente/verdad → otro/produccion', () => {
    expect(leerMatema('S1/$ → S2/a')).toEqual({
      agente: 'S1',
      verdad: '$',
      otro: 'S2',
      produccion: 'a',
    });
  });

  it('acepta -> como flecha y vuelve a escribir igual', () => {
    expect(escribirMatema(leerMatema('a/S2 -> $/S1'))).toBe('a/S2 → $/S1');
  });

  it.each(['S1/$ S2/a', 'S3/$ → S2/a', ''])('rechaza "%s"', (notacion) => {
    expect(() => leerMatema(notacion)).toThrow();
  });
});

describe('cuadro', () => {
  it('tiene ocho matemas distintos', () => {
    const escritos = new Set(ESTRUCTURAS.map((e) => escribirMatema(MATEMAS[e])));
    expect(escritos.size).toBe(8);
  });

  it.each(ESTRUCTURAS)('identifica %s por su matema', (e) => {
    expect(identificar(MATEMAS[e])).toBe(e);
  });

  it('no identifica un matema que no está en el cuadro', () => {
    expect(identificar(leerMatema('S1/a → $/S2'))).toBeUndefined();
  });
});

describe('2×2 de la demanda', () => {
  it.each([
    ['A_a_B', 'NO_SI', 'cinico'],
    ['A_a_B', 'SI_NO', 'estafatonto'],
    ['B_a_A', 'NO_SI', 'canalla'],
    ['B_a_A', 'SI_NO', 'newAge'],
  ] as const)('%s + %s = %s', (direccion, polaridad, virus) => {
    expect(virusPorDemanda({ direccion, polaridad })).toBe(virus);
  });

  it('cada virus ocupa una celda distinta', () => {
    const celdas = new Set(VIRUS.map((v) => `${DEMANDAS[v].direccion}|${DEMANDAS[v].polaridad}`));
    expect(celdas.size).toBe(4);
  });
});
