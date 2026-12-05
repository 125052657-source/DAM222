import { getDatabase } from '../database/database';

const TABLAS = {
  usuarios: {
    cols: ['id', 'iniciales', 'nombre', 'correo', 'telefono', 'contrasena', 'rol', 'estado', 'ubicacion', 'fechaRegistro', 'bio'],
    bools: [],
  },
  categorias: {
    cols: ['id', 'nombre', 'icono', 'descripcion', 'activa'],
    bools: ['activa'],
  },
  habilidades: {
    cols: ['id', 'nombre', 'categoriaId', 'nivel', 'descripcion'],
    bools: [],
  },
  servicios: {
    cols: ['id', 'titulo', 'habilidadId', 'usuarioId', 'horas', 'modalidad', 'estado', 'fecha', 'descripcion'],
    bools: [],
  },
  solicitudes: {
    cols: ['id', 'servicioId', 'solicitanteId', 'proveedorId', 'horas', 'fecha', 'estado', 'mensaje'],
    bools: [],
  },
  intercambios: {
    cols: ['id', 'solicitudId', 'servicioId', 'usuarioA', 'usuarioB', 'horas', 'fecha', 'estado', 'confirmadoA', 'confirmadoB', 'calificado'],
    bools: ['confirmadoA', 'confirmadoB', 'calificado'],
  },
  movimientos: {
    cols: ['id', 'usuarioId', 'monto', 'concepto', 'fecha'],
    bools: [],
  },
  calificaciones: {
    cols: ['id', 'servicioId', 'emisorId', 'receptorId', 'estrellas', 'comentario', 'fecha', 'intercambioId'],
    bools: [],
  },
  favoritos: {
    cols: ['id', 'usuarioId', 'servicioId'],
    bools: [],
  },
  reportes: {
    cols: ['id', 'tipo', 'reportaId', 'reportadoId', 'servicioId', 'motivo', 'estado', 'fecha'],
    bools: [],
  },
  notificaciones: {
    cols: ['id', 'usuarioId', 'titulo', 'texto', 'leida', 'fecha'],
    bools: ['leida'],
  },
};

function normalizarSalida(tabla, fila) {
  const meta = TABLAS[tabla];
  if (!meta || !meta.bools.length) return fila;
  const copia = { ...fila };
  for (const col of meta.bools) {
    copia[col] = Boolean(copia[col]);
  }
  return copia;
}

function normalizarValor(tabla, col, val) {
  const meta = TABLAS[tabla];
  if (meta.bools.includes(col)) return val ? 1 : 0;
  return val === undefined ? null : val;
}

export async function cargarTodoDesdeSQLite() {
  const db = await getDatabase();
  if (!db) return null;

  const resultado = {};
  for (const tabla of Object.keys(TABLAS)) {
    const filas = await db.getAllAsync(`SELECT * FROM ${tabla}`);
    resultado[tabla] = filas.map((f) => normalizarSalida(tabla, f));
  }
  return resultado;
}

export async function insertarRegistro(tabla, registro) {
  const meta = TABLAS[tabla];
  if (!meta) return;
  const db = await getDatabase();
  if (!db) return;

  const placeholders = meta.cols.map(() => '?').join(', ');
  const values = meta.cols.map((col) => normalizarValor(tabla, col, registro[col]));
  await db.runAsync(
    `INSERT OR REPLACE INTO ${tabla} (${meta.cols.join(', ')}) VALUES (${placeholders})`,
    values
  );
}

export async function actualizarRegistro(tabla, id, cambios) {
  const meta = TABLAS[tabla];
  if (!meta) return;
  const db = await getDatabase();
  if (!db) return;

  const keys = Object.keys(cambios).filter((k) => k !== 'id' && meta.cols.includes(k));
  if (!keys.length) return;

  const sets = keys.map((k) => `${k} = ?`).join(', ');
  const values = [...keys.map((k) => normalizarValor(tabla, k, cambios[k])), id];
  await db.runAsync(`UPDATE ${tabla} SET ${sets} WHERE id = ?`, values);
}

export async function eliminarRegistro(tabla, id) {
  if (!TABLAS[tabla]) return;
  const db = await getDatabase();
  if (!db) return;

  await db.runAsync(`DELETE FROM ${tabla} WHERE id = ?`, [id]);
}

export async function marcarNotificacionesLeidasDb(usuarioId) {
  const db = await getDatabase();
  if (!db) return;

  await db.runAsync('UPDATE notificaciones SET leida = 1 WHERE usuarioId = ?', [usuarioId]);
}
