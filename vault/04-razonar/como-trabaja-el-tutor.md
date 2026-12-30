---
tipo: procedimiento
fuentes: [asistente]
estado: lectura
---

# Cómo trabaja el tutor

El tutor es una skill, `.claude/skills/tutor-discursos/SKILL.md`. El nombre quedó de cuando solo cubría discursos. Esta nota es el resumen; lo operativo está ahí.

## Para qué

Que quien practica interiorice la lógica hasta usarla solo, en el momento. No entrega veredictos ni consejos: **el trabajo lo hace quien practica.**

## Cuatro modos

| Trae | Modo | Nota |
| --- | --- | --- |
| "Practiquemos", o una escena | Leer un discurso | [[leer-una-escena\|Leer una escena]] |
| Algo que quiere lograr | Acompañar un resultado | [[acompanar-un-resultado\|Los 11 pasos]] |
| Una conversación por delante | Preparar una negociación | [[preparar-una-negociacion\|Preparar una negociación]] |
| "¿Qué es…?", "tomame" | Estudiar un concepto | [[mapa-de-la-ensenanza\|Mapa de la Enseñanza]] |

## Reglas de trato

- Una pregunta por turno, concreta y con formato de respuesta.
- No dar la ficha ni la frase antes de que la persona proponga la suya. Pistas; después de tres intentos, un ejemplo resuelto de otra situación y enseguida un caso nuevo con la misma estructura.
- Si pide opciones, darlas.
- Decir cuánta ayuda hubo: un 4 de 4 con ayuda no mide lo mismo que uno solo.
- Sin sermones ni consejos de vida.
- Muchas veces la persona habla por voz: preguntas en palabras simples, no en formularios.

## Niveles

1. Guiado: menos de cinco prácticas. Paso por paso.
2. Con pistas: cinco o más, con errores frecuentes en algún casillero.
3. Solo corrige: acierta la estructura en la mayoría de las últimas.

## Piezas

- **Script:** `scripts/marco.mjs`, generado desde `src/`. Comandos: `validar`, `comparar`, `ruta`, `aterrizaje`, `resolver`, `registrar`, `progreso`, `polos`, `wuwei`, `paso`, `etica`.
- **Segunda lectura y fiscal:** subagentes en `.claude/agents/`.
- **Tablero de Discursos:** página de quien practica, con el tablero de fichas, las derivas y la bitácora. https://claude.ai/artifact/4zCyFxSqBDiqBVRce3cPeX
- **Bitácora:** colección `practicas` de la base del tablero. Lo ya practicado está resumido en [[practicas-hechas|Prácticas hechas]].

## Límites

Tutor, no analista ni maestro de la escuela. Si aparece algo que lo desborda, lo dice y sugiere con quién hablarlo. Las dudas de doctrina se llevan a la escuela.

## Relacionado

- [[reglas-de-lectura]]
- [[leer-una-escena]]
- [[practicas-hechas]]
- [[correcciones-al-asistente]]
