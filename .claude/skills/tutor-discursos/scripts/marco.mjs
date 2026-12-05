// src/cli.ts
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

// src/marco/fichas.ts
var FICHAS = ["S1", "S2", "a", "$"];
var LUGARES = ["agente", "otro", "produccion", "verdad"];
var NOTACION = /^\s*([^\s/]+)\s*\/\s*([^\s/]+)\s*(?:→|->)\s*([^\s/]+)\s*\/\s*([^\s/]+)\s*$/;
function esFicha(valor) {
  return FICHAS.includes(valor);
}
function leerMatema(notacion) {
  const partes = NOTACION.exec(notacion);
  if (!partes) {
    throw new Error(`Notaci\xF3n de matema inv\xE1lida: "${notacion}"`);
  }
  const [agente, verdad, otro, produccion] = partes.slice(1, 5);
  for (const ficha of [agente, verdad, otro, produccion]) {
    if (ficha === void 0 || !esFicha(ficha)) {
      throw new Error(`Ficha desconocida "${ficha}" en "${notacion}"`);
    }
  }
  return { agente, verdad, otro, produccion };
}
function mismoMatema(a, b) {
  return LUGARES.every((lugar) => a[lugar] === b[lugar]);
}

// src/marco/cuadro.ts
var DISCURSOS = ["amo", "histerico", "iniciado", "universitario"];
var VIRUS = ["cinico", "canalla", "estafatonto", "newAge"];
var ESTRUCTURAS = [...DISCURSOS, ...VIRUS];
var MATEMAS = {
  amo: leerMatema("S1/$ \u2192 S2/a"),
  histerico: leerMatema("$/a \u2192 S1/S2"),
  iniciado: leerMatema("a/S2 \u2192 $/S1"),
  universitario: leerMatema("S2/S1 \u2192 a/$"),
  cinico: leerMatema("S1/S2 \u2192 a/$"),
  canalla: leerMatema("$/S1 \u2192 S2/a"),
  estafatonto: leerMatema("a/$ \u2192 S1/S2"),
  newAge: leerMatema("S2/a \u2192 $/S1")
};
function esVirus(e) {
  return VIRUS.includes(e);
}
function esDiscurso(e) {
  return DISCURSOS.includes(e);
}
function identificar(m) {
  return ESTRUCTURAS.find((e) => mismoMatema(MATEMAS[e], m));
}
var DEMANDAS = {
  cinico: { direccion: "A_a_B", polaridad: "NO_SI" },
  estafatonto: { direccion: "A_a_B", polaridad: "SI_NO" },
  canalla: { direccion: "B_a_A", polaridad: "NO_SI" },
  newAge: { direccion: "B_a_A", polaridad: "SI_NO" }
};
function virusPorDemanda({ direccion, polaridad }) {
  const virus = VIRUS.find(
    (v) => DEMANDAS[v].direccion === direccion && DEMANDAS[v].polaridad === polaridad
  );
  if (!virus) {
    throw new Error(`Demanda fuera del 2\xD72: ${direccion} / ${polaridad}`);
  }
  return virus;
}

