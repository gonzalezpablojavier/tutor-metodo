---
tipo: procedimiento
fuentes: [material, asistente]
estado: lectura
---

# Leer una escena

Cómo se pasa de una escena a cuatro fichas en cuatro casilleros. El orden y las preguntas son armado del asistente con quien practica; lo que se pone en cada casillero es de la escuela. El procedimiento operativo completo, con niveles y pistas, es la skill del tutor: `.claude/skills/tutor-discursos/SKILL.md`.

**Quien practica hace la lectura.** Quien acompaña pregunta, el script corrige lo verificable y una segunda lectura independiente da con qué comparar.

## 1. Dos preguntas de entrada

Solo si se sospecha un virus. Arman la demanda.

1. **Dirección.** Nombrar el objeto y preguntar quién se lo daría a quién: "el regalo va de ___ a ___".
2. **Polaridad, en dos partes.** "Lo que se dice en voz alta, ¿es un sí o un no?" y después "lo que aparece más tarde, ¿qué dice?". No preguntar "¿se prohíbe o se exige?": confunde.

No se pide nombrar el virus: el nombre sale del script cuando están las cuatro fichas.

## 2. Los cuatro casilleros, uno por turno

| Casillero | Qué preguntar |
| --- | --- |
| Agente, el Adonde | Lo que manda en la situación. "¿Qué ficha ponés? Contame por qué en una frase." |
| Otro, el Por donde | El lugar donde queda puesto el que recibe. "Después de escucharlo, ¿qué le toca hacer?" |
| Producción, el Resultado | Lo que la situación produce. No "qué se ve al final" sino "qué quedó producido, aunque nadie lo nombre" |
| Verdad, el Desde donde | Suele quedar por descarte. Entonces: "decime lo tapado como una frase, como si se dijera en voz alta" |

Recordar en cada paso qué fichas quedan. Pistas, de menor a mayor: qué significa el casillero; una pregunta sobre la situación; las fichas que quedan, como opciones.

Las preguntas son concretas y con formato de respuesta. Si la persona no entiende, la pregunta estaba mal hecha: se reformula, no se repite.

## 3. Validar

`node scripts/marco.mjs validar < lectura.json`. Tres rechazos posibles: ficha desconocida, ficha repetida, o cuatro fichas que no forman ninguno de los ocho matemas. Recién acá se dice qué virus o discurso forman.

## 4. Contrastar con las marcas

Con el nombre a la vista, preguntar una por una por [[marcas-de-los-virus|las marcas]]: qué hace con lo que NO, con el afecto y con el tiempo. Contar coincidencias sobre cinco señales. Con menos de tres, no está localizado.

## 5. Segunda lectura y comparación

Un lector que no vio la lectura de quien practica lee la misma escena. Se compara casillero por casillero: coincide o difiere. Por cada diferencia: mostrar el porqué de la otra lectura, preguntar "¿la mantenés o la cambiás?", y aceptar lo que decida. Si mantiene la suya con un hecho de la situación, es una lectura válida.

Opcional: un fiscal que ataque la lectura.

## 6. Discurso base, cadena y salida

Decir cuál es el discurso base, mostrar la cadena de [[derivas-y-circuitos|derivas]] y preguntar si reconoce alguna en lo que ya pasó. Después, [[salida-en-tres-movimientos|la salida]].

## Si es un discurso y no un virus

No hay dirección ni polaridad. Que no haya cruce entre lo dicho y lo que pasa después es justamente la señal. Ejemplo: [[caso-un-jefe-en-discurso-de-amo|un jefe en discurso de amo]].

## Formato

```json
{
  "demanda": { "direccion": "A_a_B", "polaridad": "SI_NO" },
  "lugares": {
    "agente":     { "ficha": "a",  "enEscena": "qué es en esta situación", "porQue": "por qué esa ficha va ahí" },
    "verdad":     { "ficha": "$",  "enEscena": "...", "porQue": "..." },
    "otro":       { "ficha": "S1", "enEscena": "...", "porQue": "..." },
    "produccion": { "ficha": "S2", "enEscena": "...", "porQue": "..." }
  }
}
```

Si se sostiene un discurso, `demanda` es `null`. No se escribe el nombre de la estructura: lo deriva el script.

## Relacionado

- [[armar-una-escena]]
- [[casilleros]]
- [[demandas-cruzadas]]
- [[marcas-de-los-virus]]
- [[salida-en-tres-movimientos]]
- [[como-trabaja-el-tutor]]
