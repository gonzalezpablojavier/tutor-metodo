import { describe, expect, it } from 'vitest';
import { MATEMAS, LUGARES, type Demanda, type Estructura } from '../../src/marco/index.js';
import { apelaAIntencion, validarAnalisis, type Analisis } from '../../src/tribunal/index.js';

function analisis(e: Estructura, demanda: Demanda | null, porQue = 'porque sí'): Analisis {
  return {
    demanda,
    lugares: Object.fromEntries(
      LUGARES.map((l) => [l, { ficha: MATEMAS[e][l], enEscena: 'algo', porQue }]),
    ) as Analisis['lugares'],
  };
}
const NEW_AGE: Demanda = { direccion: 'B_a_A', polaridad: 'SI_NO' };

describe('validarAnalisis', () => {
  it('acepta un virus con su demanda y devuelve la ruta', () => {
    const r = validarAnalisis(analisis('newAge', NEW_AGE));
    expect(r).toMatchObject({ ok: true, estructura: 'newAge', tipo: 'virus' });
    expect(r.ok && r.rutas.discursoBase).toBe('universitario');
  });

  it('acepta un discurso sin demanda', () => {
    expect(validarAnalisis(analisis('histerico', null))).toMatchObject({ ok: true, tipo: 'discurso' });
  });

  it('rechaza un virus sin demanda', () => {
    const r = validarAnalisis(analisis('canalla', null));
    expect(r).toMatchObject({ ok: false, rechazos: [{ codigo: 'falta_demanda' }] });
  });

  it('rechaza cuando las fichas dan un virus y la demanda otro', () => {
    const r = validarAnalisis(analisis('canalla', NEW_AGE));
    expect(r).toMatchObject({ ok: false, rechazos: [{ codigo: 'demanda_no_coincide' }] });
  });

  it('rechaza un discurso con demanda', () => {
    const r = validarAnalisis(analisis('amo', NEW_AGE));
    expect(r).toMatchObject({ ok: false, rechazos: [{ codigo: 'demanda_en_discurso' }] });
  });

  it('rechaza un matema fuera del cuadro', () => {
    const a = analisis('amo', null);
    const roto = { ...a, lugares: { ...a.lugares, verdad: { ...a.lugares.verdad, ficha: 'S1' } } };
    expect(validarAnalisis(roto)).toMatchObject({ ok: false, rechazos: [{ codigo: 'matema_invalido' }] });
  });

  it('rechaza un fundamento que apela a la intención', () => {
    const r = validarAnalisis(analisis('newAge', NEW_AGE, 'Lo hace a propósito para culparlo'));
    expect(r.ok).toBe(false);
    expect(!r.ok && r.rechazos.every((x) => x.codigo === 'apela_a_intencion')).toBe(true);
  });
});

describe('apelaAIntencion', () => {
  it.each(['sabe que no va a llegar', 'quería que fallara', 'es una excusa', 'la manipula', 'deliberadamente'])(
    'detecta "%s"',
    (texto) => expect(apelaAIntencion(texto)).toBeDefined(),
  );
  it.each(['el saber queda arriba', 'se exige y no llega', 'la propuesta se repite'])(
    'deja pasar "%s"',
    (texto) => expect(apelaAIntencion(texto)).toBeUndefined(),
  );
});
