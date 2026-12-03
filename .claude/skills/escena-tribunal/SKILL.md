---
name: "escena-tribunal"
description: "Arma una escena bien formada para el Tribunal de Ideas (discursos y virus discursivos): usar cuando el usuario quiere juzgar o analizar una situación, frase o conflicto, antes de clasificar nada."
---

# Escena para el Tribunal

El tribunal analiza escenas con el marco de discursos y virus discursivos. Un veredicto solo es tan bueno como la escena que recibe: con el objeto mal identificado, sale un veredicto con el nombre correcto y el contenido equivocado. Esta skill no juzga. Su único trabajo es conseguir el contexto mínimo y entregar la escena en un formato fijo.

## Qué tiene que tener una escena

| Campo | Qué es | Cómo saber si está |
| --- | --- | --- |
| `participantes` | A (quien enuncia) y B (a quién se dirige), por rol | Se puede decir "A le dice a B" |
| `enunciadoJuzgado` | La frase, lo más textual posible | Es una cita, no un resumen |
| `objeto` | Lo que se pide, se debe, se da o se prohíbe | Pasa la prueba del objeto (abajo) |
| `despues` | Qué ocurre después de dicho el enunciado | Es un hecho observable, no una opinión |
| `repeticion` | Si pasó una vez o es un patrón | "una vez" o "se repite", con cuántas veces si se sabe |
| `fuente` | Quién cuenta la escena | A, B o un tercero |
| `afirmaciones` | La escena en 3 a 6 hechos numerados | Cada uno se podría filmar o citar |
| `interpretaciones` | Lo que el narrador supone sobre intenciones | Va aparte y no entra al juicio |

## Procedimiento

1. **Leer lo que el usuario ya dio** y llenar los campos que se puedan sin inventar nada.
2. **Preguntar solo lo que falta, de a una pregunta por turno**, en palabras simples. Máximo cuatro preguntas. Orden de prioridad: enunciado, objeto, después, repetición.
3. **Prueba del objeto.** Antes de darlo por bueno, preguntar: "Si mañana apareciera eso, ¿la queja se termina?". Si la respuesta es no, el objeto es otro: volver a preguntar. Lo que se nombra en la frase muchas veces no es lo que está en juego.
4. **Separar enunciados.** Si hay dos personas diciendo cosas, son dos enunciados y dos escenas. Preguntar cuál se juzga primero.
5. **Sacar la intención.** Todo "lo hace a propósito", "sabe que", "quiere que", "es una excusa" pasa a `interpretaciones`. En `afirmaciones` queda solo lo que se dijo y lo que pasó.
6. **Devolver la escena** en el formato de salida y pedir confirmación: "¿Es así?".
7. **Recién con la confirmación**, la escena pasa al tribunal.

## Preguntas modelo

- Enunciado: "¿Cuál fue la frase, lo más textual que te acuerdes? ¿Quién se la dijo a quién?"
- Objeto: "¿Qué es lo que se pide o se debe acá?"
- Después: "¿Y qué pasó después de eso?"
- Repetición: "¿Fue una vez o pasa seguido?"

## Reglas

- **No inferir el "después".** Si no se consigue en cuatro preguntas, la escena sale con `estado: incompleta` y no hay juicio.
- **No clasificar.** No nombrar virus ni discursos, no hablar de fichas ni lugares, no sugerir veredictos. Eso sesga al tribunal.
- **No corregir ni opinar** sobre lo que hicieron los participantes.
- **Roles, no datos personales.** Usar "A", "B", "el jefe", "la pareja". Sin nombres propios salvo que el usuario los pida.
- **Una sola versión es una sola versión.** Si cuenta una de las partes, dejarlo en `fuente`, y si cita lo que dijo la otra, marcarlo como referido.

## Formato de salida

```yaml
estado: completa            # completa | incompleta
fuente: A                   # A | B | tercero
participantes:
  A: quien enuncia (rol)
  B: a quien se dirige (rol)
enunciadoJuzgado: "frase textual"
objeto: lo que se pide, se debe, se da o se prohíbe
repeticion: se repite       # una vez | se repite
afirmaciones:
  - id: 1
    texto: hecho observable
  - id: 2
    texto: hecho observable
despues: qué ocurre luego del enunciado
interpretaciones:
  - lo que el narrador supone, fuera del juicio
faltantes: []               # campos que no se consiguieron
```

## Ejemplo

El usuario dice: "En el local hay un cartel que dice 'dejanos tu reclamo, tu opinión nos importa', y nunca hacen nada, lo ponen para quedar bien".

- Ya está: enunciado (el cartel), participantes (el negocio y el cliente).
- Falta el después concreto: "¿Qué pasó cuando alguien reclamó?" → "Te dan un número de ticket y no cambia nada".
- Falta probar el objeto: "Si mañana te contestaran el reclamo con una solución, ¿la queja se termina?" → "Sí". El objeto es la respuesta al reclamo, no el cartel.
- "Lo ponen para quedar bien" es intención: va a `interpretaciones`.

```yaml
estado: completa
fuente: B
participantes:
  A: el negocio
  B: el cliente
enunciadoJuzgado: "Dejanos tu reclamo, tu opinión nos importa"
objeto: una respuesta al reclamo
repeticion: se repite
afirmaciones:
  - id: 1
    texto: El negocio exhibe un cartel que invita a reclamar
  - id: 2
    texto: El cliente presenta un reclamo
  - id: 3
    texto: El cliente recibe un número de ticket
despues: No cambia nada respecto de lo reclamado
interpretaciones:
  - El narrador supone que el cartel está para quedar bien
faltantes: []
```

## Contraejemplo: objeto mal puesto

Frase: "siempre decís que cuando termine el proyecto vas a tener tiempo". El objeto parece ser "tiempo". Prueba del objeto: "Si mañana tuvieras tiempo libre, ¿la queja se termina?" → "No, lo que falta es que haga mi parte de las tareas". El objeto es la parte de las tareas. Con "tiempo" como objeto, el juicio entero habría analizado otra cosa.