import { describe, expect, it } from 'vitest';
import { MATEMAS, type Estructura } from '../../src/marco/index.js';
import { contarVotos, esRefutacionValida, resolver, type Revision, type Voto } from '../../src/tribunal/index.js';

const voto = (jurado: string, e: Estructura): Voto => ({ jurado, estructura: e, matema: MATEMAS[e] });
const fallo = (e: Estructura) => ({ estructura: e, matema: MATEMAS[e] });
// El fallo newAge tiene S2 en agente: proponer S1 ahí es una refutación válida.
const refuta = (jurado: string): Revision => ({ jurado, acepta: false, lugar: 'agente', fichaPropuesta: 'S1', razon: 'manda un significante, no un saber' });

describe('contarVotos', () => {
  it('3 a 0: mayoría y coincidencia total por lugar', () => {
    const c = contarVotos([voto('1', 'newAge'), voto('2', 'newAge'), voto('3', 'newAge')]);
    expect(c.mayoria).toBe('newAge');
    expect(c.porLugar.agente).toEqual({ ficha: 'S2', coinciden: 3 });
  });

  it('2 a 1: mayoría, y coincidencia parcial donde los matemas comparten ficha', () => {
    // newAge S2/a → $/S1 y universitario S2/S1 → a/$ comparten el agente.
    const c = contarVotos([voto('1', 'newAge'), voto('2', 'newAge'), voto('3', 'universitario')]);
    expect(c.mayoria).toBe('newAge');
    expect(c.porLugar.agente.coinciden).toBe(3);
    expect(c.porLugar.verdad).toEqual({ ficha: 'a', coinciden: 2 });
  });

  it('1 a 1 con un jurado caído: sin mayoría', () => {
    expect(contarVotos([voto('1', 'newAge'), voto('2', 'canalla')]).mayoria).toBeNull();
  });

  it('tres votos distintos: sin mayoría', () => {
    const c = contarVotos([voto('1', 'newAge'), voto('2', 'canalla'), voto('3', 'amo')]);
    expect(c.mayoria).toBeNull();
  });

  it('sin votos: sin mayoría', () => {
    expect(contarVotos([])).toMatchObject({ votosValidos: 0, mayoria: null });
  });
});

describe('esRefutacionValida', () => {
  const m = MATEMAS.newAge;
  it('vale con lugar, otra ficha y razón', () => expect(esRefutacionValida(refuta('1'), m)).toBe(true));
  it.each([
    ['acepta el fallo', { jurado: '1', acepta: true }],
    ['no señala lugar', { jurado: '1', acepta: false, razon: 'no me cierra' }],
    ['lugar inexistente', { ...refuta('1'), lugar: 'testigo' }],
    ['propone la misma ficha del fallo', { ...refuta('1'), fichaPropuesta: 'S2' }],
    ['sin razón', { ...refuta('1'), razon: '  ' }],
  ] as const)('se descarta si %s', (_caso, r) => expect(esRefutacionValida(r, m)).toBe(false));
});

describe('resolver', () => {
  const mayoriaCanalla = contarVotos([voto('1', 'canalla'), voto('2', 'canalla'), voto('3', 'newAge')]);

  it('coincidencia: el juez falla con la mayoría', () => {
    expect(resolver(mayoriaCanalla, fallo('canalla'))).toMatchObject({ final: 'coincidencia', estructura: 'canalla' });
  });

  it('sin mayoría define el juez, sin revisión', () => {
    const c = contarVotos([voto('1', 'canalla'), voto('2', 'newAge')]);
    expect(resolver(c, fallo('amo'))).toMatchObject({ final: 'define_juez', estructura: 'amo' });
  });

  it('juez contra la mayoría y sin revisiones: pide revisión', () => {
    expect(resolver(mayoriaCanalla, fallo('newAge'))).toMatchObject({ final: 'requiere_revision', estructura: null });
  });

  it('dos refutaciones válidas revocan el fallo', () => {
    const r = resolver(mayoriaCanalla, fallo('newAge'), [refuta('1'), refuta('2'), { jurado: '3', acepta: true }]);
    expect(r).toEqual({ final: 'fallo_revocado', estructura: 'canalla', refutacionesValidas: 2 });
  });

  it('una sola refutación válida no alcanza: el fallo se sostiene', () => {
    const r = resolver(mayoriaCanalla, fallo('newAge'), [refuta('1'), { jurado: '2', acepta: false, razon: 'no me cierra' }]);
    expect(r).toEqual({ final: 'fallo_sostenido', estructura: 'newAge', refutacionesValidas: 1 });
  });
});
