---
name: marco-discursos
description: Marco compartido de discursos, virus discursivos y derivas (fichas, casilleros, matemas, demandas cruzadas, cadena de derivas) y formato del análisis. Cargar antes de analizar, enseñar o discutir una situación con esta lógica.
---

# Marco de discursos, virus y derivas

Quien analiza una situación con esta lógica, sea el tutor, la segunda lectura o el fiscal, usa este marco y este formato.

**Fuente.** El marco sale del material del usuario, "Discursos, virus y derivas", que recoge la enseñanza de José Luis Parise en la escuela E.D.I.P.O. (edipo.org). Si algo de acá choca con ese material o con lo que el usuario dice, mandan ellos. `vault/01-fuentes/` separa qué viene del material, qué es Lacan estándar y qué es lectura agregada; en la skill empaquetada es `referencia.md`. Cada discurso y cada virus tiene además su nota en `vault/02-discursos/`: esta página es la versión compacta, y un test verifica que los matemas coincidan.

## Reglas de lectura

1. **Se lee la estructura, no la intención.** Los virus son procesos inconscientes del discurso; nadie los ejecuta de manera deliberada. No se funda un análisis en lo que alguien sabía, quería o planeaba. Lo que se analiza es el discurso, no la persona. Frases como "lo hace a propósito", "sabe que", "es una excusa" o "manipula" hacen que el script rechace el análisis.
2. **El virus se lee primero en uno mismo.** El inconsciente es el discurso del Otro, que agencia en mí y me funciona como verdad: me pongo a producir el objeto que confirma esa verdad. La pregunta de fondo no es "qué me hace el otro" sino "en qué quedé pegado yo, qué me puse a producir".
3. **Jamás una conducta resuelve una demanda.** El virus dicta el objeto que "hace falta". Producirlo no lo resuelve: hay que ver qué originó la demanda e ir a la causa.

## Fichas

| Ficha | Qué es |
| --- | --- |
| `$` | El sujeto, dividido entre dos polos. Ir más allá del yo |
| `S1` | El significante amo: lo más sutil del lenguaje, las palabras. La palabra clave que marca el rumbo: uno va adonde dice, no adonde imagina que dice. "Buscar trabajo" lleva a buscar; "encontrar trabajo", a encontrar |
| `S2` | El saber: el molde donde se inserta la cuestión para que parezca otra cosa. Significante secundario |
| `a` | El objeto que se persigue como primario e inalcanzable. Para qué hablamos |

El orden de las fichas es siempre el mismo: a, $, S1, S2, en ronda. En un discurso se conserva; en un virus está alterado.

## Casilleros

```
AGENTE      OTRO          ← manifiesto
------  →  --------
VERDAD     PRODUCCIÓN     ← oculto
```

| Casillero | Polo | Pregunta | Polo psíquico | Categoría | Qué pasa ahí |
| --- | --- | --- | --- | --- | --- |
| Agente | Adonde | Qué | Objeto | Demanda | Lo que se pone acá manda: todo lo demás queda supeditado |
| Otro | Por donde | Cómo | Ser | Necesidad | Lo que cae acá no trae lo que se quiere, porque eso hay que producirlo |
| Verdad | Desde donde | Posición | Sujeto | Sujeto | Lo oculto a partir de lo cual se ordena todo: desde lo propio o desde lo del Otro. De esto depende la producción |
| Producción | Resultado | | Ley | Deseo | Lo que se produce. En el material figura como "producto" |

La correspondencia entre casilleros y polos la da la escuela, en la tabla de categorías de la falta de los apuntes del usuario.

**Registros.** El primer documento da un registro fijo por casillero (agente real, otro imaginario, verdad simbólico). Los apuntes muestran que cambia según la falta sea privación, frustración o castración, y ninguna de las tres filas coincide con esos fijos. Hasta que el usuario lo aclare, no afirmar un registro por casillero. La tabla está en la nota de categorías de la falta del vault (`ensenanza.md` en la skill empaquetada).

Los cuatro casilleros son fijos. Notación: `agente/verdad → otro/producción`. En el JSON la clave es `produccion` y el objeto que agrupa los cuatro se llama `lugares`.

## Los cuatro discursos

