---
tipo: procedimiento
fuentes: [asistente]
estado: lectura
---

# Cómo alimentar el vault

Guía para sumar conocimiento sin romper lo que ya hay. Sirve para quien practica, editando a mano, y para el asistente, que la sigue cuando se le pide "anotá esto". Volver al [[00-INICIO|inicio]].

## La regla que ordena todo

**Primero textual, después se pregunta, y recién después se interpreta.**

Los errores de [[correcciones-al-asistente|Correcciones al asistente]] tienen la misma causa: una frase que admitía dos lecturas, y se eligió la que sonaba mejor. Por eso todo lo que entra pasa primero, tal cual se dijo y con fecha, por [[dicho-por-pablo|Dicho por Pablo]] o por [[fuentes|Fuentes]].

## Qué entra y adónde va

| Qué traés | Dónde se anota primero | Después | `fuentes` | `estado` |
| --- | --- | --- | --- | --- |
| Una frase suelta de la escuela o de una clase | [[dicho-por-pablo\|Dicho por Pablo]], textual y con fecha | A la nota del concepto, cuando esté clara | `pablo` | `escuela` |
| Un apunte nuevo, en Drive, foto o documento | Una fila en [[fuentes\|Fuentes]], con dónde está | A las notas de cada concepto que toque | `apuntes` | `escuela` |
| Una corrección a algo que dice el vault | Se arregla la nota | Una fila en [[correcciones-al-asistente\|Correcciones al asistente]] | la que corresponda | `escuela` |
| La respuesta a una pregunta abierta | [[dicho-por-pablo\|Dicho por Pablo]] | Se corrige la nota y se borra de [[preguntas-abiertas\|Preguntas abiertas]] | `pablo` | `escuela` |
| Dos fuentes que se contradicen | Las dos versiones, en la nota del concepto | Una línea en [[preguntas-abiertas\|Preguntas abiertas]] | las dos | `abierto` |
| Una práctica terminada | [[practicas-hechas\|Prácticas hechas]] | La bitácora del tablero, si se usó el tutor | `pablo`, `asistente` | `lectura` |
| Un caso real | Nota nueva en `05-ejemplos/`, llamada `caso-…` | Se enlaza desde el inicio | `pablo`, `asistente` | `lectura` o `abierto` |
| Un ejemplo visto en la escuela | [[dicho-por-pablo\|Dicho por Pablo]], textual | Nota en `05-ejemplos/`, llamada `ejemplo-…`, enlazada desde el discurso o virus | `pablo` | `escuela` |
| Un ejemplo inventado | Nota en `05-ejemplos/`, o en la del concepto | | `asistente` | `lectura` |
| Algo de afuera de la escuela | Nota en `07-externo/`, con enlaces | | `externo` | `externo` |
| Un cruce o una idea del asistente | [[hipotesis-del-asistente\|Hipótesis del asistente]] | Si se valida, pasa a la nota del concepto y se borra de ahí | `asistente` | `hipotesis` |

## Paso a paso

1. **Anotar textual.** La frase como se dijo, con la fecha. Sin arreglarla.
2. **¿Admite más de una lectura?** Si sí, escribir las lecturas, decir qué cambia cada una, y preguntar. No seguir hasta tener la respuesta.
3. **Buscar si ya hay nota.** Por nombre en el [[00-INICIO|inicio]] o buscando la palabra en `vault/`. Si existe, se amplía. Si no, se crea.
4. **Escribir en la nota del concepto**, con la cabecera correcta. Si la nota mezcla fuentes, cada parte dice de dónde sale: "de los apuntes", "dicho por Pablo", "lectura del asistente".
5. **Enlazar.** Toda nota nueva tiene que estar enlazada desde otra. Si abre un tema, también desde el inicio.
6. **Revisar lo que arrastra.** ¿Contradice otra nota? ¿Cierra una pregunta abierta? ¿Vuelve falsa una hipótesis? ¿Cambia algo que está en el código?
7. **`npm test`.** Avisa de enlaces rotos, notas huérfanas, cabeceras mal puestas y matemas que no coinciden con el código.
8. **Commit corto y push.** Un cambio por commit, por ejemplo `docs(vault): el tiempo aiónico, dicho en clase`.

## Cuándo es nota nueva

- **Nota nueva:** un concepto con nombre propio en la escuela, una herramienta, un caso, o algo que en la nota actual ocuparía más de una pantalla.
- **Se amplía la que hay:** un matiz, un ejemplo, una frase más sobre lo mismo.
- **Una idea por nota.** Si al escribir aparecen dos, son dos notas enlazadas.

