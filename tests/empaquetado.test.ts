import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ARCHIVOS_DE_LA_SKILL } from '../src/vault/vault.js';

const tutor = readFileSync('.claude/skills/tutor-discursos/SKILL.md', 'utf8');
const empaquetado = readFileSync('scripts/empaquetar-skill.sh', 'utf8');

/** Archivos que la skill nombra entre comillas invertidas, sin ruta. */
const nombrados = [...new Set([...tutor.matchAll(/`([a-z-]+\.md)`/g)].map((m) => m[1]!))];
const desdeElVault = Object.keys(ARCHIVOS_DE_LA_SKILL);

describe('la skill empaquetada no nombra archivos que no lleva', () => {
  it('encuentra archivos nombrados', () => {
    expect(nombrados).toContain('ensenanza.md');
    expect(nombrados).toContain('once-pasos.md');
  });

  it.each(nombrados)('%s entra en el paquete, desde el vault o desde .claude', (archivo) => {
    expect(desdeElVault.includes(archivo) || empaquetado.includes(archivo)).toBe(true);
  });

  it.each([...tutor.matchAll(/`(vault\/[^`]+\.md)`/g)].map((m) => m[1]!))('%s existe en el repo', (ruta) => {
    expect(existsSync(ruta)).toBe(true);
  });

  it('el conocimiento ya no está duplicado en la carpeta de la skill', () => {
    for (const archivo of desdeElVault) {
      expect(existsSync(`.claude/skills/tutor-discursos/${archivo}`)).toBe(false);
    }
    expect(existsSync('.claude/skills/marco-discursos/referencia.md')).toBe(false);
  });
});
