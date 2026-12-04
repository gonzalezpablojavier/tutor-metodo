# Tutor de discursos y virus

Un tutor para aprender a leer situaciones con la lógica de discursos y virus
discursivos, pensado para usarse desde un CLI de agentes (Claude Code).
El análisis lo hace quien practica; el tutor pregunta, un script corrige lo
verificable y una segunda lectura independiente da con qué comparar.

Nació como "Tribunal de Ideas" (fiscal, jurados y juez). Del tribunal quedan
el fiscal, como abogado del diablo, y el código del marco.

## Uso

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
| `src/marco/` | Cuadro, 2×2, vecino, inversión, giro, validación y rutas |
| `src/tribunal/` | Validación de análisis, comparación lugar por lugar y progreso |
| `practicas/` | Registro personal. No se versiona |

`scripts/marco.mjs` se genera desde `src/` con `npm run build:cli`. No se edita a mano.

## Regla del marco

Se lee la estructura, no la intención. Lo que se analiza es el discurso, no la persona.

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
- La lectura de los lugares como demanda es una hipótesis sin validar contra el material.
- La lectura de referencia de la escena 4 del banco (el plato) no fue revisada.
- En el JSON, el objeto con los cuatro casilleros se sigue llamando `lugares`.
