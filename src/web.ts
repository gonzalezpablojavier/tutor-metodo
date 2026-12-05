/** Lo que el tablero (artifact) usa del marco. Se empaqueta como global `Marco`. */
export {
  FICHAS,
  LUGARES,
  DISCURSOS,
  VIRUS,
  ESTRUCTURAS,
  MATEMAS,
  DEMANDAS,
  CASILLEROS,
  esVirus,
  escribirMatema,
  validarMatema,
  conservaElOrden,
  cadenaDe,
  circuitoDe,
  aterrizaje,
  rutasAlAnalitico,
} from './marco/index.js';
export { compararLectura, resumirProgreso } from './tribunal/aprendizaje.js';