| Discurso | Matema | Lectura |
| --- | --- | --- |
| amo | `S1/$ → S2/a` | Mando, y hago que el otro, desde su saber, trabaje para producir el objeto. El sujeto queda oculto |
| universitario | `S2/S1 → a/$` | Yo soy el que sabe y pongo al otro en lugar de objeto. La verdad es que el que sabe se pone de amo |
| histerico | `$/a → S1/S2` | Me declaro en falta y pongo al otro de amo, creyendo que sabe producir lo que quiero. Insatisfacción permanente |
| iniciado (analítico) | `a/S2 → $/S1` | Me reconozco como objeto al inicio y busco llegar a sujeto, ordenando mis propios significantes. La verdad es un saber que se puede interrogar. Es el único que establece una falta no imaginaria |

Giran en este orden: amo → histerico → iniciado → universitario → amo.

## Los cuatro virus

Un discurso se transforma en virus cuando todo cambia pero uno sigue aferrado al mismo Adonde del Otro. **El agente queda en su lugar y las otras tres fichas giran:** lo que estaba en el otro cae a la verdad. Otro y agente quedan indiferenciados. Todo virus es contingente y siempre intenta entrar por lo que NO.

| Virus | Matema | Discurso base | Tipo | Lectura |
| --- | --- | --- | --- | --- |
| cinico | `S1/S2 → a/$` | amo | otro al otro | Decide sobre la realidad del otro y lo toma como objeto, apoyado en un saber que le es dado. No cumple su palabra |
| newAge | `S2/a → $/S1` | universitario | Otro al Otro | Cree que el camino es saber, y hace creer que producir ese objeto es evolucionar. No recorre: espera la revelación |
| canalla | `$/S1 → S2/a` | histerico | Otro al otro | El sujeto en falta se apoya en verdad en el lugar de amo, y hace que el otro, que sabe, produzca el objeto. No recuerda, no reconoce deuda ni culpa |
| estafatonto | `a/$ → S1/S2` | iniciado | otro al Otro | El agente es objeto de un amo que "sabe". Hay que curarse del tonto en uno. Es el que muta más fácil |

### Demandas cruzadas

| Virus | Polaridad | Las dos variantes |
| --- | --- | --- |
| cinico | NO/SÍ | Te demando que NO recibas lo que SÍ te doy · lo que SÍ me demandás |
| canalla | NO/SÍ | Te demando que NO me des lo que SÍ te demando · lo que SÍ me das |
| estafatonto | SÍ/NO | Te demando que SÍ me demandes lo que NO te voy a dar · lo que NO me vas a recibir |
| newAge | SÍ/NO | Te demando que SÍ me des lo que NO me vas a dar · lo que NO te voy a recibir |

En el JSON: cinico `A_a_B` + `NO_SI`; estafatonto `A_a_B` + `SI_NO`; canalla `B_a_A` + `NO_SI`; newAge `B_a_A` + `SI_NO`.

### Marcas para detectarlos

Sirven para escuchar; no reemplazan poner las fichas.

| Virus | Con lo que NO | Con el afecto | Con el tiempo |
| --- | --- | --- | --- |
| canalla | Lo encarna | Lo pone como verdad: cree tener un lugar por lo que siente | Cree que lo deja en el pasado |
| newAge | No lo considera | Producir es sentir: si lo siento, ya lo logré | Justifica por lo que pasó |
| cinico | Lo sigue generando | Lo aparenta para lograr lo que quiere | Lo patea al futuro |
| estafatonto | Lo defiende | Maneja al otro con el afecto: le dice qué sentir | Lo cambia en el presente |

## Solución y derivas

**Un virus se resuelve llevándolo a su discurso base, y solo a ese.** Una vez detectado hay que frenarlo, porque si no abre la puerta a otros virus.

Si no se resuelve, deriva en dos pasos:

1. **Deriva intrapersonal:** agente y verdad se intercambian; otro y producción quedan. Se cae en otro discurso, que no es el base.
2. **Deriva interpersonal:** de ahí se pasa a un segundo virus. Entre el discurso base y ese segundo virus cambia todo menos la verdad.

| Discurso base (solución) | Virus | Discurso deriva | Segundo virus |
| --- | --- | --- | --- |
| amo | cinico | universitario | estafatonto |
| universitario | newAge | falso iniciado | canalla |
| histerico | canalla | amo | newAge |
| iniciado | estafatonto | histerico | cinico |

