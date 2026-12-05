import { describe, expect, it } from 'vitest';
import { CASILLEROS, LUGARES, VIRUS } from '../../src/marco/index.js';
import {
  DAR_RESPUESTA,
  FALTAS,
  FUERZAS,
  PASOS,
  POLOS,
  PREMISAS_ETICAS,
  REGISTROS_POR_FALTA,
  WU_WEI,
  hipotesisTecnicaPorPosicion,
  hipotesisVerboDelVirus,
  paso,
} from '../../src/ensenanza/index.js';

describe('los cuatro polos', () => {
  it.each(LUGARES)('el polo de %s se llama igual que la coordenada del casillero', (lugar) => {
    expect(POLOS[lugar].nombre).toBe(CASILLEROS[lugar].coordenada);
  });

  it('estrategia es el Adonde y táctica el Por donde', () => {
    expect(POLOS.agente.mercader).toBe('Estrategia');
    expect(POLOS.otro.mercader).toBe('Táctica');
  });

  it('ley, objeto y ser van con deseo, demanda y necesidad', () => {
    expect([POLOS.produccion, POLOS.agente, POLOS.otro].map((p) => [p.poloPsiquico, p.categoria])).toEqual([
      ['Ley', 'Deseo'],
      ['Objeto', 'Demanda'],
      ['Ser', 'Necesidad'],
    ]);
  });

  it('los planos: psíquico el Desde donde, energético el Por donde, físico el Adonde', () => {
    expect([POLOS.verdad.plano, POLOS.otro.plano, POLOS.agente.plano]).toEqual(['psíquico', 'energético', 'físico']);
  });
});

describe('registros por categoría de la falta', () => {
  it.each(FALTAS)('en %s los tres registros aparecen una vez cada uno', (falta) => {
    expect(Object.values(REGISTROS_POR_FALTA[falta]).sort()).toEqual(['imaginario', 'real', 'simbólico']);
  });

  it.each(['verdad', 'agente', 'otro'] as const)('%s pasa por los tres registros', (lugar) => {
    expect(FALTAS.map((f) => REGISTROS_POR_FALTA[f][lugar]).sort()).toEqual(['imaginario', 'real', 'simbólico']);
  });

  it('la tabla, tal como está en los apuntes', () => {
    expect(REGISTROS_POR_FALTA).toEqual({
      privacion: { verdad: 'real', agente: 'simbólico', otro: 'imaginario' },
      frustracion: { verdad: 'imaginario', agente: 'real', otro: 'simbólico' },
      castracion: { verdad: 'simbólico', agente: 'imaginario', otro: 'real' },
    });
  });
});

describe('Wu Wei', () => {
  it.each([
    ['orientada', 'estímulo', 'contingente'],
    ['opuesta', 'inversión', 'necesario'],
    ['pasiva', 'semblanteo', 'imposible'],
    ['activa', 'derivación', 'posible'],
  ] as const)('fuerza %s: %s, cuadrante de lo %s', (fuerza, tecnica, cuadrante) => {
    expect(WU_WEI[fuerza]).toMatchObject({ tecnica, cuadrante });
  });

  it('cada cuadrante tiene una sola técnica', () => {
    expect(new Set(FUERZAS.map((f) => WU_WEI[f].cuadrante)).size).toBe(4);
  });

  it('hipótesis: estímulo frente al virus, inversión frente a la deriva', () => {
    expect(hipotesisTecnicaPorPosicion('virus').tecnica).toBe('estímulo');
    expect(hipotesisTecnicaPorPosicion('discursoDeriva').tecnica).toBe('inversión');
    expect(hipotesisTecnicaPorPosicion('discursoBase').tecnica).toBe('semblanteo');
    expect(hipotesisTecnicaPorPosicion('virusDeriva').tecnica).toBe('derivación');
  });
});

describe('paradigmas y verbos', () => {
  it.each([
    ['cinico', 'no debo'],
    ['estafatonto', 'no puedo'],
    ['canalla', 'no tengo'],
    ['newAge', 'no sé'],
  ] as const)('hipótesis: %s suena a "%s"', (virus, verbo) => {
    expect(hipotesisVerboDelVirus(virus)).toBe(verbo);
  });

  it('cada virus tiene un verbo distinto', () => {
    expect(new Set(VIRUS.map(hipotesisVerboDelVirus)).size).toBe(4);
  });
});

describe('los 11 pasos', () => {
  it('son once, numerados en orden', () => {
    expect(PASOS.map((p) => p.numero)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  });

  it('discursos y virus es la herramienta de La Palabra, y Wu Wei la de La Negociación', () => {
    expect(paso(2)).toMatchObject({ nombre: 'La Palabra', herramienta: 'Discursos y virus discursivos' });
    expect(paso(8)).toMatchObject({ nombre: 'La Negociación', herramienta: 'Wu Wei' });
  });

  it('hay diez herramientas distintas y el último paso no tiene', () => {
    const herramientas = PASOS.map((p) => p.herramienta).filter((h) => h !== null);
    expect(new Set(herramientas).size).toBe(10);
    expect(paso(11).herramienta).toBeNull();
  });

  it('un paso que no existe se rechaza', () => {
    expect(() => paso(0)).toThrow(/Van del 1 al 11/);
    expect(() => paso(12)).toThrow();
  });

  it('la primera premisa ética es no apuntar a cambiar al otro', () => {
    expect(PREMISAS_ETICAS).toHaveLength(4);
    expect(PREMISAS_ETICAS[0]).toMatch(/cambiar al otro/);
  });

  it('dar respuesta: primero lo idéntico en uno, después dejar de actuarlo, después repudiar afuera', () => {
    expect(DAR_RESPUESTA.map((r) => r.nombre)).toEqual(['Retropropulsión', 'Expulsión', 'Repulsión', 'Impulsión']);
  });
});