## El molde de una nota

```markdown
---
tipo: concepto
fuentes: [apuntes]
estado: escuela
---

# Título, como se dice en la escuela

Lo que dice, en pocas líneas. Citas cortas entre comillas.

## Lectura del asistente

Solo si hay, y siempre separada de lo anterior.

## Relacionado

- [[otra-nota]]
```

- **Nombre del archivo:** minúsculas, con guiones, sin tildes, y único en todo el vault. Las dos notas de arranque, que empiezan con `00-`, son la excepción.
- **`tipo`:** `concepto`, `discurso`, `virus`, `herramienta`, `procedimiento`, `ejemplo`, `fuente`, `registro`, `pregunta`, `contexto` o `indice`.
- **`fuentes`:** `material`, `apuntes`, `pablo`, `asistente`, `externo`. Una o varias.
- **`estado`:** `escuela`, `lectura`, `hipotesis`, `abierto` o `externo`. Es el de lo principal de la nota. Lo que agrega el asistente va en una sección aparte que lo diga, y se suma `asistente` a las fuentes.
- **Enlaces:** `[[nombre|texto]]`. Dentro de una tabla, `[[nombre\|texto]]`.

## Lo que no entra

- **Nombres de terceros.** Casos por rol: "el jefe", "la pareja". Ni datos del trabajo que identifiquen a alguien.
- **Análisis de personas reales**, conocidas o públicas.
- **Texto largo copiado** de libros o de los apuntes. Van las ideas ordenadas, citas cortas, y el enlace a donde está el original.
- **Relleno.** Si un apunte solo nombra algo, la nota dice que solo está nombrado.
- **Lectura del asistente disfrazada de doctrina.** Si no lo dijo la escuela ni quien practica, lleva `asistente` y `lectura`.

## Cuando lo que entra toca el código

Lo que se puede calcular vive en `src/` y tiene tests. Si un dato nuevo cambia un matema, una deriva, una tabla de Wu Wei o un paso:

1. Primero el test, con el dato nuevo.
2. Después el código.
3. Después la nota. Las de discursos y virus llevan el matema en la cabecera, y un test lo compara contra el código.

Ejemplo pendiente: si el estafatonto moderno resulta válido, entra primero como noveno matema en `src/marco/cuadro.ts`.

## Cuando lo que entra cambia el tutor

La skill empaquetada lleva una copia aplanada de parte del vault. La lista de qué notas van está en `src/vault/vault.ts`, en `ARCHIVOS_DE_LA_SKILL`.

- Si se editó una nota de esa lista: `npm run build:skill` y volver a guardar la skill.
- Si una nota nueva tiene que estar en el tutor: sumarla a esa lista, y después lo mismo.
- Si es solo para el vault: no hace falta nada.

## Cómo pedírselo al asistente

| Decís | El asistente hace |
| --- | --- |
| "Anotá: …" | Lo anota textual con fecha. Si tiene más de una lectura, pregunta. Después lo lleva a la nota y avisa cuál tocó |
| "Corrección: tal cosa no es así, es así" | Arregla la nota, suma la fila de corrección, y revisa qué más dependía de eso |
| "Subí un apunte nuevo, se llama tal" | Lo lee, dice qué es nuevo y qué ya estaba, marca lo que contradice, y pregunta antes de escribir lo dudoso |
| "La pregunta de tal cosa se responde así" | La anota, corrige la nota y la borra de las abiertas |
| "Guardá esta práctica" o "guardá este caso" | Lo resume sin nombres y pregunta antes si es delicado |
| "¿Qué falta?" | Lee las preguntas abiertas y las ordena por lo que más destraba |
| "Revisá el vault" | Corre la revisión y cuenta lo que encuentra |

Al terminar, el asistente dice en dos líneas qué nota tocó y qué quedó abierto, corre los tests y hace push.

## Si se edita a mano en Obsidian

1. `git pull` antes de empezar.
2. Editar o crear la nota con el molde de arriba.
3. `npm test`.
4. `git add vault`, `git commit -m "docs(vault): …"` y `git push`.

Si un test falla, el mensaje dice qué nota y por qué: enlace roto, nota huérfana, cabecera inválida o nombre repetido.

## Relacionado

- [[00-INICIO]]
- [[fuentes]]
- [[dicho-por-pablo]]
- [[correcciones-al-asistente]]
- [[preguntas-abiertas]]
- [[reglas-de-lectura]]