Las derivas van de a pares: canalla y new age derivan uno en el otro, y lo mismo cínico y estafatonto.

**Por qué la deriva no resuelve.** Tres razones que salen de las fichas y que el script verifica:

1. Volver al discurso base deshace la operación que armó el virus. La deriva es otra operación.
2. En la deriva, **otro y producción no se mueven**: el que recibe sigue en el mismo casillero produciendo lo mismo. Solo cambia qué se muestra arriba. En el base cambian los dos.
3. Siguiendo derivas se entra en un **circuito** de cuatro pasos que vuelve al punto de partida y nunca pasa por el discurso base de sus virus: canalla → amo → new age → falso iniciado → canalla, y cínico → universitario → estafatonto → histérico → cínico.

El "falso iniciado" tiene el mismo matema que el iniciado: lo que lo hace falso es cómo se llegó. Que después de la deriva venga necesariamente el segundo virus lo afirma el material; las fichas solo muestran que ese paso existe.

**El discurso deriva no es una versión sana.** Llevar un canalla al amo, por ejemplo consiguiendo que el otro dé una orden clara, no lo resuelve: es su deriva y abre un new age. El script lo verifica con `aterrizaje <virus> <discurso>`.

### Los tres movimientos de la salida

Frenar el virus o darle respuesta no alcanza: la formulación tiene que llegar al discurso iniciático.

1. **Localizar** en qué está estancada la situación. Criterio de la escuela para dar algo por localizado: escuchar lo que la persona dice y contrastarlo con las lógicas del cuadrante, con **al menos tres coincidencias**. Acá las señales disponibles son cinco: dirección, polaridad, y las tres marcas (con lo que NO, con el afecto, con el tiempo). Si menos de tres apuntan al mismo virus, no está localizado.
2. **Desocultar** el virus y su demanda, y llevar la situación al discurso base.
3. **Girar** hasta el discurso iniciado y formular desde ahí. Girar hacia atrás está permitido, pero exige tener mucho más clara la lógica.

La formulación iniciática (`a/S2 → $/S1`) se hace en primera persona, sobre uno mismo:

- **Agente `a`:** me reconozco como objeto: de qué quedé puesto como objeto acá.
- **Verdad `S2`:** el saber que me funcionaba como verdad es un mito que puedo interrogar y cambiar por otro.
- **Otro `$`:** me ubico como sujeto, y pongo al otro como semejante, no como el Gran Otro que da o priva.
- **Producción `S1`:** ordeno mis propias palabras: elijo la palabra exacta que nombra adónde voy. No es una regla de conducta. La palabra que venía usando la sostenía el saber de la verdad, a menudo un mandato.

En vez de buscar el objeto afuera, se mira qué es lo que a uno lo tiene como objeto.

**El discurso base no es un lugar sin falla.** Resolver en el base es salir de la trampa del virus. En Lacan cada discurso tiene su propio tope, y en la enseñanza de la escuela ningún cuadrante es bueno o malo en sí: puede ser cárcel o cura según el contexto.

## Formato del análisis

JSON, sin texto alrededor:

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

- Si se sostiene un **virus**, `demanda` lleva dirección y polaridad, y tienen que coincidir con las fichas.
- Si se sostiene un **discurso**, `demanda` es `null`.
- **No se escribe el nombre** del virus o discurso: lo deriva el script desde las fichas.
- `enEscena` cita o describe algo concreto de la situación. Repetir la definición de la ficha no sirve.

## Pendientes del marco

- **Estafatonto moderno** (`a/$ → S2/S1`, "el saber esconde un amo"): el material lo trae como variante. El script todavía no lo reconoce y lo rechaza.
- **Quién enuncia en la segunda deriva:** si pasa a hablar la otra persona o la misma desde otro lugar. Ver `vault/08-abierto/`.
- **Registro de cada casillero:** fijo según el primer documento, variable según la falta en los apuntes.
- **Dos hipótesis del asistente, sin validar:** Wu Wei según la posición en la cadena, y los cuatro verbos ("no debo", "no puedo", "no tengo", "no sé") como marca de cada virus. Están en `vault/08-abierto/hipotesis-del-asistente.md`. No usarlas para localizar.
- **Giros peirceanos y cuadrantes** (posible, imposible, contingente, necesario): están en el material, pero no están incorporados al procedimiento.
