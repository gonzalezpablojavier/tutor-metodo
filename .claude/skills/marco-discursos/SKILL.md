---
name: marco-discursos
description: Marco compartido de discursos y virus discursivos (lugares, fichas, cuadro de matemas, 2×2 de la demanda) y formato del análisis. Cargar antes de analizar, enseñar o discutir una escena con esta lógica.
---

# Marco de discursos y virus

Quien analiza una escena con esta lógica, sea el tutor, la segunda lectura o el fiscal, usa este marco y este formato.

## Regla de lectura

**Se lee la estructura, no la intención.** Los virus son procesos inconscientes del discurso entre las personas; nadie los ejecuta de manera deliberada. No se funda un análisis en lo que alguien sabía, quería o planeaba, ni se atribuye mala fe. Solo cuenta lo observable: qué se dice, qué pasa después y qué ficha queda en cada lugar. Lo que se analiza es el discurso, no la persona.

Frases como "lo hace a propósito", "sabe que", "quiere que", "es una excusa" o "manipula" hacen que el script rechace el análisis.

## Lugares y fichas

```
AGENTE      OTRO
------  →  --------
VERDAD     PRODUCTO
```

Notación: `agente/verdad → otro/producto`. Las fichas son `S1`, `S2`, `a` y `$`, una sola vez cada una.

Lectura de los lugares como demanda (hipótesis de trabajo, a validar contra el material):

- **Agente:** lo que se dice, la demanda explícita.
- **Verdad:** lo que la contradice, el hecho de signo opuesto, tapado.
- **Otro:** el lugar donde queda puesto B.
- **Producto:** lo que B se lleva, o lo que A extrae.

## El cuadro: los ocho matemas válidos

| Discurso | Matema | Virus vecino (mismo agente) | Matema | Virus por inversión |
| --- | --- | --- | --- | --- |
| amo | `S1/$ → S2/a` | cinico | `S1/S2 → a/$` | canalla |
| universitario | `S2/S1 → a/$` | newAge | `S2/a → $/S1` | cinico |
| histerico | `$/a → S1/S2` | canalla | `$/S1 → S2/a` | estafatonto |
| iniciado (analítico) | `a/S2 → $/S1` | estafatonto | `a/$ → S1/S2` | newAge |

Cualquier otra combinación no existe.

## El 2×2 de la demanda (solo para virus)

A es quien enuncia, B a quien se dirige, x el objeto en juego.

| | `NO_SI`: prohíbo lo que ocurre | `SI_NO`: exijo lo que no ocurre |
| --- | --- | --- |
| `A_a_B`: x va de A a B | cinico: te prohíbo recibir lo que te doy | estafatonto: te exijo que me pidas lo que no te voy a dar |
| `B_a_A`: x va de B a A | canalla: te prohíbo darme lo que te exijo | newAge: te exijo que me des lo que no me vas a dar |

Los virus se leen en dos tiempos: primero se dice, después pasa lo contrario. Sin el "después" no hay virus que leer.

## Discurso o virus

Un virus y un discurso pueden compartir medio matema. Para distinguirlos se escribe la versión sana y se compara con lo que pasó:

- **Por inversión** (agente ↔ verdad): la misma escena con lo tapado a la vista.
- **Por vecino** (mismo agente): el mismo punto de partida, sin la trampa.

Si la escena real no se distingue de la versión sana, es discurso y no virus.

## Salida

Toda resolución apunta al discurso analítico, el iniciado. Un virus primero vuelve a un discurso (por vecino o por inversión) y desde ahí gira: amo → histerico → iniciado → universitario → amo. Girar hacia atrás está permitido, pero exige tener mucho más clara la lógica: hay que fundamentarlo en la escena. La ruta la calcula el script.

## Formato del análisis

JSON, sin texto alrededor:

```json
{
  "demanda": { "direccion": "A_a_B", "polaridad": "SI_NO" },
  "lugares": {
    "agente":   { "ficha": "a",  "enEscena": "qué es en esta escena", "porQue": "por qué esa ficha va ahí" },
    "verdad":   { "ficha": "$",  "enEscena": "...", "porQue": "..." },
    "otro":     { "ficha": "S1", "enEscena": "...", "porQue": "..." },
    "producto": { "ficha": "S2", "enEscena": "...", "porQue": "..." }
  }
}
```

- Si se sostiene un **virus**, `demanda` lleva dirección y polaridad, y tienen que coincidir con las fichas.
- Si se sostiene un **discurso**, `demanda` es `null`.
- **No se escribe el nombre** del virus o discurso: lo deriva el script desde las fichas.
- `enEscena` cita o describe algo concreto de la escena. Repetir la definición de la ficha no sirve.