// src/marco/operaciones.ts
function girar(m) {
  return { agente: m.verdad, otro: m.agente, produccion: m.otro, verdad: m.produccion };
}
function girarAtras(m) {
  return { agente: m.otro, otro: m.produccion, produccion: m.verdad, verdad: m.agente };
}
function enfermar(m) {
  return { agente: m.agente, verdad: m.otro, otro: m.produccion, produccion: m.verdad };
}
function derivar(m) {
  return { ...m, agente: m.verdad, verdad: m.agente };
}
function derivarDeNuevo(m) {
  return { agente: m.otro, verdad: m.produccion, otro: m.verdad, produccion: m.agente };
}
function comoVirus(m, origen) {
  const e = identificar(m);
  if (e === void 0 || !esVirus(e)) {
    throw new Error(`El cuadro es inconsistente: ${origen} no da un virus`);
  }
  return e;
}
function comoDiscurso(m, origen) {
  const e = identificar(m);
  if (e === void 0 || !esDiscurso(e)) {
    throw new Error(`El cuadro es inconsistente: ${origen} no da un discurso`);
  }
  return e;
}
function virusDe(d) {
  return comoVirus(enfermar(MATEMAS[d]), `el virus de ${d}`);
}
function discursoBase(v) {
  const d = DISCURSOS.find((candidato) => virusDe(candidato) === v);
  if (!d) throw new Error(`El cuadro es inconsistente: ${v} no tiene discurso base`);
  return d;
}
function discursoDeriva(v) {
  return comoDiscurso(derivar(MATEMAS[v]), `la deriva de ${v}`);
}
function virusDeriva(v) {
  return comoVirus(derivarDeNuevo(MATEMAS[discursoDeriva(v)]), `la segunda deriva de ${v}`);
}
function discursoSiguiente(d) {
  return comoDiscurso(girar(MATEMAS[d]), `el giro de ${d}`);
}
function discursoAnterior(d) {
  return comoDiscurso(girarAtras(MATEMAS[d]), `el giro atr\xE1s de ${d}`);
}

// src/marco/validacion.ts
function validarMatema(lugares) {
  for (const lugar of LUGARES) {
    const ficha = lugares[lugar];
    if (!esFicha(ficha)) {
      return {
        ok: false,
        motivo: "ficha_desconocida",
        detalle: `"${ficha}" en ${lugar} no es una ficha (${FICHAS.join(", ")})`
      };
    }
  }
  const matema = lugares;
  const usadas = new Set(LUGARES.map((lugar) => matema[lugar]));
  if (usadas.size !== FICHAS.length) {
    return {
      ok: false,
      motivo: "ficha_repetida",
      detalle: "Cada ficha tiene que aparecer una sola vez"
    };
  }
  const estructura = identificar(matema);
  if (estructura === void 0) {
    return {
      ok: false,
      motivo: "fuera_del_cuadro",
      detalle: "La combinaci\xF3n no es ninguno de los ocho matemas del cuadro"
    };
  }
  return { ok: true, estructura, matema };
}

// src/marco/rutas.ts
var DESTINO = "iniciado";
function movimientosDesde(e, permitirGiroAtras) {
  if (esVirus(e)) {
    return [{ movimiento: "base", desde: e, hasta: discursoBase(e) }];
  }
  const pasos = [{ movimiento: "giro", desde: e, hasta: discursoSiguiente(e) }];
  if (permitirGiroAtras) {
    pasos.push({ movimiento: "giroAtras", desde: e, hasta: discursoAnterior(e) });
  }
  return pasos;
}
function rutaMasCorta(origen, permitirGiroAtras) {
  const visitadas = /* @__PURE__ */ new Set([origen]);
  let frontera = [{ en: origen, pasos: [] }];
  while (frontera.length > 0) {
    const siguiente = [];
    for (const { en, pasos } of frontera) {
      if (en === DESTINO) {
        return { pasos, usaGiroAtras: pasos.some((p) => p.movimiento === "giroAtras") };
      }
      for (const paso of movimientosDesde(en, permitirGiroAtras)) {
        if (visitadas.has(paso.hasta)) continue;
        visitadas.add(paso.hasta);
        siguiente.push({ en: paso.hasta, pasos: [...pasos, paso] });
      }
    }
    frontera = siguiente;
  }
  throw new Error(`No hay ruta de ${origen} a ${DESTINO}: el cuadro es inconsistente`);
}
function rutasAlAnalitico(origen) {
  const adelante = rutaMasCorta(origen, false);
  const libre = rutaMasCorta(origen, true);
  const base = esVirus(origen) ? discursoBase(origen) : null;
  if (libre.pasos.length < adelante.pasos.length) {
    return { discursoBase: base, corta: libre, alternativaAdelante: adelante };
  }
  return { discursoBase: base, corta: adelante };
}

