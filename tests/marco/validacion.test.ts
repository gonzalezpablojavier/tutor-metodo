import { describe, expect, it } from 'vitest';
import { ESTRUCTURAS, MATEMAS, validarMatema } from '../../src/marco/index.js';

describe('validarMatema', () => {
  it.each(ESTRUCTURAS)('acepta %s y dice cuál es', (e) => {
    expect(validarMatema(MATEMAS[e])).toMatchObject({ ok: true, estructura: e });
  });

  it('rechaza una ficha que no existe', () => {
    const r = validarMatema({ agente: 'S3', verdad: '$', otro: 'S2', produccion: 'a' });
    expect(r).toMatchObject({ ok: false, motivo: 'ficha_desconocida' });
  });

  it('rechaza una ficha repetida', () => {
    const r = validarMatema({ agente: 'S1', verdad: 'S1', otro: 'S2', produccion: 'a' });
    expect(r).toMatchObject({ ok: false, motivo: 'ficha_repetida' });
  });

  it('rechaza una combinación que no está en el cuadro', () => {
    const r = validarMatema({ agente: 'S1', verdad: 'a', otro: '$', produccion: 'S2' });
    expect(r).toMatchObject({ ok: false, motivo: 'fuera_del_cuadro' });
  });

  it('de las 24 combinaciones posibles, solo 8 son válidas', () => {
    const fichas = ['S1', 'S2', 'a', '$'];
    let validas = 0;
    for (const agente of fichas)
      for (const verdad of fichas)
        for (const otro of fichas)
          for (const produccion of fichas)
            if (validarMatema({ agente, verdad, otro, produccion }).ok) validas++;
    expect(validas).toBe(8);
  });
});
