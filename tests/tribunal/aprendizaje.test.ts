import { describe, expect, it } from 'vitest';
import { MATEMAS } from '../../src/marco/index.js';
import { compararLectura } from '../../src/tribunal/index.js';

describe('compararLectura', () => {
  it('lectura igual al veredicto: cuatro aciertos', () => {
    const c = compararLectura(MATEMAS.estafatonto, MATEMAS.estafatonto);
    expect(c).toMatchObject({ acertoEstructura: true, estructuraPropuesta: 'estafatonto', errores: [] });
    expect(c.aciertos).toHaveLength(4);
  });

  it('histérico contra estafatonto: acierta el lado derecho y falla el izquierdo', () => {
    const c = compararLectura(MATEMAS.histerico, MATEMAS.estafatonto);
    expect(c.acertoEstructura).toBe(false);
    expect(c.aciertos).toEqual(['otro', 'produccion']);
    expect(c.errores).toEqual([
      { lugar: 'agente', propuesta: '$', era: 'a' },
      { lugar: 'verdad', propuesta: 'a', era: '$' },
    ]);
  });

  it('una lectura que no forma un matema igual se compara lugar por lugar', () => {
    const c = compararLectura({ agente: 'a', verdad: 'a', otro: 'S1', produccion: 'S2' }, MATEMAS.estafatonto);
    expect(c.estructuraPropuesta).toBeNull();
    expect(c.aciertos).toEqual(['agente', 'otro', 'produccion']);
  });
});

import { resumirProgreso } from '../../src/tribunal/index.js';

describe('resumirProgreso', () => {
  it('sin prácticas no hay lugar débil', () => {
    expect(resumirProgreso([])).toMatchObject({ practicas: 0, lugarMasDebil: null });
  });

  it('cuenta aciertos por lugar y señala el más flojo', () => {
    const p = resumirProgreso([
      compararLectura(MATEMAS.estafatonto, MATEMAS.estafatonto),
      compararLectura(MATEMAS.histerico, MATEMAS.estafatonto),
      compararLectura({ ...MATEMAS.estafatonto, verdad: 'S1' }, MATEMAS.estafatonto),
    ]);
    expect(p.practicas).toBe(3);
    expect(p.estructurasAcertadas).toBe(1);
    expect(p.porLugar.otro).toEqual({ aciertos: 3, de: 3 });
    expect(p.porLugar.verdad).toEqual({ aciertos: 1, de: 3 });
    expect(p.lugarMasDebil).toBe('verdad');
  });

  it('todo acertado: no hay lugar débil', () => {
    const p = resumirProgreso([compararLectura(MATEMAS.amo, MATEMAS.amo)]);
    expect(p.lugarMasDebil).toBeNull();
  });
});