// src/marco/derivas.ts
function cadenaDe(virus) {
  return {
    discursoBase: discursoBase(virus),
    virus,
    discursoDeriva: discursoDeriva(virus),
    virusDeriva: virusDeriva(virus)
  };
}
function circuitoDe(virus) {
  const segundo = virusDeriva(virus);
  return [virus, discursoDeriva(virus), segundo, discursoDeriva(segundo)];
}
function aterrizaje(virus, discurso) {
  const cadena = cadenaDe(virus);
  if (discurso === cadena.discursoBase) return { tipo: "base", resuelto: true, abre: null };
  if (discurso === cadena.discursoDeriva) {
    return { tipo: "deriva", resuelto: false, abre: cadena.virusDeriva };
  }
  return { tipo: "otro", resuelto: false, abre: null };
}

// src/tribunal/analisis.ts
var INTENCION = /(?<!\p{L})(a prop[oó]sito|adrede|deliberad\p{L}*|intencional\p{L}*|(?:con|de) mala fe|manipul\p{L}*|sab(?:e|[ií]a) que|qu(?:iere|er[ií]a) que|lo hace para|excusa\p{L}*)(?!\p{L})/iu;
function apelaAIntencion(texto) {
  return INTENCION.exec(texto)?.[0];
}
function validarAnalisis(a) {
  const rechazos = [];
  for (const lugar of LUGARES) {
    const frase = apelaAIntencion(`${a.lugares[lugar].enEscena} ${a.lugares[lugar].porQue}`);
    if (frase) {
      rechazos.push({
        codigo: "apela_a_intencion",
        detalle: `En ${lugar}: "${frase}". Se juzga la estructura, no la intenci\xF3n`
      });
    }
  }
  const fichas = Object.fromEntries(LUGARES.map((l) => [l, a.lugares[l].ficha]));
  const matema = validarMatema(fichas);
  if (!matema.ok) {
    rechazos.push({ codigo: "matema_invalido", detalle: matema.detalle });
    return { ok: false, rechazos };
  }
  const { estructura } = matema;
  if (esVirus(estructura)) {
    if (a.demanda === null) {
      rechazos.push({
        codigo: "falta_demanda",
        detalle: `${estructura} es un virus: hay que declarar direcci\xF3n y polaridad`
      });
    } else if (virusPorDemanda(a.demanda) !== estructura) {
      rechazos.push({
        codigo: "demanda_no_coincide",
        detalle: `Las fichas dan ${estructura}, pero la demanda declarada da ${virusPorDemanda(a.demanda)}`
      });
    }
  } else if (a.demanda !== null) {
    rechazos.push({
      codigo: "demanda_en_discurso",
      detalle: `${estructura} es un discurso: no lleva direcci\xF3n ni polaridad`
    });
  }
  if (rechazos.length > 0) return { ok: false, rechazos };
  return {
    ok: true,
    estructura,
    tipo: esVirus(estructura) ? "virus" : "discurso",
    matema: matema.matema,
    rutas: rutasAlAnalitico(estructura)
  };
}

