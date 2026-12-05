export interface Paso {
  readonly numero: number;
  readonly nombre: string;
  readonly deQueSeTrata: string;
  /** Herramienta de Método del paso. La lista de los apuntes tiene diez: el paso 11 queda sin una. */
  readonly herramienta: string | null;
  /** Pregunta con la que el tutor trabaja el paso. Redacción agregada, no de los apuntes. */
  readonly preguntaDelTutor: string;
}

/** Los 11 Pasos de la Magia, en el orden de los apuntes del usuario. */
export const PASOS: readonly Paso[] = [
  {
    numero: 1,
    nombre: 'La Idea',
    deQueSeTrata:
      'Desde dónde nos dirigimos al resultado. La idea es una imagen que viene de Otro: para perseguirla se persigue el Adonde del Otro.',
    herramienta: 'Diagrama de Peirce básico',
    preguntaDelTutor: '¿Qué resultado querés, y de quién viene esa imagen?',
  },
  {
    numero: 2,
    nombre: 'La Palabra',
    deQueSeTrata:
      'Al nombrar el resultado, la palabra muestra adónde se está yendo en realidad. Se escucha el desvío.',
    herramienta: 'Discursos y virus discursivos',
    preguntaDelTutor: 'Decilo en una frase. ¿Adónde lleva esa frase, tal como la dijiste?',
  },
  {
    numero: 3,
    nombre: 'La Forma',
    deQueSeTrata:
      'Por dónde nos dirigimos. No hace falta saber cómo: se alinean los afectos con lo dicho y el camino se despliega.',
    herramienta: 'Registros anudados',
    preguntaDelTutor: '¿Cómo te sentís respecto de eso que dijiste?',
  },
  {
    numero: 4,
    nombre: 'La Cosa',
    deQueSeTrata:
      'Aparece una señal que, como un oráculo, muestra adónde se está yendo en realidad. Arranque bifásico: suerte, cambio de concepción y obstáculo.',
    herramienta: 'Tres tiempos lógicos',
    preguntaDelTutor: '¿Qué apareció desde que lo dijiste: algo que acerca o algo que desvía?',
  },
  {
    numero: 5,
    nombre: 'El Combate',
    deQueSeTrata:
      'Dirigirse innegociablemente adonde se situó, diga lo que diga la señal. Armas de la esfinge: combate hacia afuera, espera y justificación.',
    herramienta: 'Diagrama de Peirce total',
    preguntaDelTutor: '¿Con cuál de las tres te estás frenando: pelear afuera, esperar o justificarte?',
  },
  {
    numero: 6,
    nombre: 'La Energía',
    deQueSeTrata:
      'Lo sutil dirige a lo denso: lo psíquico a lo energético, y lo energético a lo físico. Nunca al revés.',
    herramienta: 'Grafo Nave',
    preguntaDelTutor: '¿Estás intentando arreglar desde afuera algo que no resolviste en la palabra?',
  },
  {
    numero: 7,
    nombre: 'La Casualidad',
    deQueSeTrata:
      'Llega algo, ya no solo señales. Se usa la casualidad para dar el paso siguiente; no se deja uno llevar por ella.',
    herramienta: 'Categorías de la falta',
    preguntaDelTutor: '¿La casualidad te acerca al resultado, o te estás dejando llevar por ella?',
  },
  {
    numero: 8,
    nombre: 'La Negociación',
    deQueSeTrata:
      'Tu Adonde es mi Por donde. Del guerrero al mercader: estrategia y táctica, con la cuádruple premisa ética.',
    herramienta: 'Wu Wei',
    preguntaDelTutor: '¿Qué demanda el que tenés enfrente, y cómo está su fuerza respecto de tu resultado?',
  },
  {
    numero: 9,
    nombre: 'Concluir',
    deQueSeTrata:
      'Examen final: vuelven todas las esfinges como proyección de los propios miedos. Si ya están superadas, se sigue caminando.',
    herramienta: 'Cuadro de sexuación',
    preguntaDelTutor: '¿Qué volvió a aparecer de lo que antes te frenó?',
  },
  {
    numero: 10,
    nombre: 'La Magia',
    deQueSeTrata:
      'Quien llegó custodia la puerta: qué entra y qué no. Tres preguntas: qué filtré, qué vi y no filtré, qué me parecía defendible y ahora debo filtrar.',
    herramienta: 'El síntoma',
    preguntaDelTutor: '¿Qué dejaste afuera para llegar, y cómo te asegurás de que siga afuera?',
  },
  {
    numero: 11,
    nombre: 'El Maestro',
    deQueSeTrata: 'Valorizar el logro.',
    herramienta: null,
    preguntaDelTutor: '¿Qué lograste, dicho sin achicarlo?',
  },
];

export function paso(numero: number): Paso {
  const encontrado = PASOS.find((p) => p.numero === numero);
  if (!encontrado) throw new Error(`No existe el paso ${numero}. Van del 1 al ${PASOS.length}.`);
  return encontrado;
}

/** Cuádruple premisa ética de la negociación, textual de los apuntes. */
export const PREMISAS_ETICAS: readonly string[] = [
  'Jamás se trata de apuntar a cambiar al otro.',
  'Pase lo que pase, se gane o se pierda la negociación, seguir dirigiéndose al resultado que se quiere es innegociable.',
  'Nunca jamás mi resultado depende del que tengo enfrente en la negociación.',
  'Mentir es mal método.',
];

/** Dar respuesta ante la falta, en el orden de los apuntes. */
export const DAR_RESPUESTA: readonly { nombre: string; donde: string; queSeHace: string }[] = [
  { nombre: 'Retropropulsión', donde: 'polo inferior', queSeHace: 'Ver lo idéntico entre yo y eso a lo que tengo que dar respuesta.' },
  { nombre: 'Expulsión', donde: 'intern-otro', queSeHace: 'Expulsarme de actuar eso que pienso repudiar.' },
  { nombre: 'Repulsión', donde: 'extern-otro', queSeHace: 'Repudiarlo afuera.' },
  { nombre: 'Impulsión', donde: 'polo superior', queSeHace: 'Los apuntes solo la nombran.' },
];
