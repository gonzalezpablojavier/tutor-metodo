# Tutor del Método

Un tutor basado en la enseñanza de José Luis Parise (E.D.I.P.O.), tal como está
en el material y los apuntes de quien lo usa. Cuatro modos: leer un discurso o
un virus, acompañar un resultado por los 11 pasos, preparar una negociación con
Wu Wei y estudiar un concepto. Pensado para Claude y para un CLI de agentes.
El trabajo lo hace quien practica; el tutor pregunta, un script corrige lo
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
| `vault/` | El conocimiento: notas enlazadas sobre discursos, virus, el Método, cómo se razona cada herramienta, ejemplos y preguntas abiertas. Empezar por `vault/00-INICIO.md`. Se abre como vault de Obsidian |
| `CLAUDE.md` | Cómo arranca una sesión nueva y qué reglas sigue |
| `vault/00-COMO-ALIMENTAR.md` | Cómo sumar conocimiento al vault sin romperlo |
| `.claude/skills/alimentar-vault/` | El mismo procedimiento, para el asistente |
| `.claude/skills/tutor-discursos/` | El tutor: procedimiento y script. El nombre de la carpeta quedó de cuando solo cubría discursos |
| `.claude/skills/marco-discursos/` | El marco compacto y el formato del análisis |
| `.claude/skills/escena-tribunal/` | Entrevista que arma la escena |
| `.claude/agents/` | Segunda lectura independiente y fiscal |
| `src/marco/` | Cuadro, demandas, pasaje a virus, derivas, giro, validación y rutas |
| `src/ensenanza/` | Polos, registros según la falta, Wu Wei, paradigmas y los 11 pasos, como datos |
| `src/vault/` | Revisión del vault y armado de la skill desde las notas |
| `src/tribunal/` | Validación de análisis, comparación lugar por lugar y progreso |
| `artifact/` | Fuente del Tablero de Discursos |
| `practicas/` | Registro personal. No se versiona |

El vault es la única fuente de conocimiento. La skill empaquetada lleva una copia aplanada que arma `npm run build:skill`; no se edita a mano.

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