// src/tribunal/conteo.ts
var MINIMO_PARA_MAYORIA = 2;
function contarVotos(votos) {
  const porEstructura = {};
  for (const { estructura } of votos) {
    porEstructura[estructura] = (porEstructura[estructura] ?? 0) + 1;
  }
  const mayoria = Object.keys(porEstructura).find(
    (e) => (porEstructura[e] ?? 0) >= MINIMO_PARA_MAYORIA
  ) ?? null;
  const porLugar = Object.fromEntries(
    LUGARES.map((lugar) => {
      let mejor = { ficha: null, coinciden: 0 };
      for (const ficha of FICHAS) {
        const coinciden = votos.filter((v) => v.matema[lugar] === ficha).length;
        if (coinciden > mejor.coinciden) mejor = { ficha, coinciden };
      }
      if (votos.length > 1 && mejor.coinciden < MINIMO_PARA_MAYORIA) {
        mejor = { ficha: null, coinciden: 0 };
      }
      return [lugar, mejor];
    })
  );
  return { votosValidos: votos.length, porEstructura, mayoria, porLugar };
}
function esRefutacionValida(r, fallo) {
  if (r.acepta) return false;
  if (r.lugar === void 0 || !LUGARES.includes(r.lugar)) return false;
  if (r.fichaPropuesta === void 0 || !esFicha(r.fichaPropuesta)) return false;
  if (r.fichaPropuesta === fallo[r.lugar]) return false;
  return (r.razon ?? "").trim().length > 0;
}
var REFUTACIONES_PARA_REVOCAR = 2;
function resolver(conteo, fallo, revisiones) {
  if (conteo.mayoria === null) {
    return { final: "define_juez", estructura: fallo.estructura, refutacionesValidas: 0 };
  }
  if (conteo.mayoria === fallo.estructura) {
    return { final: "coincidencia", estructura: fallo.estructura, refutacionesValidas: 0 };
  }
  if (revisiones === void 0) {
    return { final: "requiere_revision", estructura: null, refutacionesValidas: 0 };
  }
  const refutacionesValidas = revisiones.filter((r) => esRefutacionValida(r, fallo.matema)).length;
  return refutacionesValidas >= REFUTACIONES_PARA_REVOCAR ? { final: "fallo_revocado", estructura: conteo.mayoria, refutacionesValidas } : { final: "fallo_sostenido", estructura: fallo.estructura, refutacionesValidas };
}

// src/tribunal/aprendizaje.ts
function compararLectura(lectura, veredicto) {
  const validada = validarMatema(lectura);
  const estructuraPropuesta = validada.ok ? validada.estructura : null;
  const aciertos = LUGARES.filter((l) => lectura[l] === veredicto[l]);
  const errores = LUGARES.filter((l) => lectura[l] !== veredicto[l]).map((lugar) => ({
    lugar,
    propuesta: lectura[lugar],
    era: veredicto[lugar]
  }));
  return {
    estructuraPropuesta,
    acertoEstructura: estructuraPropuesta !== null && estructuraPropuesta === identificar(veredicto),
    aciertos,
    errores
  };
}
function resumirProgreso(comparaciones) {
  const porLugar = Object.fromEntries(
    LUGARES.map((lugar) => [
      lugar,
      {
        aciertos: comparaciones.filter((c) => c.aciertos.includes(lugar)).length,
        de: comparaciones.length
      }
    ])
  );
  const conErrores = LUGARES.filter((l) => porLugar[l].aciertos < porLugar[l].de);
  const lugarMasDebil = conErrores.sort((x, y) => porLugar[x].aciertos - porLugar[y].aciertos)[0] ?? null;
  return {
    practicas: comparaciones.length,
    estructurasAcertadas: comparaciones.filter((c) => c.acertoEstructura).length,
    porLugar,
    lugarMasDebil
  };
}

// src/cli.ts
var USO = `Uso:
  marco.mjs validar   < analisis.json   Valida un voto o un fallo y deriva su estructura y su ruta
  marco.mjs resolver  < juicio.json     Cuenta votos, compara con el fallo y resuelve
  marco.mjs ruta <estructura>           Discurso base, cadena de derivas y ruta al anal\xEDtico
  marco.mjs aterrizaje <virus> <discurso>   Dice si llevar ese virus a ese discurso lo resuelve o lo deriva
  marco.mjs comparar  < lecturas.json   Compara la lectura propia con la segunda lectura, lugar por lugar
  marco.mjs registrar [archivo] < practica.json   Guarda una pr\xE1ctica en el registro
  marco.mjs progreso  [archivo]         Aciertos por lugar a lo largo de las pr\xE1cticas`;
