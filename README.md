# Tutor de discursos y virus

Un tutor para aprender a leer situaciones con la lógica de discursos y virus
discursivos, pensado para usarse desde un CLI de agentes (Claude Code).
El análisis lo hace quien practica; el tutor pregunta, un script corrige lo
verificable y una segunda lectura independiente da con qué comparar.

Nació como "Tribunal de Ideas" (fiscal, jurados y juez). Del tribunal quedan
el fiscal, como abogado del diablo, y el código del marco.

## Tres formas de usarlo

- **Con Claude:** instalar la skill `dist/tutor-discursos.skill` (se arma con `npm run build:skill`) y decir "practiquemos".
- **Tablero de Discursos:** una página con el tablero de fichas, las derivas y la bitácora de prácticas. Su fuente está en `artifact/`; la lógica la toma de `src/` con `npm run build:web`.
- **Desde un CLI de agentes:** abrirlo en esta carpeta; usa `.claude/`.

## Uso desde el CLI

Abrir el CLI en esta carpeta y decir "practiquemos" o contar una situación.
Requiere Node 20 o superior. No hace falta instalar nada para practicar.

## Qué hay

| Ruta | Qué es |
| --- | --- |
| `.claude/skills/tutor-discursos/` | El tutor: procedimiento, banco de escenas y script |
| `.claude/skills/escena-tribunal/` | Entrevista que arma la escena |
| `.claude/skills/marco-discursos/` | El marco y el formato del análisis |
| `.claude/agents/segunda-lectura.md` | Lector independiente, no ve la respuesta de quien practica |
| `.claude/agents/fiscal.md` | Contradice la lectura de quien practica |
| `src/marco/` | Cuadro, demandas, pasaje a virus, derivas, giro, validación y rutas |
| `.claude/skills/marco-discursos/referencia.md` | De dónde sale cada parte del marco |
| `src/tribunal/` | Validación de análisis, comparación lugar por lugar y progreso |
| `practicas/` | Registro personal. No se versiona |

`scripts/marco.mjs` se genera desde `src/` con `npm run build:cli`. No se edita a mano.

## Regla del marco

Se lee la estructura, no la intención. Lo que se analiza es el discurso, no la persona.

## Fuente

La lógica de discursos, virus y derivas es enseñanza de José Luis Parise, escuela E.D.I.P.O. (edipo.org), apoyada en los cuatro discursos de Lacan. `.claude/skills/marco-discursos/referencia.md` separa qué viene de esa enseñanza, qué de Lacan y qué se agregó acá.

## Desarrollo

```bash
npm install
npm test
npm run typecheck
npm run build:cli
```

## Deuda conocida

- `src/tribunal/conteo.ts` (conteo de votos y revisión del juez) quedó sin uso
  al pasar de tribunal a tutor. Está testeado; borrarlo si el tribunal no vuelve.
- El estafatonto moderno (`a/$ → S2/S1`) figura en el material y el script lo rechaza.
- Los giros peirceanos del material no están incorporados.
- Queda abierto quién enuncia en la segunda deriva.
- La lectura de referencia de la escena 4 del banco (el plato) no fue revisada.
- En el JSON, el objeto con los cuatro casilleros se sigue llamando `lugares`.
