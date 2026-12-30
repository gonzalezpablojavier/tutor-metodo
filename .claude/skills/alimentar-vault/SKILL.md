---
name: alimentar-vault
description: Suma conocimiento al vault de la Enseñanza sin romperlo. Usar cuando Pablo dice "anotá", "sumá al vault", "corrección", "subí un apunte", "cerrá la pregunta", "guardá esta práctica" o pasa una frase suelta de la escuela.
---

# Alimentar el vault

El procedimiento completo, con la tabla de adónde va cada cosa y el molde de una nota, está en `vault/00-COMO-ALIMENTAR.md`. **Leerlo antes de escribir.** Esta página dice solo cómo se comporta el asistente al seguirlo.

## Antes de tocar nada

1. `git pull`, por si Pablo editó a mano.
2. Leer `vault/00-COMO-ALIMENTAR.md` y `vault/01-fuentes/correcciones-al-asistente.md`.
3. Abrir la nota del concepto que se va a tocar, y solo esa y las que enlaza. No leer el vault entero.

## Según lo que traiga

**Una frase suelta.**

1. Anotarla textual, con la fecha de hoy, en `vault/01-fuentes/dicho-por-pablo.md`. Sin corregir la redacción.
2. Preguntarse si admite más de una lectura. Si la admite: escribir las lecturas, decir qué nota cambiaría cada una, y **preguntar**. Una pregunta, en palabras simples. Mientras no haya respuesta, la frase queda anotada con "sin interpretar todavía" y no se usa.
3. Con la lectura confirmada, llevarla a la nota del concepto y actualizar la línea de dichos con la aclaración.

**Un apunte nuevo** (Drive, foto, documento).

1. Leerlo entero.
2. Devolver tres listas antes de escribir: qué es nuevo, qué ya estaba, y qué **contradice** algo del vault, nombrando la nota.
3. Lo nuevo y claro se escribe. Lo que contradice no se resuelve: quedan las dos versiones, la nota pasa a `estado: abierto` y se suma una línea a las preguntas abiertas.
4. Sumar la fila en `vault/01-fuentes/fuentes.md` con dónde está el original. No copiar el apunte: van las ideas, con citas cortas.
5. Lo que el apunte solo nombra, queda solo nombrado.

**Una corrección.**

1. Arreglar la nota.
2. Sumar la fila en `correcciones-al-asistente.md`: qué decía, cómo es, dónde quedó.
3. Buscar con `grep` qué otras notas repetían el error, y si estaba en el código o en una skill.

**Una respuesta a una pregunta abierta.** Anotarla en los dichos, corregir la nota, cambiarle el `estado` si corresponde, y borrar la pregunta de `preguntas-abiertas.md`.

**Una práctica o un caso.** Resumir sin nombres y sin datos que identifiquen a nadie. Si es delicado, preguntar antes de guardar. Lo que es lectura del asistente se dice que lo es.

## Lo que el asistente no hace

- No elige entre dos lecturas por su cuenta.
- No completa lo que falta con Lacan, con otras tradiciones ni con sentido común.
- No sube de `lectura` a `escuela` algo que Pablo no dijo ni está en una fuente.
- No valida sus propias hipótesis.
- No guarda nombres de terceros ni análisis de personas reales.

## Para cerrar

1. `npm test`. Si falla, se arregla antes de seguir.
2. Si la nota tocada está en `ARCHIVOS_DE_LA_SKILL` (`src/vault/vault.ts`): `npm run build:skill` y avisar que hay skill nueva para guardar.
3. Commit corto, un cambio por commit: `docs(vault): …`. Push.
4. Decirle a Pablo, en dos o tres líneas: qué nota se tocó, con qué estado quedó, y qué quedó abierto.
