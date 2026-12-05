import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const SKILL = '.claude/skills/tutor-discursos';
const tutor = readFileSync(`${SKILL}/SKILL.md`, 'utf8');
const empaquetado = readFileSync('scripts/empaquetar-skill.sh', 'utf8');

/** Archivos que la skill nombra entre comillas invertidas, sin los que son plantillas o rutas. */
const nombrados = [...new Set([...tutor.matchAll(/`([a-z-]+\.md)`/g)].map((m) => m[1]!))];

describe('la skill empaquetada no nombra archivos que no lleva', () => {
  it('encuentra archivos nombrados', () => {
    expect(nombrados).toContain('ensenanza.md');
    expect(nombrados).toContain('once-pasos.md');
  });

  it.each(nombrados)('%s entra en el paquete', (archivo) => {
    expect(empaquetado).toContain(archivo);
  });

  it.each(['ensenanza.md', 'once-pasos.md', 'en-el-lugar-del-otro.md', 'ejemplos.md', 'escenas.md'])(
    '%s existe en la carpeta de la skill',
    (archivo) => {
      expect(existsSync(`${SKILL}/${archivo}`)).toBe(true);
    },
  );
});
