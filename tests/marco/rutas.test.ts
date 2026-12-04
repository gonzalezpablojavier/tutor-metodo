import { describe, expect, it } from 'vitest';
import { ESTRUCTURAS, rutasAlAnalitico, type Ruta } from '../../src/marco/index.js';

const resumen = (r: Ruta) => r.pasos.map((p) => `${p.movimiento}:${p.hasta}`);

describe('rutas al discurso analítico', () => {
  it('el iniciado ya está: cero pasos', () => {
    expect(rutasAlAnalitico('iniciado')).toEqual({
      discursoBase: null,
      corta: { pasos: [], usaGiroAtras: false },
    });
  });

  it.each([
    ['estafatonto', ['base:iniciado']],
    ['canalla', ['base:histerico', 'giro:iniciado']],
    ['cinico', ['base:amo', 'giro:histerico', 'giro:iniciado']],
    ['histerico', ['giro:iniciado']],
    ['amo', ['giro:histerico', 'giro:iniciado']],
  ] as const)('%s llega sin girar hacia atrás', (origen, esperado) => {
    const { corta, alternativaAdelante } = rutasAlAnalitico(origen);
    expect(resumen(corta)).toEqual(esperado);
    expect(corta.usaGiroAtras).toBe(false);
    expect(alternativaAdelante).toBeUndefined();
  });

  it('el new age: base universitario y giro atrás; alternativa larga dando toda la vuelta', () => {
    const { corta, alternativaAdelante } = rutasAlAnalitico('newAge');
    expect(resumen(corta)).toEqual(['base:universitario', 'giroAtras:iniciado']);
    expect(corta.usaGiroAtras).toBe(true);
    expect(alternativaAdelante && resumen(alternativaAdelante)).toEqual([
      'base:universitario',
      'giro:amo',
      'giro:histerico',
      'giro:iniciado',
    ]);
  });

  it.each([
    ['cinico', 'amo'],
    ['newAge', 'universitario'],
    ['canalla', 'histerico'],
    ['estafatonto', 'iniciado'],
  ] as const)('el virus %s siempre empieza por su discurso base, %s', (virus, base) => {
    const { discursoBase, corta, alternativaAdelante } = rutasAlAnalitico(virus);
    expect(discursoBase).toBe(base);
    expect(corta.pasos[0]).toEqual({ movimiento: 'base', desde: virus, hasta: base });
    expect(alternativaAdelante?.pasos[0]?.hasta ?? base).toBe(base);
  });

  it('un discurso no tiene discurso base', () => {
    expect(rutasAlAnalitico('amo').discursoBase).toBeNull();
  });

  it('el universitario: un giro atrás, o tres giros hacia adelante', () => {
    const { corta, alternativaAdelante } = rutasAlAnalitico('universitario');
    expect(resumen(corta)).toEqual(['giroAtras:iniciado']);
    expect(alternativaAdelante && resumen(alternativaAdelante)).toEqual([
      'giro:amo',
      'giro:histerico',
      'giro:iniciado',
    ]);
  });

  it.each(ESTRUCTURAS)('desde %s: pasos encadenados que terminan en el iniciado', (origen) => {
    const { corta, alternativaAdelante } = rutasAlAnalitico(origen);
    for (const ruta of [corta, alternativaAdelante].filter((r) => r !== undefined)) {
      let en: string = origen;
      for (const paso of ruta.pasos) {
        expect(paso.desde).toBe(en);
        en = paso.hasta;
      }
      expect(en).toBe('iniciado');
    }
    expect(alternativaAdelante?.usaGiroAtras ?? false).toBe(false);
    expect(alternativaAdelante !== undefined).toBe(corta.usaGiroAtras);
  });
});
