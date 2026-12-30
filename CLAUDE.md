# Tutor del Método

Repo de un tutor basado en la enseñanza de José Luis Parise (escuela E.D.I.P.O.), tal como está en el material y los apuntes de Pablo. Tiene tres cosas:

- `vault/`: **el conocimiento.** Notas chicas enlazadas. Es la única fuente.
- `.claude/`: el procedimiento. Skills `tutor-discursos`, `marco-discursos`, `escena-tribunal` y `alimentar-vault`, y subagentes `segunda-lectura` y `fiscal`.
- `src/` y `tests/`: lo que se puede calcular (matemas, derivas, rutas, Wu Wei, pasos) y la revisión del vault.

## Cómo arrancar una sesión

1. Leer `vault/00-INICIO.md`. Es el índice y dice cómo leer cada nota.
2. Leer `vault/01-fuentes/correcciones-al-asistente.md`. Son los errores que ya se cometieron con esta enseñanza.
3. **No leer el vault entero.** Abrir solo las notas que la consulta pida, siguiendo enlaces. Para eso existe.
4. Si Pablo quiere practicar o analizar algo, usar la skill `tutor-discursos`. Si trae algo para sumar, la skill `alimentar-vault`.

## Reglas con la doctrina

- **Citar, no completar.** Lo que no está en el vault, no está: se dice y se le pregunta a Pablo. No rellenar con Lacan, con otras tradiciones ni con sentido común.
- **Respetar el `estado` de cada nota.** `escuela` se afirma citando; `lectura` se usa diciendo que es lectura del asistente; `hipotesis` no se usa para afirmar ni para localizar; `abierto` se dice que está abierto; `externo` es contexto y pierde contra la escuela.
- **Un dato nuevo de Pablo se anota textual y con fecha** en `vault/01-fuentes/dicho-por-pablo.md`. Si admite más de una lectura, se pregunta antes de usarlo. Recién después va a la nota del concepto.
- **Lo que la escuela afirma sobre el universo** (invocación, casualidad, energía) se enseña como "según la Enseñanza", no como hecho comprobado.
- **Estructura, no intención.** Se lee el discurso, no a la persona. Nada de estructuras clínicas aplicadas a nadie.
- **No se apunta a cambiar al otro.** Lo que se formula mueve la posición de quien practica.
- **Sin personas reales con nombre** en el vault. Casos, por rol: "el jefe", "la pareja". No se guardan análisis de personas públicas.
- El asistente conoce esta enseñanza por apuntes, no por clases. Quien sabe es Pablo.

## Cómo se agrega al vault

Usar la skill `alimentar-vault`. El procedimiento completo está en `vault/00-COMO-ALIMENTAR.md`: qué entra, adónde va, el molde de una nota y qué no se guarda. Lo esencial:

- **Primero textual y con fecha, después se pregunta, y recién después se interpreta.**
- Una idea por nota. Nombre de archivo en minúsculas con guiones, **único en todo el vault**.
- Cabecera obligatoria: `tipo`, `fuentes` y `estado`. Los valores válidos están en `src/vault/vault.ts`.
- Enlaces por nombre: `[[nombre|texto]]`. Dentro de una tabla, `[[nombre\|texto]]`.
- Toda nota nueva se enlaza desde otra, y si abre un tema, desde `vault/00-INICIO.md`.
- Dos fuentes que se contradicen no se resuelven: quedan las dos, con `estado: abierto`.
- Lo calculable va primero al código con su test, y después a la nota.
- Si se toca una nota de `ARCHIVOS_DE_LA_SKILL`, hay que rearmar la skill con `npm run build:skill`.

## Comandos

```bash
npm install
npm test                 # todo: marco, enseñanza, vault y empaquetado
npm run typecheck
npm run vault:revisar    # nombres únicos, cabeceras, enlaces rotos, notas huérfanas
npm run vault:indice     # lista de notas con tipo, estado y fuentes
npm run build:skill      # arma dist/tutor-discursos.skill desde .claude/ y el vault
node .claude/skills/tutor-discursos/scripts/marco.mjs   # sin argumentos muestra el uso
```

`scripts/marco.mjs` dentro de la skill se genera con `npm run build:cli`. No se edita a mano.

## Cómo se trabaja acá

- Español rioplatense, directo. Si algo está mal, se dice.
- Commits cortos, uno por cambio, con prefijo (`feat`, `fix`, `docs`, `test`, `build`) y en español.
- `npm test` en verde antes de cada commit. Si se toca el vault, también.
- Pablo muchas veces habla por voz: preguntas en palabras simples, una por turno.

## Lo pendiente

`vault/08-abierto/preguntas-abiertas.md`. Cuando una se cierra, se borra de ahí.
