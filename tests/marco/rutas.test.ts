import { describe, expect, it } from 'vitest';
import { ESTRUCTURAS, rutasAlAnalitico, type Ruta } from '../../src/marco/index.js';

const resumen = (r: Ruta) => r.pasos.map((p) => `${p.movimiento}:${p.hasta}`);

describe('rutas al discurso analítico', () => {
  it('el iniciado ya está: cero pasos', () => {
    expect(rutasAlAnalitico('iniciado')).toEqual({ corta: { pasos: [], usaGiroAtras: false } });
  });

  it.each([
    ['newAge', ['inversion:iniciado']],
    ['estafatonto', ['vecino:iniciado']],
    ['canalla', ['vecino:histerico', 'giro:iniciado']],
    ['histerico', ['giro:iniciado']],
    ['amo', ['giro:histerico', 'giro:iniciado']],
  ] as const)('%s llega sin girar hacia atrás', (origen, esperado) => {
    const { corta, alternativaAdelante } = rutasAlAnalitico(origen);
    expect(resumen(corta)).toEqual(esperado);
    expect(corta.usaGiroAtras).toBe(false);
    expect(alternativaAdelante).toBeUndefined();
  });

  it('el cínico: corta por inversión y giro atrás; alternativa larga por el amo', () => {
    const { corta, alternativaAdelante } = rutasAlAnalitico('cinico');
    expect(resumen(corta)).toEqual(['inversion:universitario', 'giroAtras:iniciado']);
    expect(corta.usaGiroAtras).toBe(true);
    expect(alternativaAdelante && resumen(alternativaAdelante)).toEqual([
      'vecino:amo',
      'giro:histerico',
      'giro:iniciado',
    ]);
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
