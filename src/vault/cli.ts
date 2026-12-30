import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ARCHIVOS_DE_LA_SKILL, leerVault, revisar, unir } from './vault.js';

const USO = `Uso:
  vault.mjs revisar            Nombres únicos, frontmatter, enlaces rotos y notas huérfanas
  vault.mjs skill <carpeta>    Escribe en <carpeta> los archivos de la skill, armados desde el vault
  vault.mjs indice             Lista las notas con tipo, estado y fuentes`;

function ejecutar(comando: string | undefined, argumento: string | undefined): number {
  const notas = leerVault('vault');
  switch (comando) {
    case 'revisar': {
      const problemas = revisar(notas);
      for (const p of problemas) console.error(`${p.nota}: ${p.problema}`);
      console.log(`${notas.length} notas, ${problemas.length} problemas`);
      return problemas.length === 0 ? 0 : 1;
    }
    case 'skill': {
      if (argumento === undefined) throw new Error(USO);
      mkdirSync(argumento, { recursive: true });
      for (const [archivo, nombres] of Object.entries(ARCHIVOS_DE_LA_SKILL)) {
        writeFileSync(join(argumento, archivo), unir(nombres, notas));
        console.log(`${archivo}  ←  ${nombres.length} notas`);
      }
      return 0;
    }
    case 'indice': {
      for (const n of notas) {
        console.log(`${n.ruta}\t${n.frontmatter.tipo ?? ''}\t${n.frontmatter.estado ?? ''}\t${n.frontmatter.fuentes ?? ''}`);
      }
      return 0;
    }
    default:
      throw new Error(USO);
  }
}

try {
  process.exitCode = ejecutar(process.argv[2], process.argv[3]);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
