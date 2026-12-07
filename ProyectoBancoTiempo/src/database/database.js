import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { seed } from '../data/seed';

const DB_NAME = 'bancotiempo.db';
let dbPromise = null;

async function crearTablas(db) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS usuarios (
      id TEXT PRIMARY KEY,
      iniciales TEXT,
      nombre TEXT NOT NULL,
      correo TEXT NOT NULL,
      telefono TEXT,
      contrasena TEXT,
      rol TEXT,
      estado TEXT,
      ubicacion TEXT,
      fechaRegistro TEXT,
      bio TEXT
    );

    CREATE TABLE IF NOT EXISTS categorias (
      id TEXT PRIMARY KEY,
      nombre TEXT NOT NULL,
      icono TEXT,
      descripcion TEXT,
      activa INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS habilidades (
      id TEXT PRIMARY KEY,
      nombre TEXT NOT NULL,
      categoriaId TEXT,
      nivel TEXT,
      descripcion TEXT
    );

    CREATE TABLE IF NOT EXISTS servicios (
      id TEXT PRIMARY KEY,
      titulo TEXT NOT NULL,
      habilidadId TEXT,
      usuarioId TEXT,
      horas REAL,
      modalidad TEXT,
      estado TEXT,
      fecha TEXT,
      descripcion TEXT
    );

    CREATE TABLE IF NOT EXISTS solicitudes (
      id TEXT PRIMARY KEY,
      servicioId TEXT,
      solicitanteId TEXT,
      proveedorId TEXT,
      horas REAL,
      fecha TEXT,
      estado TEXT,
      mensaje TEXT
    );

    CREATE TABLE IF NOT EXISTS intercambios (
      id TEXT PRIMARY KEY,
      solicitudId TEXT,
      servicioId TEXT,
      usuarioA TEXT,
      usuarioB TEXT,
      horas REAL,
      fecha TEXT,
      estado TEXT,
      confirmadoA INTEGER DEFAULT 0,
      confirmadoB INTEGER DEFAULT 0,
      calificado INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS movimientos (
      id TEXT PRIMARY KEY,
      usuarioId TEXT,
      monto REAL,
      concepto TEXT,
      fecha TEXT
    );

    CREATE TABLE IF NOT EXISTS calificaciones (
      id TEXT PRIMARY KEY,
      servicioId TEXT,
      emisorId TEXT,
      receptorId TEXT,
      estrellas INTEGER,
      comentario TEXT,
      fecha TEXT,
      intercambioId TEXT
    );

    CREATE TABLE IF NOT EXISTS favoritos (
      id TEXT PRIMARY KEY,
      usuarioId TEXT,
      servicioId TEXT
    );

    CREATE TABLE IF NOT EXISTS reportes (
      id TEXT PRIMARY KEY,
      tipo TEXT,
      reportaId TEXT,
      reportadoId TEXT,
      servicioId TEXT,
      motivo TEXT,
      estado TEXT,
      fecha TEXT
    );

    CREATE TABLE IF NOT EXISTS notificaciones (
      id TEXT PRIMARY KEY,
      usuarioId TEXT,
      titulo TEXT,
      texto TEXT,
      leida INTEGER DEFAULT 0,
      fecha TEXT
    );
  `);
}

async function sembrarDatosIniciales(db) {
  const row = await db.getFirstAsync('SELECT COUNT(*) AS total FROM usuarios');
  if (row && row.total > 0) {
    // Migrar cuentas base si existía una versión previa de la BD local
    await db.runAsync(
      `UPDATE usuarios SET iniciales = 'HC', nombre = 'Haziel Cornejo', correo = 'haziel.cornejo@correo.mx'
       WHERE id = 'u1' AND correo = 'ana.martinez@correo.mx'`
    );
    await db.runAsync(
      `UPDATE usuarios SET iniciales = 'FO', nombre = 'Francisco Olvera', correo = 'francisco.olvera@correo.mx'
       WHERE id = 'u4' AND correo = 'lucia.hernandez@correo.mx'`
    );
    await db.runAsync(
      `UPDATE movimientos SET concepto = 'Pago a Haziel Cornejo · Diseño de logo'
       WHERE id = 'm9' AND concepto LIKE '%Ana Martínez%'`
    );
    await db.runAsync(
      `UPDATE movimientos SET concepto = 'Pago a Francisco Olvera · Yoga para principiantes'
       WHERE id = 'm14' AND concepto LIKE '%Lucía Hernández%'`
    );
    return;
  }

  await db.withTransactionAsync(async () => {
    for (const u of seed.usuarios) {
      await db.runAsync(
        `INSERT INTO usuarios (id, iniciales, nombre, correo, telefono, contrasena, rol, estado, ubicacion, fechaRegistro, bio)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [u.id, u.iniciales, u.nombre, u.correo, u.telefono || '', u.contrasena, u.rol, u.estado, u.ubicacion || '', u.fechaRegistro || '', u.bio || '']
      );
    }
    for (const c of seed.categorias) {
      await db.runAsync(
        `INSERT INTO categorias (id, nombre, icono, descripcion, activa) VALUES (?, ?, ?, ?, ?)`,
        [c.id, c.nombre, c.icono || '', c.descripcion || '', c.activa ? 1 : 0]
      );
    }
    for (const h of seed.habilidades) {
      await db.runAsync(
        `INSERT INTO habilidades (id, nombre, categoriaId, nivel, descripcion) VALUES (?, ?, ?, ?, ?)`,
        [h.id, h.nombre, h.categoriaId || '', h.nivel || '', h.descripcion || '']
      );
    }
    for (const s of seed.servicios) {
      await db.runAsync(
        `INSERT INTO servicios (id, titulo, habilidadId, usuarioId, horas, modalidad, estado, fecha, descripcion)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [s.id, s.titulo, s.habilidadId || '', s.usuarioId || '', s.horas ?? 1, s.modalidad || '', s.estado || 'Activo', s.fecha || '', s.descripcion || '']
      );
    }
    for (const sol of seed.solicitudes) {
      await db.runAsync(
        `INSERT INTO solicitudes (id, servicioId, solicitanteId, proveedorId, horas, fecha, estado, mensaje)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [sol.id, sol.servicioId || '', sol.solicitanteId || '', sol.proveedorId || '', sol.horas ?? 1, sol.fecha || '', sol.estado || 'Pendiente', sol.mensaje || '']
      );
    }
    for (const i of seed.intercambios) {
      await db.runAsync(
        `INSERT INTO intercambios (id, solicitudId, servicioId, usuarioA, usuarioB, horas, fecha, estado, confirmadoA, confirmadoB, calificado)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [i.id, i.solicitudId || '', i.servicioId || '', i.usuarioA || '', i.usuarioB || '', i.horas ?? 1, i.fecha || '', i.estado || 'Pendiente', i.confirmadoA ? 1 : 0, i.confirmadoB ? 1 : 0, i.calificado ? 1 : 0]
      );
    }
    for (const m of seed.movimientos) {
      await db.runAsync(
        `INSERT INTO movimientos (id, usuarioId, monto, concepto, fecha) VALUES (?, ?, ?, ?, ?)`,
        [m.id, m.usuarioId || '', m.monto ?? 0, m.concepto || '', m.fecha || '']
      );
    }
    for (const cal of seed.calificaciones) {
      await db.runAsync(
        `INSERT INTO calificaciones (id, servicioId, emisorId, receptorId, estrellas, comentario, fecha, intercambioId)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [cal.id, cal.servicioId || null, cal.emisorId || '', cal.receptorId || '', cal.estrellas ?? 5, cal.comentario || '', cal.fecha || '', cal.intercambioId || null]
      );
    }
    for (const f of seed.favoritos) {
      await db.runAsync(
        `INSERT INTO favoritos (id, usuarioId, servicioId) VALUES (?, ?, ?)`,
        [f.id, f.usuarioId || '', f.servicioId || '']
      );
    }
    for (const r of seed.reportes) {
      await db.runAsync(
        `INSERT INTO reportes (id, tipo, reportaId, reportadoId, servicioId, motivo, estado, fecha)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [r.id, r.tipo || '', r.reportaId || '', r.reportadoId || '', r.servicioId || null, r.motivo || '', r.estado || 'Pendiente', r.fecha || '']
      );
    }
    for (const n of seed.notificaciones) {
      await db.runAsync(
        `INSERT INTO notificaciones (id, usuarioId, titulo, texto, leida, fecha) VALUES (?, ?, ?, ?, ?, ?)`,
        [n.id, n.usuarioId || '', n.titulo || '', n.texto || '', n.leida ? 1 : 0, n.fecha || '']
      );
    }
  });
}

export async function getDatabase() {
  if (Platform.OS === 'web') return null;
  if (!dbPromise) {
    dbPromise = (async () => {
      const db = await SQLite.openDatabaseAsync(DB_NAME);
      await crearTablas(db);
      await sembrarDatosIniciales(db);
      return db;
    })();
    dbPromise.catch(() => {
      dbPromise = null;
    });
  }
  return dbPromise;
}

export async function initDatabase() {
  return await getDatabase();
}