var REGISTRO = "practicas/registro.jsonl";
function fichasDe(a) {
  return {
    agente: a.lugares.agente.ficha,
    verdad: a.lugares.verdad.ficha,
    otro: a.lugares.otro.ficha,
    produccion: a.lugares.produccion.ficha
  };
}
function comparar({ propia, referencia }) {
  const ref = validarAnalisis(referencia);
  if (!ref.ok) throw new Error(`La segunda lectura no es v\xE1lida: ${JSON.stringify(ref.rechazos)}`);
  return {
    propia: validarAnalisis(propia),
    referencia: ref.estructura,
    comparacion: compararLectura(fichasDe(propia), ref.matema)
  };
}
function leerRegistro(archivo) {
  if (!existsSync(archivo)) return [];
  return readFileSync(archivo, "utf8").split("\n").filter((linea) => linea.trim() !== "").map((linea) => JSON.parse(linea));
}
function leerEntrada() {
  return JSON.parse(readFileSync(0, "utf8"));
}
function ejecutar(comando, argumento) {
  switch (comando) {
    case "validar":
      return validarAnalisis(leerEntrada());
    case "ruta": {
      if (!ESTRUCTURAS.includes(argumento)) {
        throw new Error(`Estructura desconocida. Opciones: ${ESTRUCTURAS.join(", ")}`);
      }
      const estructura = argumento;
      return {
        ...rutasAlAnalitico(estructura),
        cadena: esVirus(estructura) ? cadenaDe(estructura) : null,
        circuito: esVirus(estructura) ? circuitoDe(estructura) : null
      };
    }
    case "aterrizaje": {
      const discurso = process.argv[4];
      if (!VIRUS.includes(argumento) || !DISCURSOS.includes(discurso)) {
        throw new Error(`Uso: aterrizaje <${VIRUS.join("|")}> <${DISCURSOS.join("|")}>`);
      }
      return aterrizaje(argumento, discurso);
    }
    case "resolver": {
      const { votos, fallo, revisiones, lecturaPropia } = leerEntrada();
      const validos = [];
      const abstenciones = [];
      for (const { jurado, analisis } of votos) {
        const v = validarAnalisis(analisis);
        if (v.ok) validos.push({ jurado, estructura: v.estructura, matema: v.matema });
        else abstenciones.push({ jurado, rechazos: v.rechazos });
      }
      const conteo = contarVotos(validos);
      const falloValidado = validarAnalisis(fallo);
      if (!falloValidado.ok) {
        return { final: "fallo_invalido", rechazos: falloValidado.rechazos, conteo, abstenciones };
      }
      const resolucion = resolver(conteo, falloValidado, revisiones);
      return {
        ...resolucion,
        fallo: falloValidado.estructura,
        conteo,
        votos: validos.map(({ jurado, estructura }) => ({ jurado, estructura })),
        abstenciones,
        rutas: resolucion.estructura ? rutasAlAnalitico(resolucion.estructura) : null,
        aprendizaje: resolucion.estructura && lecturaPropia ? compararLectura(lecturaPropia, MATEMAS[resolucion.estructura]) : null
      };
    }
    case "comparar":
      return comparar(leerEntrada());
    case "registrar": {
      const archivo = argumento ?? REGISTRO;
      const entrada = leerEntrada();
      const practica = {
        fecha: (/* @__PURE__ */ new Date()).toISOString(),
        escena: entrada.escena,
        nivel: entrada.nivel ?? 1,
        comparacion: comparar(entrada).comparacion
      };
      mkdirSync(dirname(archivo), { recursive: true });
      appendFileSync(archivo, `${JSON.stringify(practica)}
`);
      return { guardada: practica, progreso: resumirProgreso(leerRegistro(archivo).map((p) => p.comparacion)) };
    }
    case "progreso":
      return resumirProgreso(leerRegistro(argumento ?? REGISTRO).map((p) => p.comparacion));
    default:
      throw new Error(USO);
  }
}
try {
  console.log(JSON.stringify(ejecutar(process.argv[2], process.argv[3]), null, 2));
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
