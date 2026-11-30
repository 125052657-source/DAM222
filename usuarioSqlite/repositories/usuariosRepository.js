import { getDatabase } from '../database/database';

export async function obtenerUsuarios() {
  const db = await getDatabase();
  return await db.getAllAsync('SELECT * FROM usuarios ORDER BY id DESC');
}
export async function obtenerUsuarioPorId(id) {
  const db = await getDatabase();
  return await db.getFirstAsync('SELECT * FROM usuarios WHERE id = ?', [id]);
}
export async function insertarUsuario(nombre, edad) {
  const db = await getDatabase();
  const result = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    [nombre, edad]
  );
  return result.lastInsertRowId;
}
export async function actualizarUsuario(id, nombre, edad) {
  const db = await getDatabase();
  const result = await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    [nombre, edad, id]
  );
  return result.changes;
}
export async function eliminarUsuario(id) {
  const db = await getDatabase();
  const result = await db.runAsync('DELETE FROM usuarios WHERE id = ?', [id]);
  return result.changes;
}

